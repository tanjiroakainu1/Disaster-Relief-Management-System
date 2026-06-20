/**
 * Vercel serverless function — Relief AI external knowledge API
 * Route: POST /api/chat
 */

const TERM_MAP = {
  typhoon: 'Typhoon',
  earthquake: 'Earthquake',
  flood: 'Flood',
  ndrrmc: 'National Disaster Risk Reduction and Management Council',
  'humanitarian aid': 'Humanitarian aid',
  evacuation: 'Evacuation',
  'disaster preparedness': 'Disaster preparedness',
  'philippines economy': 'Economy of the Philippines',
  'climate change': 'Climate change',
  'first aid': 'First aid',
  'red cross': 'International Red Cross and Red Crescent Movement',
  unicef: 'UNICEF',
  who: 'World Health Organization',
  'ring of fire': 'Pacific Ring of Fire',
  bagyo: 'Typhoon',
  lindol: 'Earthquake',
  baha: 'Flood',
};

const BUILTIN_ANSWERS = [
  {
    key: 'disaster management',
    answer:
      '**Disaster Management** is the organization and management of resources and responsibilities for dealing with all humanitarian aspects of emergencies. DRMS digitizes incident tracking, evacuation, inventory, and beneficiary assistance.',
  },
  {
    key: 'humanitarian logistics',
    answer:
      '**Humanitarian Logistics** delivers life-saving supplies during crises. DRMS tracks inventory from warehouse to beneficiary distribution with real-time stock monitoring.',
  },
  {
    key: 'evacuation center',
    answer:
      '**Evacuation Centers** are safe shelters for people displaced by disasters. DRMS tracks capacity, occupancy, and assigned managers for each center.',
  },
  {
    key: 'search and rescue',
    answer:
      '**Search and Rescue (SAR)** teams locate and extract people from disaster zones. DRMS assigns response teams with SAR specialization to active incidents.',
  },
  {
    key: 'food security',
    answer:
      '**Food Security** during disasters ensures affected populations receive adequate nutrition. DRMS schedules rice, canned goods, and food pack distributions to registered beneficiaries.',
  },
  {
    key: 'password security',
    answer:
      '**Password Security Best Practices:**\n• Use 12+ characters with mixed case, numbers, symbols\n• Never reuse passwords across systems\n• Change passwords after any suspected breach',
  },
];

function extractSearchTerm(query) {
  let q = query.toLowerCase();
  q = q.replace(/^(what is|what are|who is|who are|tell me about|explain|define|how does|describe)\s+/i, '');
  q = q.replace(/\?+$/g, '').trim();

  for (const [key, val] of Object.entries(TERM_MAP)) {
    if (q.includes(key)) return val;
  }

  return q.replace(/\b\w/g, (c) => c.toUpperCase());
}

function getBuiltinAnswer(query) {
  const q = query.toLowerCase();
  for (const { key, answer } of BUILTIN_ANSWERS) {
    if (q.includes(key)) return answer;
  }
  return null;
}

async function searchWikipedia(query) {
  const searchTerm = extractSearchTerm(query);
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchTerm)}`;

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'DRMS-ReliefAI/1.0 (Vercel)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.extract) return null;

    let answer = `**${data.title ?? searchTerm}** (via Wikipedia)\n\n${data.extract}`;
    const pageUrl = data.content_urls?.desktop?.page;
    if (pageUrl) answer += `\n\n📖 Read more: ${pageUrl}`;
    return answer;
  } catch {
    return null;
  }
}

async function searchDuckDuckGo(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_redirect=1&skip_disambig=1`;

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'DRMS-ReliefAI/1.0 (Vercel)' },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.AbstractText) return null;

    return `**${data.AbstractSource ?? 'DuckDuckGo'}**\n\n${data.AbstractText}`;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'POST required' });
  }

  const { message = '', test = false } = req.body ?? {};
  const trimmed = String(message).trim();

  if (test || trimmed === 'ping') {
    return res.status(200).json({
      success: true,
      answer: 'Relief AI API is online and ready on Vercel! 🆘',
      source: 'general',
    });
  }

  if (!trimmed) {
    return res.status(400).json({ success: false, error: 'Empty message' });
  }

  const wikiAnswer = await searchWikipedia(trimmed);
  if (wikiAnswer) {
    return res.status(200).json({
      success: true,
      answer: wikiAnswer,
      source: 'wikipedia',
      suggestions: ['Tell me more', 'How does this relate to DRMS?', 'What is DRMS?'],
    });
  }

  const ddgAnswer = await searchDuckDuckGo(trimmed);
  if (ddgAnswer) {
    return res.status(200).json({
      success: true,
      answer: ddgAnswer,
      source: 'general',
    });
  }

  const builtin = getBuiltinAnswer(trimmed);
  if (builtin) {
    return res.status(200).json({
      success: true,
      answer: builtin,
      source: 'general',
    });
  }

  return res.status(200).json({
    success: true,
    answer: `I searched external sources but couldn't find a detailed answer for "${trimmed}". Try being more specific, or ask me about **DRMS** — I have extensive built-in knowledge about our disaster relief system!`,
    source: 'general',
  });
}
