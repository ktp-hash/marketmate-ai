export const DEMO_BUSINESSES = [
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
  },
];

export function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

export function computeDiscountGuardrail(offerPrice, originalPrice, marginPct = 60) {
  const orig = originalPrice && originalPrice > offerPrice ? originalPrice : Math.round(offerPrice * 1.25);
  const rawDiscount = Math.round(((orig - offerPrice) / orig) * 100);
  const clampedDiscount = Math.min(30, Math.max(5, rawDiscount));
  const costRatio = (100 - marginPct) / 100;
  const estCost = Math.round(orig * costRatio);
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

export function buildFallbackContent({ business, product, goal, segment, offerPrice, language, originalPrice, marginPct }) {
  const bizName = business?.name || 'Brew & Bake Café';
  const locality = business?.locality || 'Indiranagar';
  const city = business?.city || 'Bengaluru';
  const addr = business?.address_hint || `${locality}, ${city}`;
  const prodName = product || 'Filter Coffee + Butter Croissant Combo';
  const priceStr = formatINR(offerPrice || 199);
  const guardrail = computeDiscountGuardrail(Number(offerPrice) || 199, originalPrice, marginPct);
  const saveAmt = Math.max(40, guardrail.original_price_inr - guardrail.offer_price_inr);

  const templates = {
    hinglish: {
      whatsapp_broadcast: {
        hook: `Baarish + ${prodName.split(' ')[0]} = Perfect Evening! ☕`,
        body: `${locality} mein aaj ka special treat! ${segment || 'Aap'} ke liye ${bizName} laya hai ${prodName} sirf ${priceStr} mein (Save ₹${saveAmt}). Shaam 7 PM se pehle yeh message dikhao aur offer claim karo!`,
        cta: `📍 ${addr} • Reply "COMBO" to reserve`,
        char_count: 215,
      },
      instagram_caption: {
        headline: `${locality} evenings deserve ${prodName} ✨`,
        caption: `${goal || 'Boost Footfall'} mode ON at ${bizName}! Drop by ${addr} before 7 PM and grab our ${prodName} for just ${priceStr} (worth ${formatINR(guardrail.original_price_inr)}). Tag your squad below! 👇`,
        hashtags: [`#${locality.replace(/\s+/g, '')}`, `#${city}Local`, '#MarketMateAI', '#SmallBusinessIndia', '#FestiveOffer'],
      },
      reel_script_20s: {
        hook: `(0–3s) "${locality} ka sabse best ${priceStr} treat yahan milta hai!"`,
        scenes: [
          { time: '0–4s', visual: `Close-up of ${prodName} in warm lighting at ${bizName}`, voiceover: `${locality} mein aaj ka mood set karna hai?` },
          { time: '4–12s', visual: `Quick unboxing / pour shot + price tag overlay ${priceStr}`, voiceover: `Try karo hamara ${prodName}, sirf ${priceStr} mein — seedha ₹${saveAmt} ki bachat!` },
          { time: '12–20s', visual: `Happy customer smiling + shopfront board in ${locality}`, voiceover: `Aaj shaam 7 baje se pehle aao ya WhatsApp par "COMBO" bhejo!` },
        ],
        cta: `DM "COMBO" or visit ${addr} today!`,
      },
      promo_poster_copy: {
        badge: `${goal || 'Limited Evening Offer'}`,
        headline: prodName,
        price_tag: priceStr,
        subtext: `${bizName} • ${locality} • Save ₹${saveAmt} Today`,
        footer_cta: 'Show this pass at counter • Valid 4–7 PM',
      },
    },
    en: {
      whatsapp_broadcast: {
        hook: `Your ${locality} Evening Treat is Ready! ✨`,
        body: `Hi! Exclusively for our ${segment || 'local regulars'} in ${locality}: enjoy ${prodName} at ${bizName} for just ${priceStr} (save ₹${saveAmt} off ${formatINR(guardrail.original_price_inr)}). Show this message before 7 PM today.`,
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
          { time: '0–4s', visual: `Macro shot of ${prodName} being prepared`, voiceover: `If you're around ${locality} today, don't miss this.` },
          { time: '4–12s', visual: `Price callout ${priceStr} + ${guardrail.discount_pct}% Off badge`, voiceover: `Our signature ${prodName} is ${priceStr} until 7 PM—saving you ₹${saveAmt}.` },
          { time: '12–20s', visual: `Storefront & counter QR code`, voiceover: `Walk in at ${addr} or reply COMBO on WhatsApp to lock yours!` },
        ],
        cta: `Visit ${addr} before 7 PM!`,
      },
      promo_poster_copy: {
        badge: `${goal || 'Special Offer'}`,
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
          { time: '4–12s', visual: `${priceStr} प्राइस टैग और ₹${saveAmt} बचत का ग्राफ़िक`, voiceover: `${bizName} पर ${prodName} मिल रहा है सिर्फ़ ${priceStr} में।` },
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

  const chosen = templates[language] || templates.hinglish;
  return {
    ...chosen,
    discount_guardrail_check: guardrail,
  };
}
