import { LanguageCode } from '../types';

export interface HeroBusinessPreview {
  loc: string;
  title: string;
  roi: string;
  whatsapp: Record<LanguageCode, string>;
  reel: Record<LanguageCode, string>;
  offer: Record<LanguageCode, string>;
}

export const HERO_PREVIEW_DATA: Record<'cafe' | 'boutique' | 'baker', HeroBusinessPreview> = {
  cafe: {
    loc: 'Indiranagar',
    title: 'Monsoon Filter Coffee + Butter Croissant Combo @ ₹199',
    roi: '+₹14,850 (+2.4x)',
    whatsapp: {
      hinglish:
        '"Baarish + Filter Coffee = Perfect Evening! Indiranagar mein aaj shaam 7 PM se pehle yeh message dikhao aur pao Filter Coffee + Butter Croissant sirf ₹199 mein (Save ₹60)."',
      en: '"Rainy evening calls for warm Filter Coffee! Walk into Brew & Bake Indiranagar before 7 PM today for our Filter Coffee + Butter Croissant Combo at ₹199 (Save ₹60)."',
      hi: '"बारिश और फ़िल्टर कॉफ़ी = परफेक्ट शाम! आज शाम 7 बजे से पहले यह मैसेज दिखाएं और ₹199 में कॉफ़ी + क्रोइसैन कॉम्बो पाएं।"',
    },
    reel: {
      hinglish:
        'Hook (0–3s): "Indiranagar ki baarish aur ₹199 ka best coffee combo!" Scene: Rain on café window -> fresh pour -> crispy croissant.',
      en: 'Hook (0–3s): "Your ₹199 rainy-day escape in Indiranagar!" Scene: Steam rising from filter coffee -> flaky butter croissant.',
      hi: 'हुक (0–3s): "इंदिरानगर की बारिश और ₹199 का बेस्ट कॉफ़ी कॉम्बो!"',
    },
    offer: {
      hinglish: 'Monsoon Combo: Filter Coffee + Butter Croissant at ₹199 (Original ₹259 • 23% Off).',
      en: 'Monsoon Combo: Filter Coffee + Butter Croissant at ₹199 (Original ₹259 • 23% Off).',
      hi: 'मानसून कॉम्बो: फ़िल्टर कॉफ़ी + बटर क्रोइसैन सिर्फ़ ₹199 में।',
    },
  },
  boutique: {
    loc: 'MI Road, Jaipur',
    title: 'Festive Block-Print Kurta + Dupatta Set @ ₹1,499',
    roi: '+₹28,400 (+3.1x)',
    whatsapp: {
      hinglish:
        '"Festive season ready? MI Road studio mein naya Handblock Kurta Set sirf ₹1,499 mein! Aaj hi WhatsApp par size book karo."',
      en: '"Festive wardrobe refresh! Visit Jaipur Ethnic Studio on MI Road for our new Handblock Kurta + Dupatta Set at ₹1,499."',
      hi: '"त्योहार की तैयारी! एमआई रोड स्टूडियो में नया हैंडब्लॉक कुर्ता सेट सिर्फ़ ₹1,499 में।"',
    },
    reel: {
      hinglish: 'Hook (0–3s): "Jaipur ki sabse sundar festive kurti sirf ₹1,499 mein!" Scene: Twirl transition in mirror.',
      en: 'Hook (0–3s): "Handcrafted Jaipur block prints under ₹1,500!" Scene: Fabric close-up -> full outfit.',
      hi: 'हुक (0–3s): "जयपुर की सबसे सुंदर फेस्टिव कुर्ती सिर्फ़ ₹1,499 में!"',
    },
    offer: {
      hinglish: 'Diwali Preview Offer: Buy 2 Kurta Sets, get Flat ₹300 Off + Free Alteration.',
      en: 'Diwali Preview Offer: Buy 2 Kurta Sets, get Flat ₹300 Off + Free Alteration.',
      hi: 'दिवाली प्रीव्यू ऑफर: 2 कुर्ता सेट पर ₹300 की सीधी छूट।',
    },
  },
  baker: {
    loc: 'Bandra, Mumbai',
    title: 'Weekend Belgian Truffle Cupcake Box (4 pcs) @ ₹349',
    roi: '+₹11,200 (+2.1x)',
    whatsapp: {
      hinglish:
        '"Weekend sweet cravings? Bandra mein fresh-baked Belgian Truffle Cupcakes (Box of 4) sirf ₹349! Pre-order by 5 PM for free delivery."',
      en: '"Weekend sweet cravings sorted! Fresh-baked Belgian Truffle Cupcakes (Box of 4) at ₹349 in Bandra. Reply YES to pre-order."',
      hi: '"वीकेंड स्वीट क्रेविंग्स! बांद्रा में फ्रेश बेल्जियन ट्रफल कपकेक बॉक्स सिर्फ़ ₹349 में।"',
    },
    reel: {
      hinglish: 'Hook (0–3s): "Bandra ka freshest truffle cupcake box sirf ₹349 mein!" Scene: Chocolate ganache pour.',
      en: 'Hook (0–3s): "Fresh out of my Bandra oven—4 Belgian Truffle Cupcakes for ₹349!"',
      hi: 'हुक (0–3s): "बांद्रा का फ्रेश ट्रफल कपकेक बॉक्स सिर्फ़ ₹349 में!"',
    },
    offer: {
      hinglish: 'Repeat Buyer Perk: Order any ₹349 Cupcake Box and get 1 Brownie Bite free.',
      en: 'Repeat Buyer Perk: Order any ₹349 Cupcake Box and get 1 Brownie Bite free.',
      hi: 'रिपीट बायर ऑफर: ₹349 के कपकेक बॉक्स के साथ 1 ब्राउनी बाइट मुफ़्त।',
    },
  },
};

/**
 * Formats a numeric INR value using Indian digit grouping (e.g. ₹46,800).
 */
export function formatINR(amount: number): string {
  return '₹' + Math.round(amount || 0).toLocaleString('en-IN');
}
