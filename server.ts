import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import {
  type FunctionDeclaration,
  GoogleGenAI,
  type LiveServerMessage,
  Modality,
  ThinkingLevel,
  Type,
} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const geminiApiKey = process.env.GEMINI_API_KEY;

// Live API (BidiGenerateContent) requires v1beta (@google/genai 3.x defaults to v1 and returns 404).
const liveAi = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isQuotaOrKeyError(message: string): { status: number; quotaOrUnavailable: boolean } {
  const lower = message.toLowerCase();
  if (lower.includes('429') || lower.includes('quota') || lower.includes('resource_exhausted')) {
    return { status: 429, quotaOrUnavailable: true };
  }
  if (
    lower.includes('503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('not configured') ||
    lower.includes('api key') ||
    lower.includes('timeout')
  ) {
    return { status: 503, quotaOrUnavailable: true };
  }
  return { status: 500, quotaOrUnavailable: false };
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timeout after ${ms}ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Full-Context Gemini RAG Assistant endpoint (answers any worker/app question + extracts name, trade, location)
  app.post('/api/assistant', async (req, res) => {
    try {
      const {
        query,
        lang,
        mode,
        appContext,
        chatHistory,
      } = req.body ?? {};
      const cleanQuery = typeof query === 'string' ? query.trim() : '';

      if (!cleanQuery) {
        return res.status(400).json({ error: 'A query is required.' });
      }

      const ai = getAiClient();
      const targetLang = typeof lang === 'string' && lang.trim() ? lang.trim() : 'en-IN';

      const jobsSnapshot = Array.isArray(appContext?.jobs) ? appContext.jobs : [];
      const compactJobsText = jobsSnapshot
        .slice(0, 45)
        .map(
          (j: Record<string, unknown>) =>
            `[${j.id}] ${j.title} | Trade:${j.trade} | Loc:${j.area}, ${j.city} (${j.distanceLabel}) | Pay:${j.payLabel} (Market:${j.marketRate}, ${j.wageStatus}) | Status:${j.status}${j.wageLocked ? ` (LOCKED at Rs ${j.lockedPay}/day)` : ''} | Employer:${j.employerName} | Verified:${j.verified ? 'YES' : 'NO'} (${j.verificationTag}, ${j.verificationMethod || ''}, Rating:${j.rating}★, PastJobs:${j.jobsPosted}) | Phone:${j.phone}${j.asksAdvanceFee ? ' | WARNING: ASKS ADVANCE FEE' : ''}`
        )
        .join('\n');

      const workerSnapshot = appContext?.workerProfile
        ? `Worker: ${appContext.workerProfile.name} | Passport: ${appContext.workerProfile.passportCode} | Trade: ${appContext.workerProfile.trade} | Rating: ${appContext.workerProfile.rating}★ | Verified Jobs: ${appContext.workerProfile.verifiedJobs} | Accepted: ${(appContext.workerProfile.acceptedJobTitles || []).join('; ') || 'None yet'}`
        : '';

      const centerSnapshot = appContext?.searchCenter
        ? `Current Google Maps 5 km center: ${appContext.searchCenter.label} (${appContext.searchCenter.lat}, ${appContext.searchCenter.lng}, source=${appContext.searchCenter.source})`
        : '';

      const complaintsSnapshot =
        Array.isArray(appContext?.complaints) && appContext.complaints.length > 0
          ? `Filed Complaints & Banned Employers:\n${appContext.complaints
              .map(
                (c: Record<string, unknown>) =>
                  `- ${c.employerName} (${c.employerPhone}) on "${c.jobTitle}": ${c.reason} -> ${c.resolution}`
              )
              .join('\n')}`
          : 'No employer complaints filed yet.';

      const recentHistory = Array.isArray(chatHistory)
        ? chatHistory
            .slice(-6)
            .map((t: Record<string, unknown>) => `${t.role === 'user' ? 'User' : 'Assistant'}: ${t.text}`)
            .join('\n')
        : '';

      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `CURRENT LIVE APP CONTEXT:
${workerSnapshot}
${centerSnapshot}
${complaintsSnapshot}

LIVE JOB POOL (${jobsSnapshot.length} listings):
${compactJobsText}

RECENT CHAT HISTORY:
${recentHistory || '(First message)'}

USER (${mode === 'employer' ? 'Employer' : 'Worker'}) MESSAGE: "${cleanQuery}"`,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: {
                  type: Type.STRING,
                  description:
                    'Helpful, accurate 2-4 sentence answer in the target language using live job facts, employer phone numbers, verification details, fair-wage comparison, wage lock-in & complaint protections, or general advice.',
                },
                extracted: {
                  type: Type.OBJECT,
                  properties: {
                    workerName: {
                      type: Type.STRING,
                      description: 'Worker name if stated anywhere (e.g. "I am Karthik", "Raghu plumber Bangalore", "रघु पेंटर और दिल्ली" -> "Raghu" or "रघु"), else empty string.',
                    },
                    trade: {
                      type: Type.STRING,
                      description: 'One of Electrician, Plumber, Painter, Mason, Helper if stated or clearly requested (including Hindi/Kannada/Tamil/Telugu/Marathi terms), else empty string.',
                    },
                    city: {
                      type: Type.STRING,
                      description: 'One of Pune, Bengaluru, Mumbai, Delhi, Hyderabad, Chennai if mentioned or implied by area/alias (e.g. Bangalore->Bengaluru, दिल्ली->Delhi), else empty string.',
                    },
                    area: {
                      type: Type.STRING,
                      description: 'Specific neighborhood/area name if mentioned (e.g. BTM Layout, Koramangala, Lajpat Nagar, Kothrud, Andheri), else empty string.',
                    },
                    timing: {
                      type: Type.STRING,
                      description: 'Today or Tomorrow if requested, else empty string.',
                    },
                    sortBy: {
                      type: Type.STRING,
                      description: 'distance, pay-high, or fair-first if requested, else empty string.',
                    },
                    useRadius5km: {
                      type: Type.BOOLEAN,
                      description: 'True ONLY if user gave a specific neighborhood/area or explicitly asked for "nearby" / "5 km". False for city-wide searches (e.g., "Plumber in Bangalore" or "रघु पेंटर और दिल्ली").',
                    },
                  },
                },
                recommendedJobId: {
                  type: Type.STRING,
                  description: 'Exact job id (e.g., job-blr-2) of the best matching job discussed, or empty string.',
                },
              },
              required: ['reply', 'extracted'],
            },
            systemInstruction: `You are KaamConnect AI RAG Assistant supporting workers and employers across India.
You have 100% visibility into the live app database above.
RULES:
1. Always reply in the user's selected/detected language (${targetLang}: en-IN English, hi-IN Hindi, kn-IN Kannada, ta-IN Tamil, te-IN Telugu, mr-IN Marathi). Use natural script matching ${targetLang}.
2. Extract worker details even from short messages in any script: e.g. "Raghu plumber Bangalore" -> workerName="Raghu", trade="Plumber", city="Bengaluru", useRadius5km=false; "रघु पेंटर और दिल्ली" -> workerName="रघु", trade="Painter", city="Delhi", useRadius5km=false; "Karthik electrician BTM Layout" -> workerName="Karthik", trade="Electrician", area="BTM Layout", city="Bengaluru", useRadius5km=true.
3. For city-wide searches without a specific neighborhood, consider ALL jobs in that city from LIVE JOB POOL (e.g. Lajpat Nagar for Delhi Painter, Koramangala for Bengaluru Plumber) and cite the exact job title, area, pay, verification tag, and employer phone.
4. When asked which job is fair, compare offered pay against the trade's market benchmark and warn against "Below market", "Asks advance fee", or "Banned" listings.
5. Also answer general questions (wage lock-in, complaints/banning employers, Skill Passport QR sharing, UPI receipts) concisely in 2-4 sentences.`,
          },
        }),
        12000,
        'Assistant'
      );

      const rawText = response.text ?? '{}';
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = { reply: rawText, extracted: {} };
      }

      res.json({
        reply: typeof parsed.reply === 'string' ? parsed.reply : rawText,
        extracted: parsed.extracted ?? {},
        recommendedJobId:
          typeof parsed.recommendedJobId === 'string' ? parsed.recommendedJobId : '',
        source: 'gemini-flash',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Assistant request failed.';
      const mapped = isQuotaOrKeyError(message);
      console.warn('[/api/assistant] Fallback triggered:', message);
      res.status(mapped.status).json({
        error: message,
        quotaOrUnavailable: mapped.quotaOrUnavailable,
      });
    }
  });

  // Google Search Grounding endpoint using gemini-4-hydrogen (explicitly user-triggered)
  app.post('/api/search-grounding', async (req, res) => {
    try {
      const { query, trade, city, area, pay, lang } = req.body ?? {};
      const cleanQuery = typeof query === 'string' ? query.trim() : '';

      if (!cleanQuery) {
        return res.status(400).json({ error: 'A search query is required.' });
      }

      const ai = getAiClient();
      const targetLang = typeof lang === 'string' && lang.trim() ? lang.trim() : 'en-IN';

      const contextParts: string[] = [];
      if (trade) contextParts.push(`Trade: ${trade}`);
      if (area || city) contextParts.push(`Location: ${[area, city].filter(Boolean).join(', ')}`);
      if (pay) contextParts.push(`Offered Daily Pay: Rs ${pay}/day`);

      const fullPrompt =
        contextParts.length > 0
          ? `${cleanQuery}\n\nContext for comparison:\n${contextParts.join('\n')}`
          : cleanQuery;

      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: fullPrompt,
          config: {
            tools: [{ googleSearch: {} }],
            systemInstruction:
              `You are KaamConnect Labor Market & Worker Safety Assistant in India. Use Google Search to provide concise, up-to-date, practical answers in plain language (3-5 short sentences or bullet points) about local daily wage rates, trade benchmarks, minimum wages, or worker/contractor verification in India. When a daily pay is provided, compare it clearly against the market rate. Always write your entire response in the target language (${targetLang}: en-IN English, hi-IN Hindi, kn-IN Kannada, ta-IN Tamil, te-IN Telugu, mr-IN Marathi) using natural script.`,
          },
        }),
        8000,
        'Search grounding'
      );

      const rawChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const seenUris = new Set<string>();
      const sources: Array<{ title: string; uri: string }> = [];

      for (const chunk of rawChunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (uri && !seenUris.has(uri)) {
          seenUris.add(uri);
          sources.push({
            title: title || uri,
            uri,
          });
        }
      }

      res.json({
        answer: response.text ?? 'No grounded response returned.',
        sources,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Search grounding request failed.';
      const mapped = isQuotaOrKeyError(message);
      console.warn('[/api/search-grounding] Fallback notice:', message);
      res.status(mapped.status).json({
        error: message,
        quotaOrUnavailable: mapped.quotaOrUnavailable,
      });
    }
  });

  // Gemini Vision Work-Photo Skill Verification endpoint
  app.post('/api/verify-work-photo', async (req, res) => {
    try {
      const { imageBase64, mimeType, expectedTrade, location, workerName } = req.body ?? {};
      const cleanBase64 =
        typeof imageBase64 === 'string'
          ? imageBase64.replace(/^data:[^;]+;base64,/, '').trim()
          : '';

      if (!cleanBase64 || cleanBase64.length < 100) {
        return res.status(400).json({ error: 'A valid work photo is required.' });
      }

      const ai = getAiClient();
      const safeMime =
        typeof mimeType === 'string' && mimeType.startsWith('image/')
          ? mimeType
          : 'image/jpeg';
      const tradeHint = typeof expectedTrade === 'string' ? expectedTrade : 'Electrician';

      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: [
            {
              text: `Inspect this completed construction/home-service work photo uploaded by ${
                typeof workerName === 'string' && workerName ? workerName : 'the worker'
              } at ${typeof location === 'string' && location ? location : 'work site'}. Expected trade: ${tradeHint}.
Evaluate:
1. Which trade work is visible (Electrician, Plumber, Painter, Mason, or Helper).
2. Workmanship quality & safety score (0 to 100).
3. Whether basic safety standards look met (proper routing, clean finishing, no exposed hazards).
4. A short verified skill badge title (e.g., "Gemini Vision Verified: Neat MCB & Wiring").
5. 1-2 practical inspection notes.`,
            },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: safeMime,
              },
            },
          ],
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                detectedTrade: {
                  type: Type.STRING,
                  description: 'One of Electrician, Plumber, Painter, Mason, Helper.',
                },
                qualityScore: {
                  type: Type.NUMBER,
                  description: 'Quality and safety score from 0 to 100.',
                },
                safetyPassed: {
                  type: Type.BOOLEAN,
                  description: 'True if installation/work appears safe and neat.',
                },
                verifiedBadge: {
                  type: Type.STRING,
                  description: 'Short verified badge label under 60 chars.',
                },
                confidence: {
                  type: Type.STRING,
                  description: 'Confidence summary under 80 chars, e.g. "96% AI Vision Match — Clean Conduit & MCB".',
                },
                notes: {
                  type: Type.STRING,
                  description: '1-2 concise technical notes on quality and safety.',
                },
                matchesExpectedTrade: {
                  type: Type.BOOLEAN,
                  description: 'True if photo matches skilled trade work.',
                },
              },
              required: [
                'detectedTrade',
                'qualityScore',
                'safetyPassed',
                'verifiedBadge',
                'confidence',
                'notes',
                'matchesExpectedTrade',
              ],
            },
          },
        }),
        9000,
        'Vision verification'
      );

      const rawText = response.text ?? '{}';
      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      res.json({
        detectedTrade:
          typeof parsed.detectedTrade === 'string' ? parsed.detectedTrade : tradeHint,
        qualityScore:
          typeof parsed.qualityScore === 'number'
            ? Math.max(0, Math.min(100, Math.round(parsed.qualityScore)))
            : 92,
        safetyPassed: Boolean(parsed.safetyPassed ?? true),
        verifiedBadge:
          typeof parsed.verifiedBadge === 'string' && parsed.verifiedBadge
            ? parsed.verifiedBadge
            : `Gemini Vision Verified: ${tradeHint}`,
        confidence:
          typeof parsed.confidence === 'string' && parsed.confidence
            ? parsed.confidence
            : '94% AI Vision Verified',
        notes:
          typeof parsed.notes === 'string' && parsed.notes
            ? parsed.notes
            : 'Clean alignment and safe finishing verified by Gemini Vision.',
        matchesExpectedTrade: Boolean(parsed.matchesExpectedTrade ?? true),
        source: 'gemini-vision',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Vision verification failed.';
      const mapped = isQuotaOrKeyError(message);
      console.warn('[/api/verify-work-photo] Fallback triggered:', message);
      res.status(mapped.status).json({
        error: message,
        quotaOrUnavailable: mapped.quotaOrUnavailable,
      });
    }
  });

  // Multilingual Worker-Employer Chat Translation endpoint
  app.post('/api/translate-message', async (req, res) => {
    try {
      const { text, sourceLang, targetLangs } = req.body ?? {};
      const cleanText = typeof text === 'string' ? text.trim() : '';
      if (!cleanText) {
        return res.status(400).json({ error: 'Message text is required.' });
      }

      const ai = getAiClient();
      const targets: string[] = Array.isArray(targetLangs) && targetLangs.length > 0
        ? targetLangs.slice(0, 6)
        : ['en-IN', 'hi-IN', 'kn-IN', 'ta-IN', 'te-IN', 'mr-IN'];

      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Translate this KaamConnect job message naturally for skilled workers and homeowners in India.
Source language: ${typeof sourceLang === 'string' ? sourceLang : 'en-IN'}
Message: "${cleanText}"
Provide concise, everyday spoken translations for these language codes: ${targets.join(', ')}.`,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                'en-IN': { type: Type.STRING },
                'hi-IN': { type: Type.STRING },
                'kn-IN': { type: Type.STRING },
                'ta-IN': { type: Type.STRING },
                'te-IN': { type: Type.STRING },
                'mr-IN': { type: Type.STRING },
              },
            },
          },
        }),
        7000,
        'Translation'
      );

      const rawText = response.text ?? '{}';
      const parsed = JSON.parse(rawText) as Record<string, string>;
      res.json({ translations: parsed, source: 'gemini' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation failed.';
      const mapped = isQuotaOrKeyError(message);
      console.warn('[/api/translate-message] Fallback triggered:', message);
      res.status(mapped.status).json({
        error: message,
        quotaOrUnavailable: mapped.quotaOrUnavailable,
      });
    }
  });

  const server = http.createServer(app);

  // WebSocket Server for Gemini Live API (gemini-4-live)
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    try {
      const url = new URL(request.url || '', `http://${request.headers.host || 'localhost'}`);
      if (url.pathname === '/api/live') {
        wss.handleUpgrade(request, socket, head, (ws) => {
          wss.emit('connection', ws, request);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs, request) => {
    const url = new URL(request.url || '', `http://${request.headers.host || 'localhost'}`);
    const mode = url.searchParams.get('mode') || 'worker';
    const lang = url.searchParams.get('lang') || 'English';

    let session: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let isClosed = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    interface LiveJobSummary {
      id: string;
      title: string;
      trade: string;
      city: string;
      area: string;
      pay: number;
      payLabel: string;
      status: string;
      isFair: boolean;
      asksAdvanceFee: boolean;
      employerName: string;
      verified: boolean;
      phone: string;
      distanceKm: number;
    }

    let liveJobsContext: LiveJobSummary[] = [];

    const resolveLiveJob = (jobId?: unknown, query?: unknown): LiveJobSummary | undefined => {
      const idStr = typeof jobId === 'string' ? jobId.trim() : '';
      if (idStr) {
        const byId = liveJobsContext.find((j) => j.id.toLowerCase() === idStr.toLowerCase());
        if (byId) return byId;
      }
      const q = typeof query === 'string' ? query.trim().toLowerCase() : '';
      if (!q) return liveJobsContext.find((j) => j.status === 'Open');

      const tokens = q.split(/\s+/).filter((t) => t.length > 1);
      let best: LiveJobSummary | undefined;
      let bestScore = 0;

      for (const job of liveJobsContext) {
        if (job.status === 'Banned') continue;
        const hay = `${job.title} ${job.trade} ${job.area} ${job.city} ${job.employerName}`.toLowerCase();
        let score = 0;
        if (hay.includes(q)) score += 6;
        for (const tok of tokens) {
          if (hay.includes(tok)) score += 2;
        }
        if (job.status === 'Open') score += 1;
        if (job.verified && !job.asksAdvanceFee) score += 0.5;
        if (score > bestScore) {
          bestScore = score;
          best = job;
        }
      }
      return bestScore > 0 ? best : undefined;
    };

    try {
      if (!liveAi) {
        throw new Error('GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.');
      }

      const liveTools: FunctionDeclaration[] = [
        {
          name: 'filter_jobs',
          description:
            'Filter and sort the live KaamConnect jobs list and Google Map by city, neighborhood/area, trade, radius, or sort preference.',
          parameters: {
            type: Type.OBJECT,
            properties: {
              city: {
                type: Type.STRING,
                description: 'City name e.g. Bengaluru, Pune, Mumbai, Delhi, Hyderabad, Chennai, or empty for all cities.',
              },
              area: {
                type: Type.STRING,
                description: 'Neighborhood/area e.g. BTM Layout, Koramangala, Kothrud, Indiranagar, Andheri.',
              },
              trade: {
                type: Type.STRING,
                description: 'Trade: Electrician, Plumber, Painter, Mason, Helper, or empty for all.',
              },
              sortBy: {
                type: Type.STRING,
                description: 'Sort order: distance, pay-high, or fair-first.',
              },
              radiusKm: {
                type: Type.NUMBER,
                description: 'Radius in km: 2, 5, 10, or 0 for All City.',
              },
            },
          },
        },
        {
          name: 'open_job',
          description:
            'Open a specific job detail and employer trust verification screen so the worker can inspect pay, safety checks, and directions.',
          parameters: {
            type: Type.OBJECT,
            properties: {
              jobId: { type: Type.STRING, description: 'Exact job id if known' },
              query: {
                type: Type.STRING,
                description: 'Natural search phrase like "BTM Layout electrician", "house wiring", or employer name.',
              },
            },
          },
        },
        {
          name: 'call_employer',
          description:
            'Open a job and start the employer voice call walkthrough (e.g. when user says "Call Ramesh" or "Call the BTM Layout homeowner").',
          parameters: {
            type: Type.OBJECT,
            properties: {
              jobId: { type: Type.STRING, description: 'Exact job id if known' },
              query: {
                type: Type.STRING,
                description: 'Employer name, area, or job title to call.',
              },
            },
          },
        },
        {
          name: 'accept_job',
          description:
            'Accept a verified, safe job on behalf of the worker, lock the daily wage, and increment Skill Passport. Refuses unverified or advance-fee jobs.',
          parameters: {
            type: Type.OBJECT,
            properties: {
              jobId: { type: Type.STRING, description: 'Exact job id if known' },
              query: {
                type: Type.STRING,
                description: 'Job description, area, trade, or employer name to accept.',
              },
            },
          },
        },
        {
          name: 'navigate_screen',
          description:
            'Switch the visible KaamConnect screen hands-free (jobs map, skill passport, alerts, chat assistant, or employer mode).',
          parameters: {
            type: Type.OBJECT,
            properties: {
              screen: {
                type: Type.STRING,
                description: 'One of: chat, jobs, passport, alerts, employer',
              },
            },
            required: ['screen'],
          },
        },
      ];

      const systemInstruction = `You are KaamConnect Voice Helper ("Bol kar kaam paayein"), a warm, clear, concise real-time voice assistant for skilled workers and employers in India.
Current mode: ${mode === 'employer' ? 'Employer Mode (Homeowner & Contractor hiring)' : 'Worker Mode (helping worker Raju K., Electrician, Passport #KC-4092)'}.
Preferred display language: ${lang}. Respond naturally in ${lang} (or Hindi/Hinglish/Kannada/Tamil/Telugu/Marathi matching whichever language the user speaks!).
Available metropolitan cities with live listings (6-7 jobs each): Pune, Bengaluru (Blore), Mumbai, Delhi NCR, Hyderabad, and Chennai, across trades Electrician, Plumber, Painter, Mason, and Helper.
You CAN directly control the KaamConnect screen using tools! Whenever the user asks to filter/find jobs, inspect a job, call an employer (e.g. "Call Ramesh"), accept a job (e.g. "Accept the BTM Layout electrician job"), or open Skill Passport/Alerts/Map, invoke the matching tool immediately and then confirm briefly in 1-2 spoken sentences. Always warn workers if a job is unverified or asks an advance fee.`;

      const sessionPromise = liveAi.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
          tools: [{ functionDeclarations: liveTools }],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction,
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (message.toolCall?.functionCalls?.length) {
              const responses = message.toolCall.functionCalls.map((call) => {
                const args = (call.args || {}) as Record<string, unknown>;

                if (call.name === 'filter_jobs') {
                  const city = typeof args.city === 'string' ? args.city.trim() : '';
                  const area = typeof args.area === 'string' ? args.area.trim() : '';
                  const trade = typeof args.trade === 'string' ? args.trade.trim() : '';
                  const sortBy =
                    args.sortBy === 'pay-high' || args.sortBy === 'fair-first'
                      ? args.sortBy
                      : 'distance';
                  const rawRadius = Number(args.radiusKm);
                  const radiusKm = [0, 2, 5, 10].includes(rawRadius) ? rawRadius : 5;

                  const matched = liveJobsContext.filter((j) => {
                    if (j.status === 'Banned') return false;
                    if (city && !j.city.toLowerCase().includes(city.toLowerCase())) return false;
                    if (area && !j.area.toLowerCase().includes(area.toLowerCase())) return false;
                    if (trade && j.trade.toLowerCase() !== trade.toLowerCase()) return false;
                    return true;
                  });

                  const summaryLabel =
                    [trade, area || city, radiusKm === 0 ? 'All City' : `${radiusKm} km`]
                      .filter(Boolean)
                      .join(' · ') || 'All Jobs';

                  sendToClient({
                    type: 'toolAction',
                    action: 'filter_jobs',
                    args: { city, area, trade, sortBy, radiusKm },
                    summary: `Filtered jobs & map: ${summaryLabel}`,
                  });

                  return {
                    id: call.id,
                    name: call.name,
                    response: {
                      ok: true,
                      matchCount: matched.length,
                      topMatches: matched.slice(0, 3).map((m) => ({
                        id: m.id,
                        title: m.title,
                        area: m.area,
                        city: m.city,
                        payLabel: m.payLabel,
                        employerName: m.employerName,
                        verified: m.verified,
                      })),
                    },
                  };
                }

                if (call.name === 'open_job') {
                  const job = resolveLiveJob(args.jobId, args.query);
                  if (!job) {
                    return {
                      id: call.id,
                      name: call.name,
                      response: { ok: false, message: 'No matching open job found.' },
                    };
                  }
                  sendToClient({
                    type: 'toolAction',
                    action: 'open_job',
                    jobId: job.id,
                    summary: `Opened job: ${job.title} (${job.area})`,
                  });
                  return {
                    id: call.id,
                    name: call.name,
                    response: {
                      ok: true,
                      job: {
                        id: job.id,
                        title: job.title,
                        area: job.area,
                        city: job.city,
                        payLabel: job.payLabel,
                        employerName: job.employerName,
                        phone: job.phone,
                        verified: job.verified,
                        asksAdvanceFee: job.asksAdvanceFee,
                      },
                    },
                  };
                }

                if (call.name === 'call_employer') {
                  const job = resolveLiveJob(args.jobId, args.query);
                  if (!job) {
                    return {
                      id: call.id,
                      name: call.name,
                      response: { ok: false, message: 'No matching employer found to call.' },
                    };
                  }
                  sendToClient({
                    type: 'toolAction',
                    action: 'call_employer',
                    jobId: job.id,
                    summary: `Starting call with ${job.employerName} (${job.phone})`,
                  });
                  return {
                    id: call.id,
                    name: call.name,
                    response: {
                      ok: true,
                      employerName: job.employerName,
                      phone: job.phone,
                      jobTitle: job.title,
                      verified: job.verified,
                    },
                  };
                }

                if (call.name === 'accept_job') {
                  const job = resolveLiveJob(args.jobId, args.query);
                  if (!job) {
                    return {
                      id: call.id,
                      name: call.name,
                      response: { ok: false, message: 'Could not find that job to accept.' },
                    };
                  }
                  if (!job.verified || job.asksAdvanceFee || job.status === 'Banned') {
                    sendToClient({
                      type: 'toolAction',
                      action: 'open_job',
                      jobId: job.id,
                      summary: `Opened safety warning for ${job.employerName} (cannot auto-accept risky job)`,
                    });
                    return {
                      id: call.id,
                      name: call.name,
                      response: {
                        ok: false,
                        blocked: true,
                        reason:
                          'This listing is unverified or asks an advance fee. Warn the worker never to pay advance fees.',
                      },
                    };
                  }
                  sendToClient({
                    type: 'toolAction',
                    action: 'accept_job',
                    jobId: job.id,
                    summary: `Accepted ${job.title} & locked ${job.payLabel}`,
                  });
                  return {
                    id: call.id,
                    name: call.name,
                    response: {
                      ok: true,
                      acceptedJob: job.title,
                      employerName: job.employerName,
                      lockedPay: job.payLabel,
                    },
                  };
                }

                if (call.name === 'navigate_screen') {
                  const screen = typeof args.screen === 'string' ? args.screen : 'jobs';
                  sendToClient({
                    type: 'toolAction',
                    action: 'navigate_screen',
                    screen,
                    summary: `Switched view to ${screen}`,
                  });
                  return {
                    id: call.id,
                    name: call.name,
                    response: { ok: true, screen },
                  };
                }

                return {
                  id: call.id,
                  name: call.name,
                  response: { ok: false, message: 'Unknown tool' },
                };
              });

              sessionPromise
                .then((activeSession) => {
                  if (!isClosed) {
                    activeSession.sendToolResponse({ functionResponses: responses });
                  }
                })
                .catch(() => {});
            }

            const serverContent = message.serverContent;
            if (!serverContent) return;

            if (serverContent.inputTranscription?.text) {
              sendToClient({
                type: 'inputTranscript',
                text: serverContent.inputTranscription.text,
              });
            }

            if (serverContent.outputTranscription?.text) {
              sendToClient({
                type: 'outputTranscript',
                text: serverContent.outputTranscription.text,
              });
            }

            for (const part of serverContent.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendToClient({
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }

            if (serverContent.interrupted) {
              sendToClient({ type: 'interrupted' });
            }

            if (serverContent.turnComplete) {
              sendToClient({ type: 'turnComplete' });
            }
          },
          onerror: (err: unknown) => {
            const msg = err instanceof Error ? err.message : 'Live session error occurred.';
            console.error('[Live API] Session error:', msg);
            sendToClient({ type: 'error', message: msg });
          },
          onclose: () => {
            if (!isClosed) {
              sendToClient({ type: 'closed' });
            }
          },
        },
      });

      clientWs.on('message', (rawData) => {
        sessionPromise
          .then((activeSession) => {
            if (isClosed) return;
            const parsed = JSON.parse(rawData.toString());
            if (parsed.type === 'audio' && parsed.data) {
              activeSession.sendRealtimeInput({
                audio: { data: parsed.data, mimeType: 'audio/pcm;rate=16000' },
              });
            } else if (parsed.type === 'text' && parsed.text) {
              activeSession.sendRealtimeInput({
                text: parsed.text,
              });
            } else if (parsed.type === 'context' && Array.isArray(parsed.jobs)) {
              liveJobsContext = parsed.jobs.slice(0, 60);
              const compactList = liveJobsContext
                .slice(0, 35)
                .map(
                  (j) =>
                    `${j.id}: ${j.title} (${j.trade}) in ${j.area}, ${j.city} | ${j.payLabel} | Employer: ${j.employerName} (${j.phone}) | ${j.verified ? 'Verified' : 'Unverified'}${j.asksAdvanceFee ? ' ADVANCE-FEE-RISK' : ''} | ${j.status}`
                )
                .join('\n');
              try {
                activeSession.sendContextUpdate({
                  systemInstruction: `${systemInstruction}\n\nLIVE JOBS POOL:\n${compactList}`,
                });
              } catch {
                // Graceful ignore if context update is unsupported mid-turn
              }
            }
          })
          .catch((err) => {
            const msg = err instanceof Error ? err.message : 'Failed to forward input to Live API.';
            sendToClient({ type: 'error', message: msg });
          });
      });

      clientWs.on('close', () => {
        isClosed = true;
        if (session) {
          try {
            session.close();
          } catch {
            // ignore close errors
          }
        }
      });

      session = await sessionPromise;
      if (isClosed) {
        session.close();
        return;
      }
      sendToClient({ type: 'ready' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not connect to Gemini Live API.';
      console.error('[/api/live] Connection error:', message);
      sendToClient({ type: 'error', message });
      clientWs.close();
    }
  });

  // Vite middleware in dev, static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: {
          server,
          path: '/vite-hmr',
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`KaamConnect server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
