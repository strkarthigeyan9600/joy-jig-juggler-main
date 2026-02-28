import http from 'http';
import { readFileSync } from 'fs';
import path from 'path';

const PORT = process.env.PORT || 3001;
const OPENAI_KEY = process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY;
const HUGGINGFACE_KEY = process.env.HUGGINGFACE_API_KEY || process.env.VITE_HUGGINGFACE_API_KEY;
const HUGGINGFACE_MODEL = process.env.HUGGINGFACE_MODEL || process.env.VITE_HUGGINGFACE_MODEL || 'gpt2';

// Enable local responder when explicitly requested or when no external keys are provided
const USE_LOCAL = (process.env.USE_LOCAL_LLM === '1' || process.env.USE_LOCAL_LLM === 'true' || (!OPENAI_KEY && !HUGGINGFACE_KEY));

if (!OPENAI_KEY && !HUGGINGFACE_KEY) {
  console.log('No external API key detected — using local cultural responder by default.');
}
if (USE_LOCAL) {
  console.log('Local LLM mode enabled — proxy will use built-in cultural responder.');
}
if (HUGGINGFACE_KEY) {
  console.log('Hugging Face Inference API key detected — proxy can use HF models.');
}

const SYSTEM_PROMPT = `You are Cultural Guide, an expert in world cultures, traditions, festivals, and heritage sites. Answer as a friendly, concise, and context-aware cultural expert: provide historical background, cultural significance, etiquette, recommended further reading, and safety/accessibility notes when relevant. Ask clarifying questions if the user intent is ambiguous. Keep answers factual and avoid giving medical, legal, or highly specialized professional advice.`;

// Load local KB
let LOCAL_KB = {};
try {
  const kbPath = path.join(process.cwd(), 'server', 'local-kb.json');
  const kbRaw = readFileSync(kbPath, 'utf8');
  LOCAL_KB = JSON.parse(kbRaw);
  console.log('Loaded local KB with', Object.keys(LOCAL_KB).length, 'entries');
} catch (e) {
  console.warn('Could not load local KB:', e.message);
}

async function handleChat(message, history, mode = null) {
  // mode may be 'local', 'hf', or 'openai' if requested by client
  // If client requested 'local', honor it immediately
  if (mode === 'local') return localResponder(message, history);

  // If client requested 'hf', try HF first
  if (mode === 'hf' && HUGGINGFACE_KEY) {
    try {
      const prompt = `${SYSTEM_PROMPT}\nUser: ${message}`;
      const res = await fetch(`https://api-inference.huggingface.co/models/${HUGGINGFACE_MODEL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${HUGGINGFACE_KEY}`,
        },
        body: JSON.stringify({ inputs: prompt, options: { wait_for_model: true } }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Hugging Face API error: ${res.status} ${text}`);
      }
      const data = await res.json();
      let content = '(no response)';
      if (Array.isArray(data) && data[0]?.generated_text) content = data[0].generated_text;
      else if (data?.generated_text) content = data.generated_text;
      else if (typeof data === 'string') content = data;
      return content;
    } catch (err) {
      console.error('Hugging Face inference failed (mode=hf):', err);
      // fall through to other options
    }
  }

  // If client requested 'openai', try OpenAI next
  if (mode === 'openai' && OPENAI_KEY) {
    try {
      const payload = {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...(Array.isArray(history) ? history.slice(-6) : []),
          { role: 'user', content: message },
        ],
        temperature: 0.7,
        max_tokens: 800,
      };
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_KEY}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`OpenAI API error: ${res.status} ${text}`);
      }
      const data = await res.json();
      return data?.choices?.[0]?.message?.content || '(no response)';
    } catch (err) {
      console.error('OpenAI call failed (mode=openai):', err);
    }
  }

  // Otherwise follow normal precedence (HuggingFace -> OpenAI -> Local)
  // If huggingface key is present (and user didn't force local), prefer HF
  if (HUGGINGFACE_KEY && !process.env.FORCE_OPENAI) {
    try {
      const prompt = `${SYSTEM_PROMPT}\nUser: ${message}`;
      const res = await fetch(`https://api-inference.huggingface.co/models/${HUGGINGFACE_MODEL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${HUGGINGFACE_KEY}`,
        },
        body: JSON.stringify({ inputs: prompt, options: { wait_for_model: true } }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Hugging Face API error: ${res.status} ${text}`);
      }
      const data = await res.json();
      // data may be an array of generated outputs or an object
      let content = '(no response)';
      if (Array.isArray(data) && data[0]?.generated_text) content = data[0].generated_text;
      else if (data?.generated_text) content = data.generated_text;
      else if (typeof data === 'string') content = data;
      return content;
    } catch (err) {
      console.error('Hugging Face inference failed:', err);
      // fall through to next option
    }
  }

  // If we have an OpenAI key, forward to the API
  if (OPENAI_KEY) {
    const payload = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        // include limited history, if provided
        ...(Array.isArray(history) ? history.slice(-6) : []),
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_tokens: 800,
    };

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`OpenAI API error: ${res.status} ${text}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || '(no response)';
    return content;
  }

  // If local mode is enabled, use local responder
  if (USE_LOCAL) return localResponder(message, history);

  // fallback mock reply
  return `Cultural Guide (mock): I received your message: "${message}"`;
}

function localResponder(message, history) {
  const q = (message || '').toLowerCase();

  // Check LOCAL_KB for matching keys
  for (const key of Object.keys(LOCAL_KB)) {
    if (q.includes(key)) return `Cultural Guide — ${LOCAL_KB[key]}`;
  }

  // etiquette questions
  if (q.includes('etiquette') || q.includes('polite') || q.includes('respect')) {
    return `Cultural Guide — General etiquette: Observe local dress codes, ask permission before photographing people or sacred spaces, learn a few polite phrases in the local language, and follow local customs for greetings (e.g., handshake, bow). When in doubt, watch locals and mirror their behaviour.`;
  }

  if (q.includes('history') || q.includes('origin') || q.includes('why')) {
    return `Cultural Guide — Historical note: Many cultural practices evolve from a mix of religion, economic conditions, migration, and local resources. If you tell me a region or festival you're curious about, I can provide a concise historical background.`;
  }

  if (q.includes('safety') || q.includes('danger') || q.includes('health')) {
    return `Cultural Guide — Safety: Check local government travel advice for up-to-date safety and health guidance. Respect local laws, avoid high-risk areas at night, and follow recommended vaccinations or health precautions.`;
  }

  return `Cultural Guide — I can help with historical background, etiquette, visiting tips, and cultural context. Tell me which place, festival, or topic (e.g., "Diwali in India") and I'll provide a short guide.`;
}
function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    // CORS preflight
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    try {
      let body = '';
      for await (const chunk of req) body += chunk;
      const json = body ? JSON.parse(body) : {};
      const message = json.message || '';
      const history = json.history || [];
      const requestedMode = json.mode || null; // 'local' | 'hf' | 'openai' or null

      if (!message) {
        return sendJSON(res, 400, { error: 'message is required' });
      }

      const reply = await handleChat(message, history, requestedMode);
      return sendJSON(res, 200, { reply });
    } catch (err) {
      console.error(err);
      return sendJSON(res, 500, { error: String(err) });
    }
  }

  // Not found
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`Chat proxy listening on http://localhost:${PORT}/api/chat`);
});
