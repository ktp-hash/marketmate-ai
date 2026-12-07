import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEMO_BUSINESSES } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const STORE_PATH = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'marketmate-store.json')
  : path.join(DATA_DIR, 'store.json');
const FESTIVALS_PATH = path.join(DATA_DIR, 'festivals.json');

function createInitialStore() {
  const businesses = DEMO_BUSINESSES.map((b) => ({
    id: b.id,
    key: b.key,
    name: b.name,
    emoji: b.emoji,
    category: b.category,
    city: b.city,
    locality: b.locality,
    address_hint: b.address_hint,
    vibe: b.vibe,
    language: b.language,
    plan: b.plan,
    active_campaign_title: b.active_campaign_title,
    radius_label: b.radius_label,
    default_offer_label: b.default_offer_label,
    created_at: new Date().toISOString(),
  }));

  const products = DEMO_BUSINESSES.flatMap((b) => b.products);
  const segmentsByBusiness = {};
  for (const b of DEMO_BUSINESSES) {
    segmentsByBusiness[b.id] = b.segments;
  }

  const campaigns = DEMO_BUSINESSES.map((b) => ({
    id: `cmp_${b.key}_active`,
    business_id: b.id,
    event: 'Monsoon Special',
    goal: 'Boost Footfall',
    segment: b.segments[0].name,
    budget_inr: 1500,
    status: 'active',
    applied_optimizations: [],
    days: [
      { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: 'Teaser Story & Poll', budget_inr: 150 },
      { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: 'Broadcast to Regulars', budget_inr: 200 },
      { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Product Reel', budget_inr: 250 },
      { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Early-bird Combo Reminder', budget_inr: 200 },
      { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: 'Weekend Rush Broadcast', budget_inr: 300 },
      { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Customer UGC Repost + Offer', budget_inr: 200 },
      { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Last-chance Evening Push', budget_inr: 200 },
    ],
    created_at: new Date().toISOString(),
  }));

  return {
    businesses,
    products,
    segmentsByBusiness,
    campaigns,
    simulationsByCampaign: {},
  };
}

let memoryStore = null;

export function loadStore() {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      memoryStore = JSON.parse(raw);
      return memoryStore;
    }
  } catch {
    // Fallback to initial store
  }
  memoryStore = createInitialStore();
  saveStore();
  return memoryStore;
}

export function saveStore() {
  if (!memoryStore) return;
  try {
    const dir = path.dirname(STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(memoryStore, null, 2), 'utf-8');
  } catch {
    // Ignore write errors in read-only serverless environments; memoryStore remains active
  }
}

export function loadFestivals() {
  try {
    const raw = fs.readFileSync(FESTIVALS_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
