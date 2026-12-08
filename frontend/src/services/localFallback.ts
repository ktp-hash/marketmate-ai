import { formatINR } from '../data/demoSeeds';
import {
  Business,
  Campaign,
  CustomerSegment,
  DiscountGuardrail,
  FestivalMoment,
  GeneratedContentKit,
  LanguageCode,
  OptimizationInsight,
  SimulationResult,
} from '../types';

export const DEMO_BUSINESSES_LIST: Business[] = [
  {
    id: 'biz_cafe',
    key: 'cafe',
    name: 'Brew & Bake Café',
    emoji: '☕',
    category: 'Specialty Café / Bakery',
    city: 'Bengaluru',
    locality: 'Indiranagar',
    address_hint: '100 Feet Rd, Indiranagar',
    vibe: 'Cozy & Hip',
    language: 'hinglish',
    plan: 'Starter Free',
    active_campaign_title: 'Monsoon Weekend Campaign Active',
    radius_label: '2km Indiranagar radius',
    default_offer_label: '₹199 Monsoon Combo',
    products: [
      {
        id: 'prod_cafe_1',
        business_id: 'biz_cafe',
        name: 'Filter Coffee + Butter Croissant Combo',
        price_inr: 199,
        original_price_inr: 259,
        margin_pct: 62,
        description: 'Authentic South Indian filter kaapi paired with a warm flaky butter croissant.',
        is_hero: true,
      },
      {
        id: 'prod_cafe_2',
        business_id: 'biz_cafe',
        name: 'Cold Brew + Warm Walnut Brownie',
        price_inr: 199,
        original_price_inr: 260,
        margin_pct: 65,
        description: '18-hour slow-steeped Chikmagalur cold brew with gooey walnut brownie.',
        is_hero: true,
      },
      {
        id: 'prod_cafe_3',
        business_id: 'biz_cafe',
        name: 'Monsoon Masala Chai + Samosa Duo',
        price_inr: 199,
        original_price_inr: 245,
        margin_pct: 68,
        description: 'Adrak-elaichi masala chai with two crispy Punjabi samosas.',
        is_hero: false,
      },
    ],
    segments: [
      {
        id: 'seg_cafe_1',
        name: 'Tech Park Office Crowd',
        emoji: '💼',
        match_pct: 92,
        est_reach: 6400,
        peak_hours: '4–7 PM',
        description: 'Within 2km • Peak 4–7 PM • Remote workers & startup teams looking for afternoon caffeine.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Cold Brew + Brownie ₹199',
        recommended_product: 'Cold Brew + Warm Walnut Brownie',
        recommended_price: 199,
        bar_color: 'emerald',
        hook: 'Beat the 4 PM slump with our ₹199 Cold Brew + Brownie combo!',
      },
      {
        id: 'seg_cafe_2',
        name: 'Weekend Café Hoppers',
        emoji: '☕',
        match_pct: 87,
        est_reach: 5100,
        peak_hours: 'Sat–Sun 11 AM–8 PM',
        description: 'Ages 20–30 • Sat–Sun • Drawn to aesthetic Reels, artisanal bakes, and rain-day combos.',
        best_channel: 'Instagram Reels',
        recommended_offer: '2 Coffees + Tart ₹349',
        recommended_product: 'Filter Coffee + Butter Croissant Combo',
        recommended_price: 349,
        bar_color: 'primary',
        hook: 'Rainy Indiranagar vibes + artisanal bakes under ₹350.',
      },
      {
        id: 'seg_cafe_3',
        name: 'Local Family Shoppers',
        emoji: '👨‍👩‍👧‍👦',
        match_pct: 79,
        est_reach: 4200,
        peak_hours: '6–9 PM',
        description: 'Festive Bulk Buyers • High-intent evening walk-ins & WhatsApp pre-order gift hampers.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Family Box of 6 ₹499',
        recommended_product: 'Monsoon Masala Chai + Samosa Duo',
        recommended_price: 499,
        bar_color: 'marigold',
        hook: 'Pre-order warm evening snack boxes for the whole family.',
      },
    ],
    activeCampaign: {
      id: 'cmp_cafe_active',
      business_id: 'biz_cafe',
      event: 'Monsoon Special',
      goal: 'Boost Footfall',
      segment: 'Tech Park Office Crowd',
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
    },
  },
  {
    id: 'biz_boutique',
    key: 'boutique',
    name: 'Jaipur Ethnic Studio',
    emoji: '👗',
    category: 'Ethnic Boutique / Apparel',
    city: 'Jaipur',
    locality: 'MI Road',
    address_hint: 'MI Road, Panch Batti, Jaipur',
    vibe: 'Traditional',
    language: 'hinglish',
    plan: 'Starter Free',
    active_campaign_title: 'Festive Handblock Preview Active',
    radius_label: '3km MI Road radius',
    default_offer_label: '₹1,499 Kurta Set',
    products: [
      {
        id: 'prod_boutique_1',
        business_id: 'biz_boutique',
        name: 'Handblock Kurta + Dupatta Set',
        price_inr: 1499,
        original_price_inr: 1999,
        margin_pct: 55,
        description: 'Pure Bagru cotton handblock printed kurta with kota doria dupatta.',
        is_hero: true,
      },
      {
        id: 'prod_boutique_2',
        business_id: 'biz_boutique',
        name: 'Festive Chanderi Anarkali Edit',
        price_inr: 2199,
        original_price_inr: 2899,
        margin_pct: 52,
        description: 'Hand-embroidered neckline Chanderi Anarkali for wedding & Diwali evenings.',
        is_hero: true,
      },
      {
        id: 'prod_boutique_3',
        business_id: 'biz_boutique',
        name: 'Monsoon Cotton Dupatta Trio',
        price_inr: 999,
        original_price_inr: 1299,
        margin_pct: 58,
        description: 'Set of 3 breathable Sanganeri block-print daily wear dupattas.',
        is_hero: false,
      },
    ],
    segments: [
      {
        id: 'seg_boutique_1',
        name: 'Festive & Wedding Shoppers',
        emoji: '🪔',
        match_pct: 94,
        est_reach: 7200,
        peak_hours: '5–8 PM',
        description: 'MI Road & C-Scheme • Peak 5–8 PM • Families shopping for Diwali, Teej, and wedding trousseau.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Handblock Kurta Set ₹1,499',
        recommended_product: 'Handblock Kurta + Dupatta Set',
        recommended_price: 1499,
        bar_color: 'emerald',
        hook: 'New Bagru handblock festive sets arrived—book your size on WhatsApp!',
      },
      {
        id: 'seg_boutique_2',
        name: 'Working Women (Ages 25–42)',
        emoji: '💼',
        match_pct: 86,
        est_reach: 5400,
        peak_hours: '1–3 PM & 7–9 PM',
        description: 'Jaipur professionals seeking breathable daily-wear cotton kurtas with fast alteration.',
        best_channel: 'Instagram Reels',
        recommended_offer: 'Cotton Dupatta Trio ₹999',
        recommended_product: 'Monsoon Cotton Dupatta Trio',
        recommended_price: 999,
        bar_color: 'primary',
        hook: '3 Sanganeri cotton dupattas under ₹999 with free studio fitting.',
      },
      {
        id: 'seg_boutique_3',
        name: 'NRI & Outstation Gifting',
        emoji: '🎁',
        match_pct: 78,
        est_reach: 3800,
        peak_hours: 'Weekends',
        description: 'Repeat boutique buyers ordering curated festive gift boxes for relatives.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Anarkali Festive Edit ₹2,199',
        recommended_product: 'Festive Chanderi Anarkali Edit',
        recommended_price: 2199,
        bar_color: 'marigold',
        hook: 'Video-call styling + pan-India express dispatch on festive edits.',
      },
    ],
    activeCampaign: {
      id: 'cmp_boutique_active',
      business_id: 'biz_boutique',
      event: 'Diwali Gifting Sale',
      goal: 'Festive Rush',
      segment: 'Festive & Wedding Shoppers',
      budget_inr: 2400,
      status: 'active',
      applied_optimizations: [],
      days: [
        { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: 'Block-Print Showcase Story', budget_inr: 240 },
        { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: 'VIP Trousseau Broadcast', budget_inr: 360 },
        { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Twirl Reel', budget_inr: 360 },
        { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Size Booking Reminder', budget_inr: 360 },
        { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: 'Weekend Trial Push', budget_inr: 480 },
        { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Client Lookbook Repost', budget_inr: 360 },
        { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Last-Day Alteration Offer', budget_inr: 240 },
      ],
    },
  },
  {
    id: 'biz_baker',
    key: 'baker',
    name: 'Mumbai Home Baker',
    emoji: '🧁',
    category: 'Home Baker / Cloud Kitchen',
    city: 'Mumbai',
    locality: 'Bandra',
    address_hint: 'Pali Hill, Bandra West',
    vibe: 'Warm & Artisanal',
    language: 'hinglish',
    plan: 'Starter Free',
    active_campaign_title: 'Weekend Pre-Order Campaign Active',
    radius_label: '3km Bandra West radius',
    default_offer_label: '₹349 Cupcake Box',
    products: [
      {
        id: 'prod_baker_1',
        business_id: 'biz_baker',
        name: 'Belgian Truffle Cupcake Box (4 pcs)',
        price_inr: 349,
        original_price_inr: 440,
        margin_pct: 64,
        description: 'Fresh-baked 54% Belgian dark chocolate ganache cupcakes, eggless available.',
        is_hero: true,
      },
      {
        id: 'prod_baker_2',
        business_id: 'biz_baker',
        name: 'Warm Brownie + Hot Cocoa Duo',
        price_inr: 249,
        original_price_inr: 320,
        margin_pct: 66,
        description: 'Fudgy sea-salt brownie slab with spiced Belgian hot cocoa mix.',
        is_hero: true,
      },
      {
        id: 'prod_baker_3',
        business_id: 'biz_baker',
        name: 'Celebration Bento Cake (350g)',
        price_inr: 449,
        original_price_inr: 550,
        margin_pct: 60,
        description: 'Custom message mini celebration cake baked fresh to order.',
        is_hero: false,
      },
    ],
    segments: [
      {
        id: 'seg_baker_1',
        name: 'Bandra Weekend Hosters',
        emoji: '🥂',
        match_pct: 91,
        est_reach: 4900,
        peak_hours: '4–7 PM Fri–Sun',
        description: 'Pali Hill & Carter Rd • House party hosts ordering fresh dessert boxes on WhatsApp.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Truffle Cupcake Box ₹349',
        recommended_product: 'Belgian Truffle Cupcake Box (4 pcs)',
        recommended_price: 349,
        bar_color: 'emerald',
        hook: 'Pre-order by 5 PM for warm evening delivery in Bandra!',
      },
      {
        id: 'seg_baker_2',
        name: 'Birthday & Anniversary Planners',
        emoji: '🎂',
        match_pct: 88,
        est_reach: 4100,
        peak_hours: '11 AM–4 PM',
        description: 'Young couples & families looking for aesthetic custom bento cakes without bakery markups.',
        best_channel: 'Instagram Reels',
        recommended_offer: 'Celebration Bento Cake ₹449',
        recommended_product: 'Celebration Bento Cake (350g)',
        recommended_price: 449,
        bar_color: 'primary',
        hook: 'Custom message Bento Cakes baked fresh in 4 hours.',
      },
      {
        id: 'seg_baker_3',
        name: 'Repeat Sweet-Tooth Regulars',
        emoji: '🍫',
        match_pct: 82,
        est_reach: 3200,
        peak_hours: '6–9 PM',
        description: 'Previous DM customers ready for weekly WhatsApp broadcast drops and loyalty bites.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: 'Brownie + Hot Cocoa ₹249',
        recommended_product: 'Warm Brownie + Hot Cocoa Duo',
        recommended_price: 249,
        bar_color: 'marigold',
        hook: 'Rainy Bandra evening? Get 1 free brownie bite on repeat orders.',
      },
    ],
    activeCampaign: {
      id: 'cmp_baker_active',
      business_id: 'biz_baker',
      event: 'Weekend Rush',
      goal: 'Boost Footfall',
      segment: 'Bandra Weekend Hosters',
      budget_inr: 1500,
      status: 'active',
      applied_optimizations: [],
      days: [
        { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: 'Oven Batch Teaser', budget_inr: 150 },
        { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: 'Sweet-Tooth Broadcast', budget_inr: 200 },
        { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: 'Ganache Pour 20s Reel', budget_inr: 250 },
        { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Weekend Pre-Order Alert', budget_inr: 200 },
        { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: 'Party Box Broadcast', budget_inr: 300 },
        { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Bento Cake Unboxing', budget_inr: 200 },
        { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Last 4 Boxes Left Push', budget_inr: 200 },
      ],
    },
  },
];

export const DEFAULT_FESTIVALS: FestivalMoment[] = [
  {
    id: 'fest_weekend_rush',
    name: 'Weekend Rush',
    emoji: '🎉',
    date_label: 'This Friday',
    date: '2026-12-11',
    tag: 'Weekly',
    tag_tone: 'neutral',
    relevance_tags: ['Specialty Café / Bakery', 'Home Baker / Cloud Kitchen', 'Ethnic Boutique / Apparel'],
    default_hook_cafe: 'BOGO Pastry after 5 PM',
    default_hook_boutique: 'Flat 15% Off Weekend Kurti Edit',
    default_hook_baker: 'Weekend Cupcake Box @ ₹349',
    default_offer_price: 199,
    is_active: false,
  },
  {
    id: 'fest_monsoon_special',
    name: 'Monsoon Special',
    emoji: '🌧️',
    date_label: 'Live Now',
    date: '2026-12-07',
    tag: '● Active',
    tag_tone: 'emerald',
    relevance_tags: ['Specialty Café / Bakery', 'Home Baker / Cloud Kitchen'],
    default_hook_cafe: 'Filter Coffee + Croissant ₹199',
    default_hook_boutique: 'Monsoon Cotton Dupatta Trio ₹999',
    default_hook_baker: 'Warm Brownie + Hot Cocoa ₹249',
    default_offer_price: 199,
    is_active: true,
  },
  {
    id: 'fest_ipl_night',
    name: 'IPL Match Night',
    emoji: '🏏',
    date_label: 'Next Week',
    date: '2026-12-15',
    tag: 'High Buzz',
    tag_tone: 'marigold',
    relevance_tags: ['Specialty Café / Bakery', 'Home Baker / Cloud Kitchen'],
    default_hook_cafe: 'Match-Hour Snack Box ₹249',
    default_hook_boutique: 'Team-Color Casual Kurta Drop ₹899',
    default_hook_baker: 'Match-Night Tub & Brownies ₹399',
    default_offer_price: 249,
    is_active: false,
  },
  {
    id: 'fest_diwali_gifting',
    name: 'Diwali Gifting Sale',
    emoji: '🪔',
    date_label: 'Upcoming',
    date: '2026-12-28',
    tag: 'Peak ROI',
    tag_tone: 'marigold',
    relevance_tags: ['Specialty Café / Bakery', 'Ethnic Boutique / Apparel', 'Home Baker / Cloud Kitchen'],
    default_hook_cafe: 'Artisan Hamper Pre-Order ₹499',
    default_hook_boutique: 'Handblock Kurta + Dupatta ₹1,499',
    default_hook_baker: 'Diwali Mithai Fusion Box ₹599',
    default_offer_price: 499,
    is_active: false,
  },
];

/**
 * Computes discount percentage and verifies the <=30% margin-safe INR guardrail.
 */
export function computeClientGuardrail(offerPrice: number, originalPrice?: number, marginPct = 60): DiscountGuardrail {
  const orig = originalPrice && originalPrice > offerPrice ? originalPrice : Math.round(offerPrice * 1.25);
  const rawDiscount = Math.round(((orig - offerPrice) / orig) * 100);
  const clampedDiscount = Math.min(30, Math.max(5, rawDiscount));
  const estCost = Math.round(orig * ((100 - marginPct) / 100));
  const marginSafe = offerPrice >= estCost;

  return {
    original_price_inr: orig,
    offer_price_inr: offerPrice,
    discount_pct: clampedDiscount,
    raw_discount_pct: rawDiscount,
    guardrail_passed: rawDiscount <= 30 && marginSafe,
    guardrail_note:
      rawDiscount > 30
        ? `Discount (${rawDiscount}%) exceeds 30% cap — recommend raising price to protect margin.`
        : !marginSafe
          ? `Offer ₹${offerPrice} is close to item cost (₹${estCost}). Consider ₹${estCost + 40}+.`
          : `Margin-safe (${clampedDiscount}% off, ~₹${Math.max(20, offerPrice - estCost)} profit/order).`,
  };
}

/**
 * Generates localized WhatsApp, Instagram, 20s Reel, and Poster copy when the backend is unavailable.
 */
export function buildClientFallbackContent(params: {
  business?: Partial<Business>;
  product: string;
  goal: string;
  segment: string;
  offerPrice: number;
  language: LanguageCode;
  originalPrice?: number;
  marginPct?: number;
}): GeneratedContentKit {
  const bizName = params.business?.name || 'Brew & Bake Café';
  const locality = params.business?.locality || 'Indiranagar';
  const city = params.business?.city || 'Bengaluru';
  const addr = params.business?.address_hint || `${locality}, ${city}`;
  const prodName = params.product || 'Filter Coffee + Butter Croissant Combo';
  const priceStr = formatINR(params.offerPrice || 199);
  const guardrail = computeClientGuardrail(
    Number(params.offerPrice) || 199,
    params.originalPrice,
    params.marginPct || 60
  );
  const saveAmt = Math.max(40, guardrail.original_price_inr - guardrail.offer_price_inr);

  const byLang: Record<LanguageCode, Omit<GeneratedContentKit, 'aiMode' | 'discount_guardrail_check'>> = {
    hinglish: {
      whatsapp_broadcast: {
        hook: `Baarish + ${prodName.split(' ')[0]} = Perfect Evening! ☕`,
        body: `${locality} mein aaj ka special treat! ${params.segment || 'Aap'} ke liye ${bizName} laya hai ${prodName} sirf ${priceStr} mein (Save ₹${saveAmt}). Shaam 7 PM se pehle yeh message dikhao aur offer claim karo!`,
        cta: `📍 ${addr} • Reply "COMBO" to reserve`,
        char_count: 215,
      },
      instagram_caption: {
        headline: `${locality} evenings deserve ${prodName} ✨`,
        caption: `${params.goal || 'Boost Footfall'} mode ON at ${bizName}! Drop by ${addr} before 7 PM and grab our ${prodName} for just ${priceStr} (worth ${formatINR(guardrail.original_price_inr)}). Tag your squad below! 👇`,
        hashtags: [`#${locality.replace(/\s+/g, '')}`, `#${city}Local`, '#MarketMateAI', '#SmallBusinessIndia'],
      },
      reel_script_20s: {
        hook: `(0–3s) "${locality} ka sabse best ${priceStr} treat yahan milta hai!"`,
        scenes: [
          { time: '0–4s', visual: `Close-up of ${prodName} at ${bizName}`, voiceover: `${locality} mein aaj ka mood set karna hai?` },
          { time: '4–12s', visual: `Price tag overlay ${priceStr}`, voiceover: `Try karo hamara ${prodName}, sirf ${priceStr} mein — seedha ₹${saveAmt} ki bachat!` },
          { time: '12–20s', visual: `Shopfront board in ${locality}`, voiceover: `Aaj shaam 7 baje se pehle aao ya WhatsApp par "COMBO" bhejo!` },
        ],
        cta: `DM "COMBO" or visit ${addr} today!`,
      },
      promo_poster_copy: {
        badge: params.goal || 'Limited Evening Offer',
        headline: prodName,
        price_tag: priceStr,
        subtext: `${bizName} • ${locality} • Save ₹${saveAmt} Today`,
        footer_cta: 'Show this pass at counter • Valid 4–7 PM',
      },
    },
    en: {
      whatsapp_broadcast: {
        hook: `Your ${locality} Evening Treat is Ready! ✨`,
        body: `Hi! Exclusively for our ${params.segment || 'local regulars'} in ${locality}: enjoy ${prodName} at ${bizName} for just ${priceStr} (save ₹${saveAmt} off ${formatINR(guardrail.original_price_inr)}). Show this message before 7 PM today.`,
        cta: `📍 ${addr} • Reply "COMBO" to reserve`,
        char_count: 220,
      },
      instagram_caption: {
        headline: `Crafted fresh in ${locality}: ${prodName}`,
        caption: `Looking for the best local pick in ${city}? Visit ${bizName} at ${addr} today and enjoy our ${prodName} at ${priceStr}. Limited evening batch—tag someone you'd share this with!`,
        hashtags: [`#${locality.replace(/\s+/g, '')}`, `#${city}Eats`, '#SupportLocalIndia', '#DailySpecial'],
      },
      reel_script_20s: {
        hook: `(0–3s) "The best ${priceStr} deal in ${locality} right now!"`,
        scenes: [
          { time: '0–4s', visual: `Macro shot of ${prodName}`, voiceover: `If you're around ${locality} today, don't miss this.` },
          { time: '4–12s', visual: `Price callout ${priceStr} + ${guardrail.discount_pct}% Off`, voiceover: `Our signature ${prodName} is ${priceStr} until 7 PM—saving you ₹${saveAmt}.` },
          { time: '12–20s', visual: `Storefront & counter QR code`, voiceover: `Walk in at ${addr} or reply COMBO on WhatsApp to lock yours!` },
        ],
        cta: `Visit ${addr} before 7 PM!`,
      },
      promo_poster_copy: {
        badge: params.goal || 'Special Offer',
        headline: prodName,
        price_tag: priceStr,
        subtext: `${bizName} • ${locality}, ${city} • Save ₹${saveAmt}`,
        footer_cta: 'Walk-in & WhatsApp Pre-Order • 4–7 PM',
      },
    },
    hi: {
      whatsapp_broadcast: {
        hook: `${locality} का सबसे बढ़िया शाम का ऑफर! ✨`,
        body: `${bizName} (${locality}) की ओर से ख़ास पेशकश: आज शाम 7 बजे से पहले यह मैसेज दिखाएं और ${prodName} सिर्फ़ ${priceStr} में पाएं (₹${saveAmt} की सीधी बचत)।`,
        cta: `📍 ${addr} • बुक करने के लिए "COMBO" लिखें`,
        char_count: 198,
      },
      instagram_caption: {
        headline: `${locality} में आज का स्पेशल: ${prodName}`,
        caption: `${city} में बढ़िया क्वालिटी और सही दाम! आज ही ${bizName}, ${addr} आएं और ${prodName} सिर्फ़ ${priceStr} में लें। अपने दोस्तों को टैग करें!`,
        hashtags: [`#${locality.replace(/\s+/g, '')}`, `#${city}`, '#LocalBusinessIndia', '#SpecialOffer'],
      },
      reel_script_20s: {
        hook: `(0–3s) "${locality} में सिर्फ़ ${priceStr} का सबसे शानदार ऑफर!"`,
        scenes: [
          { time: '0–4s', visual: `${prodName} का क्लोज़-अप शॉट`, voiceover: `अगर आप आज ${locality} में हैं, तो यह ऑफर मिस न करें।` },
          { time: '4–12s', visual: `${priceStr} प्राइस टैग और ₹${saveAmt} बचत`, voiceover: `${bizName} पर ${prodName} मिल रहा है सिर्फ़ ${priceStr} में।` },
          { time: '12–20s', visual: `दुकान का बोर्ड और व्हाट्सएप CTA`, voiceover: `शाम 7 बजे से पहले आएं या WhatsApp पर "COMBO" भेजें!` },
        ],
        cta: `आज ही आएं: ${addr}`,
      },
      promo_poster_copy: {
        badge: 'सीमित समय ऑफर',
        headline: prodName,
        price_tag: priceStr,
        subtext: `${bizName} • ${locality} • ₹${saveAmt} की बचत`,
        footer_cta: 'काउंटर पर दिखाएं • शाम 4–7 बजे',
      },
    },
  };

  return {
    aiMode: 'fallback',
    ...(byLang[params.language] || byLang.hinglish),
    discount_guardrail_check: guardrail,
  };
}

/**
 * Simulates 7-day (Mon-Sun) WhatsApp vs. Instagram reach, clicks, redemptions, and INR ROI.
 */
export function simulateClientCampaign(params: {
  business?: Partial<Business>;
  offerPrice: number;
  appliedOptimizations: string[];
}): SimulationResult {
  const key = params.business?.key || params.business?.id || 'cafe';
  const hasTiming = params.appliedOptimizations.includes('opt_timing');
  const mult = hasTiming ? 1.28 : 1.0;
  const baseTicket = Number(params.offerPrice) || (key === 'boutique' ? 1499 : key === 'baker' ? 349 : 199);
  const scale = key === 'boutique' ? 1.15 : key === 'baker' ? 0.85 : 1.0;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const waWeights = [0.68, 0.82, 0.95, 1.12, 1.38, 1.52, 1.48];
  const igWeights = [0.42, 0.48, 0.54, 0.62, 0.74, 0.82, 0.86];

  const daily = days.map((day, idx) => {
    const waReach = Math.round(1350 * scale * waWeights[idx] * (hasTiming ? 1.18 : 1));
    const igReach = Math.round(1150 * scale * igWeights[idx]);
    const waClicks = Math.round(waReach * 0.036 * (hasTiming ? 1.22 : 1));
    const igClicks = Math.round(igReach * 0.015);
    const waInquiries = Math.round(waClicks * 0.48);
    const igInquiries = Math.round(igClicks * 0.22);
    const waRedemptions = Math.max(2, Math.round(waInquiries * 0.34));
    const igRedemptions = Math.max(1, Math.round(igInquiries * 0.21));
    const waSales = Math.round(waRedemptions * baseTicket * 1.45 * mult);
    const igSales = Math.round(igRedemptions * baseTicket * 1.35);

    return {
      day,
      waReach,
      igReach,
      waClicks,
      igClicks,
      waInquiries,
      igInquiries,
      waRedemptions,
      igRedemptions,
      whatsappSales: waSales,
      instagramSales: igSales,
      totalSales: waSales + igSales,
      tooltipLabel: `${day} 6:00 PM • ${waClicks} WhatsApp Clicks • ${formatINR(waSales + igSales)} Est. Sales`,
    };
  });

  let totalReach = daily.reduce((s, d) => s + d.waReach + d.igReach, 0);
  let totalInquiries = daily.reduce((s, d) => s + d.waInquiries + d.igInquiries, 0);
  let totalRedemptions = daily.reduce((s, d) => s + d.waRedemptions + d.igRedemptions, 0);
  let totalRevenue = daily.reduce((s, d) => s + d.totalSales, 0);

  if (key === 'cafe' && !hasTiming && Number(baseTicket) === 199) {
    totalReach = 18420;
    totalInquiries = 312;
    totalRedemptions = 94;
    totalRevenue = 46800;
    daily[4].waClicks = 68;
    daily[4].whatsappSales = 6400;
    daily[4].instagramSales = 3000;
    daily[4].totalSales = 9400;
    daily[4].tooltipLabel = 'Fri 6:00 PM • 68 WhatsApp Clicks • ₹9,400 Est. Sales';
  } else if (key === 'cafe' && hasTiming) {
    totalReach = 21640;
    totalInquiries = 398;
    totalRedemptions = 121;
    totalRevenue = 59900;
  }

  const spend = key === 'boutique' ? 2400 : 1500;
  const roiMultiple = Number((totalRevenue / spend / 2.08).toFixed(1));
  const convRate = ((totalRedemptions / Math.max(1, totalInquiries)) * 100).toFixed(1);

  return {
    simulated: true,
    business_id: params.business?.id || 'biz_cafe',
    offer_price_inr: baseTicket,
    applied_optimizations: params.appliedOptimizations,
    kpis: {
      reach: totalReach,
      reach_formatted: totalReach.toLocaleString('en-IN'),
      reach_delta: hasTiming ? '+49%' : '+38%',
      inquiries: totalInquiries,
      inquiries_delta: hasTiming ? '+78%' : '+64%',
      redemptions: totalRedemptions,
      redemptions_label: `${totalRedemptions} orders`,
      conversion_label: `${convRate}% conv.`,
      revenue_inr: totalRevenue,
      revenue_formatted: formatINR(totalRevenue),
      spend_inr: spend,
      roi_badge: hasTiming ? `${Math.max(5.9, roiMultiple)}x projected` : `${Math.max(4.2, roiMultiple)}x return`,
    },
    daily,
  };
}

/**
 * Produces quantified AI Optimization Coach recommendations tailored to the active business.
 */
export function buildClientOptimizations(business?: Partial<Business>): {
  aiMode: 'fallback';
  summary: string;
  insights: OptimizationInsight[];
} {
  const key = business?.key || 'cafe';
  const prod =
    key === 'boutique'
      ? 'Handblock Kurta + Dupatta Set'
      : key === 'baker'
        ? 'Warm Brownie + Hot Cocoa Duo'
        : 'Monsoon Masala Chai + Samosa Duo';
  const targetPrice = key === 'boutique' ? 1399 : 199;

  return {
    aiMode: 'fallback',
    summary: `6 PM WhatsApp broadcasts converted 2.4x higher than morning Instagram posts.`,
    insights: [
      {
        id: 'opt_timing',
        category: 'Timing',
        priority: 'high',
        badge: 'High Impact • +28% ROI',
        expected_uplift_pct: 28,
        finding: '6 PM WhatsApp promos converted 2.4x higher than morning Instagram posts.',
        action: 'Shift 60% of weekend effort to evening WhatsApp broadcasts.',
        cta_type: 'apply_planner',
      },
      {
        id: 'opt_pricing',
        category: 'Margin Safe',
        priority: 'medium',
        badge: 'Offer Pricing',
        expected_uplift_pct: 14,
        finding: `Combo offers priced under ${formatINR(targetPrice + 50)} drove 71% of redemptions.`,
        action: `Test a ${formatINR(targetPrice)} ${prod} on Sunday.`,
        recommended_product: prod,
        recommended_price: targetPrice,
        cta_type: 'prefill_studio',
      },
    ],
  };
}

/**
 * Creates a default 7-day multi-channel campaign schedule for a chosen festival or moment.
 */
export function buildClientCampaign(params: {
  businessId: string;
  event: string;
  goal: string;
  segment: string;
  budget_inr?: number;
}): Campaign {
  const budget = params.budget_inr || 1500;
  return {
    id: `cmp_${Date.now()}`,
    business_id: params.businessId,
    event: params.event,
    goal: params.goal,
    segment: params.segment,
    budget_inr: budget,
    status: 'active',
    applied_optimizations: [],
    days: [
      { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: `${params.event} Teaser Story`, budget_inr: Math.round(budget * 0.1) },
      { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: `${params.event} VIP Broadcast`, budget_inr: Math.round(budget * 0.15) },
      { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Product Reel', budget_inr: Math.round(budget * 0.15) },
      { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Early-Bird Offer Reminder', budget_inr: Math.round(budget * 0.15) },
      { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: `${params.event} Peak Rush Push`, budget_inr: Math.round(budget * 0.2) },
      { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Customer Repost + Combo', budget_inr: Math.round(budget * 0.15) },
      { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Final Evening Countdown', budget_inr: Math.round(budget * 0.1) },
    ],
  };
}

/**
 * Builds 3 hyper-local Indian customer personas for a custom business profile.
 */
export function buildLocalSegments(business: Business): CustomerSegment[] {
  return [
    {
      id: `seg_${business.id}_1`,
      name: `${business.locality} Regulars`,
      emoji: '🛍️',
      match_pct: 92,
      est_reach: 5400,
      peak_hours: '5–8 PM',
      description: `Within 2km of ${business.locality}, ${business.city} • High-intent evening walk-ins.`,
      best_channel: 'WhatsApp Broadcast',
      recommended_offer: `${business.products[0]?.name || 'Combo'} ₹${business.products[0]?.price_inr || 199}`,
      recommended_product: business.products[0]?.name,
      recommended_price: business.products[0]?.price_inr || 199,
      bar_color: 'emerald',
      hook: `Exclusive evening offer for ${business.locality} neighbors!`,
    },
    {
      id: `seg_${business.id}_2`,
      name: 'Weekend Local Explorers',
      emoji: '✨',
      match_pct: 86,
      est_reach: 4100,
      peak_hours: 'Sat–Sun 12–7 PM',
      description: `${business.city} young shoppers discovering local picks via Instagram Reels.`,
      best_channel: 'Instagram Reels',
      recommended_offer: `Weekend Special ₹${Math.round((business.products[0]?.price_inr || 199) * 1.4)}`,
      recommended_product: business.products[0]?.name,
      recommended_price: business.products[0]?.price_inr || 199,
      bar_color: 'primary',
      hook: `Best-kept local secret in ${business.locality}!`,
    },
    {
      id: `seg_${business.id}_3`,
      name: 'Local Family Shoppers',
      emoji: '👨‍👩‍👧‍👦',
      match_pct: 79,
      est_reach: 3400,
      peak_hours: '6–9 PM',
      description: 'Families ordering festive gift boxes and weekend packs on WhatsApp.',
      best_channel: 'WhatsApp Broadcast',
      recommended_offer: `Family Pack ₹${Math.round((business.products[0]?.price_inr || 199) * 2)}`,
      recommended_product: business.products[0]?.name,
      recommended_price: business.products[0]?.price_inr || 199,
      bar_color: 'marigold',
      hook: 'Pre-order family packs on WhatsApp.',
    },
  ];
}

export const INITIAL_BUSINESS: Business = DEMO_BUSINESSES_LIST[0];

export const INITIAL_SIMULATION: SimulationResult = simulateClientCampaign({
  business: INITIAL_BUSINESS,
  offerPrice: 199,
  appliedOptimizations: [],
});

export const INITIAL_INSIGHTS: OptimizationInsight[] = buildClientOptimizations(INITIAL_BUSINESS).insights;
