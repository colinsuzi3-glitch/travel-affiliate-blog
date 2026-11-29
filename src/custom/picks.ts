// Product picks for each guide. They stay hidden while AFFILIATE_ACTIVE is
// false in siteFlags.ts, and the build fails if you go live with gaps.
//
// Rules this file is built around (check Associate Central before go-live):
// - No prices and no star ratings or review counts. Amazon only allows these
//   from its own product data, so we describe each pick in our own words.
// - Every pick needs a real ASIN from Associate Central and a tagged link.
// - Say plainly whether we have tried the item.
import { AFFILIATE_ACTIVE } from "./siteFlags";

export type PickTier = "small" | "upgrade" | "saving";

export type Pick = {
  tier: PickTier;
  item: string; // the item type from the guide, e.g. "An eye mask"
  name: string;
  why: string; // our own words
  watchFor?: string; // an honest caution, shown with the pick
  story?: string; // Colin's own words
  storyLabel?: string; // defaults to "My take"
  asin?: string; // fill in when approved
  imageUrl?: string; // load from Amazon's own feed at go-live; never a saved copy
};

// Your Amazon Associates store ID for amazon.ca, e.g. "travelwell-20".
export const AMAZON_TAG = "REPLACE-WITH-YOUR-STORE-ID";

const CHECKED = " Researched Nov 24, 2026; not yet tried by us.";

function pick(
  tier: PickTier,
  item: string,
  name: string,
  why: string,
  watchFor?: string
): Pick {
  return { tier, item, name, why: why + CHECKED, watchFor };
}

export const picks: Record<string, Pick[]> = {
  "in-the-air": [
    // Colin has used it (told us Nov 29, 2026), so no "not yet tried" suffix.
    {
      tier: "upgrade",
      item: "A travel pillow with head support",
      name: "SARISUN travel pillow",
      why: "I've used this one, and for me it was a game changer.",
      watchFor:
        "The listing for this version shows a built-in eye mask and a strap that attaches to a seat headrest. SARISUN sells other versions, so check which one you're getting.",
      story:
        "You can avoid the dreaded head bob with this mask/pillow setup. I slept well and did not have a stiff neck, which happens so often trying to keep your head balanced in the headrest.",
    },
    {
      ...pick(
        "small",
        "An eye mask",
        "LitBear 3D contoured eye mask",
        "The contoured cups sit off your eyelids, so you can open your eyes under it."
      ),
      story:
        "There are moments you unconsciously blink or open your eyes while wearing a sleep mask. Having one that is contoured makes room for you to open your eyes without rubbing the back side of the mask.",
    },
    pick(
      "small",
      "Earplugs",
      "Alpine FlyFit earplugs",
      "Made to ease the pressure feeling on take-off and landing, and reusable many times."
    ),
    {
      ...pick(
        "small",
        "Hand wipes",
        "Sani-Hands individually wrapped hand wipes",
        "Single-use packets that slip into a pocket and skip the liquids rule.",
        "Check the label for alcohol content and your skin type."
      ),
      story:
        "Nowadays, a little house cleaning when you take your seat is a smart habit.",
    },
    {
      ...pick(
        "small",
        "Compression socks",
        "360 Relief compression socks, 15 to 20 mmHg",
        "A moderate level that suits most people on a long flight.",
        "Check with a doctor first if you have circulation or vein problems."
      ),
      story:
        "Compression socks can help reduce foot and leg swelling on a long flight.",
    },
    {
      ...pick(
        "small",
        "A light travel blanket",
        "EverSnug travel blanket",
        "A packable blanket for cold cabins that doubles as a wrap on arrival."
      ),
      story:
        "My partner swears by this little luxury. Everyone feels more comfy under their own blanket. This one has its own case and fits neatly around your carry-on handles while you're walking through the airport.",
    },
    {
      ...pick(
        "small",
        "Noise-cancelling headphones",
        "Soundcore Q20i headphones",
        "A budget over-ear pair that independent testers treat as the sensible value pick."
      ),
      why: "", // tester claim removed: not confirmed
      story: "Just good value.",
    },
    {
      ...pick(
        "upgrade",
        "A supportive neck pillow",
        "Cabeau Evolution S3 neck pillow",
        "Named best travel pillow in several independent tests for a snug, supportive fit."
      ),
      why: "", // tester claim removed: not confirmed
      story:
        "I have this pillow and it has been a long-time favorite of mine. I will say, the new-style wrapping neck pillows are also really good, especially when you are in the window seat and can rest your head against the wall of the plane.",
    },
  ],
  "power-and-plugs": [
    {
      ...pick(
        "small",
        "Plug adapters for your destinations",
        "VYLEE universal travel adapter, 5 in 1",
        "One adapter with the plug shapes for most countries, plus USB ports.",
        "It changes the plug shape only, not the voltage."
      ),
      story:
        "These types of adapters are a travel staple. They are simple devices.",
    },
    {
      ...pick(
        "small",
        "Spare charging cables",
        "Anker USB-C to USB-C cable, 100 W",
        "A USB-C cable that handles phone and laptop charging."
      ),
      story:
        "My Anker cables have held up the longest of all my cables. Check the ports on your devices and plane seat, and pack adapters to match. Don't count on the seat screen supporting Bluetooth headphones.",
    },
    {
      ...pick(
        "small",
        "A small cable pouch",
        "Arae double-layer electronics organizer",
        "Keeps cables, adapters and chargers in one place in your bag."
      ),
      story:
        "I have the original version of this organizer and it is a must-have. I don't know how many times someone beside me needed a cord that I had on hand and I knew where to find it.",
    },
    pick(
      "small",
      "A multi-port charger",
      "Anker Nano 70 W 3-port USB-C charger",
      "One small block that charges a phone, tablet and laptop together.",
      "Pair it with a plug adapter. It does not change the plug shape."
    ),
    {
      ...pick(
        "small",
        "A power bank that stays under the carry-on limit",
        "INIU 10,000 mAh 45 W power bank",
        "At 10,000 mAh it is well under the 100 Wh carry-on limit and fast-charges a phone.",
        "Power banks go in carry-on only. Your airline may be stricter than CATSA."
      ),
    },
    {
      ...pick(
        "small",
        "A quality dual-voltage hair dryer",
        "Conair 1600 W folding-handle travel dryer",
        "A compact folding dryer.",
        "Check the voltage on your exact model's label, and check that the dryer matches the local voltage."
      ),
      story:
        "My partner prefers the folding handle model but also stated that if we are going somewhere that uses 220 to 240 V, then it is easier just to buy a 220 V hair dryer instead of remembering to bring a voltage converter as well, which hasn't always worked anyway.",
    },
    {
      ...pick(
        "small",
        "A dual-voltage styling tool",
        "Lovani mini travel flat iron, dual voltage",
        "A mini flat iron listed as dual voltage. Before using only a plug adapter, check that your exact model's label says 100-240 V."
      ),
      story: "Just a suggestion here.",
    },
  ],
  "skin-and-sun": [
    {
      ...pick(
        "small",
        "Travel-size moisturizer and sunscreen",
        "CeraVe Ultra-Light moisturizer SPF 30, travel size",
        "A light moisturizer with sun protection. Check that the container is 100 ml or less."
      ),
      story:
        "I have used different variations of this product. A great facial reset after hours in closed, air-conditioned rooms and airplanes.",
    },
    {
      ...pick(
        "small",
        "Lip balm with sun protection",
        "NIVEA Sun lip balm SPF 30",
        "A small lip balm with SPF 30."
      ),
      story:
        "Who doesn't have dry lips after being in the sun or battered by A/C?",
    },
    {
      ...pick(
        "small",
        "Cleansing wipes",
        "Neutrogena All-in-One makeup removing wipes",
        "Makeup removing wipes for a long flight or a late arrival.",
        "Check the label if fragrance matters to you."
      ),
      story: "These have been gentle on my skin and easy to have on hand.",
    },
    {
      ...pick(
        "small",
        "A skin-care set in travel sizes",
        "e.l.f. Holy Hydration Jet Set hydration kit",
        "A mini hydration set made for carry-on bags."
      ),
      story:
        "Super convenient, and all the products are neatly arranged in their own packet for travel and fit inside the 1 L clear plastic tote that makes getting through airport security simple.",
    },
    {
      ...pick(
        "small",
        "A refillable set of 100 ml bottles",
        "18-pack silicone travel bottles",
        "Silicone bottles for your own favorites. Check each bottle's size and test for leaks before you pack."
      ),
      story:
        "If you have go-to products that you want to bring along, these bottles can help you stay organized. Take only the ones that fit in your 1 L bag, with each container 100 ml or less.",
    },
  ],
  "hair-care": [
    {
      ...pick(
        "small",
        "Travel-size leave-in conditioner",
        "OUAI travel-size leave-in conditioner spray",
        "A leave-in conditioner spray. Check that the container is 100 ml or less."
      ),
      story:
        "This conditioner has worked well on my partner's long, curly hair. It is difficult to find products that don't dry out those curls, but this one has served well.",
      storyLabel: "My partner's experience",
    },
    {
      ...pick(
        "small",
        "A detangling brush",
        "Wet Brush Original detangler",
        "A detangling brush."
      ),
      story: "My partner finds it gentle when just getting out of bed.",
      storyLabel: "My partner's experience",
    },
    {
      ...pick(
        "small",
        "A satin scrunchie or cap",
        "Kitsch satin scrunchies",
        "Satin scrunchies to pack for your trip."
      ),
      story:
        "My partner finds these easy to carry and easy to use without damaging curly, really fine hair.",
      storyLabel: "My partner's experience",
    },
    {
      ...pick(
        "small",
        "A satin scrunchie or cap",
        "YANIBEST double-layer satin sleep bonnet",
        "A satin sleep bonnet to pack for overnight hair care."
      ),
      story:
        "Again, my partner finds it gentle on curls and easy to travel with.",
      storyLabel: "My partner's experience",
    },
    {
      ...pick(
        "small",
        "Shampoo and conditioner bars",
        "Kitsch rice water shampoo bar and coconut oil conditioner bar",
        "Solid shampoo and conditioner bars for your carry-on."
      ),
      story:
        "If you need a shampoo and conditioner in your carry-on, these bars can be packed and do not count towards your 1 L liquids requirement.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A heat protectant",
        "L'Oréal Paris Dream Lengths Heat Slayer",
        "A heat protectant for your travel hair routine.",
        "Pump sprays and aerosols both count as liquids. In your carry-on, pack containers of 100 ml or less in your 1 L bag."
      ),
      story:
        "If you're using a hair dryer or straightener on your trip, consider packing a heat protectant.",
      storyLabel: "Packing tip",
    },
  ],
  "clothes-that-pack-small": [
    {
      ...pick(
        "upgrade",
        "A packable light jacket",
        "Baleaf packable women's jacket",
        "A light women's jacket to pack as an extra layer.",
        "Check the size chart. Fit varies a lot between brands."
      ),
      story:
        "It's a good idea to pack a light jacket that folds up small. It can get chilly in airplanes or when you have a late-night layover somewhere.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A two-piece jogger set",
        "PINSPARK women's two-piece half-zip jogger set",
        "A two-piece set with a long-sleeve half-zip top and joggers.",
        "Check the size chart and fabric label before you buy."
      ),
      story: "I love traveling in a comfy jogger set for the long trips.",
      storyLabel: "My partner's take",
    },
    {
      ...pick(
        "small",
        "A two-piece lounge set",
        "PRETTYGARDEN women's two-piece lounge set",
        "A two-piece lounge set with a crewneck pullover top.",
        "Check the size chart and fabric label before you buy."
      ),
      story:
        "Don't forget the lounge clothes. You'll thank me for the reminder when you're wearing them.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A pullover hoodie",
        "Velinsak men's plaid pullover hoodie",
        "A men's long-sleeve plaid pullover hoodie with a drawstring hood and a pocket.",
        "Check the size chart and fabric label before you buy."
      ),
      story:
        "I'm constantly giving my man things to hold for me, items to carry. He also uses the hoodie to keep warm hanging out in the airport at night or if he feels cold on the plane.",
      storyLabel: "My partner's take",
    },
  ],
  "bags-and-packing": [
    {
      ...pick(
        "small",
        "Packing cubes",
        "BAGAIL packing cubes set",
        "A packing cube set for organizing a carry-on."
      ),
      story:
        "Yes, they keep your carry-on organized. When you're in the waiting area and remember something you want for the flight, unpacking is much quicker and stays organized.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A clear liquids bag",
        "BAGSMART clear toiletry bags, 2-pack",
        "A 2-pack of clear toiletry bags. Check that yours is 1 L or less."
      ),
      story:
        "Many airports require carry-on liquids in a clear bag. In Canada, it must be 1 L or less.",
      storyLabel: "Packing tip",
    },
    pick(
      "small",
      "A toiletry bag",
      "BAGSMART hanging toiletry bag",
      "A hanging toiletry bag for your travel bathroom kit."
    ),
    {
      ...pick(
        "small",
        "A carry-on backpack",
        "MATEIN 40 L expandable carry-on backpack",
        "An expandable backpack listed at 40 L. Check its size when expanded too.",
        "Check your airline's size limits before you buy. They differ."
      ),
      story:
        "The backpack is useful on day trips, visiting nature parks or places that will keep you out of the hotel room all day.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A weekender bag",
        "BJLFS weekender bag",
        "A weekender bag for short trips."
      ),
      story:
        "A weekend bag that fits your airline's carry-on limits can help you avoid checked bag fees. Check your fare, because some charge for carry-ons too.",
      storyLabel: "Packing tip",
    },
    {
      tier: "upgrade",
      item: "A laptop backpack",
      name: "SWISSGEAR 1900 ScanSmart laptop backpack, 19-inch, black",
      why: "A black laptop backpack with a tablet pocket, listed as fitting a 17-inch laptop.",
      watchFor:
        "Check your laptop's size and your airline's bag limits. Security staff may still ask you to take your laptop out.",
      story:
        "For the guys, I use this personally. I don't know how many times I carried my bag on my back and pulled her carry-on behind me.",
    },
  ],
  "worth-saving-for": [
    {
      tier: "saving",
      item: "An exceptional carry-on suitcase",
      name: "Travelpro Platinum Elite carry-on spinner",
      why: "A carry-on spinner suitcase. Check the current warranty terms before you buy.",
      watchFor:
        "Check the exact size against your airline's limits and the current price.",
      story:
        "Okay, on my last trip to Brazil, I spoiled myself with this one. The quality was exceptional, and I was tired of getting my hardshell carry-on repaired.",
    },
    {
      tier: "saving",
      item: "Wired in-ear monitors",
      name: "Letshuoer S12 Ultra wired in-ear monitors",
      why: "Wired earphones listed with a 14.8 mm planar driver and a detachable 2-pin cable.",
      watchFor:
        "These are wired. Check which connectors and adapter your version includes. When you wear them, stay alert to traffic and announcements.",
      story:
        "For the audiophile who wants to cut down outside noise, I find these hard to beat. I love my music, and these let me hear it in a completely different way and tune out much of the sound around me. The sound quality is unbelievable.",
    },
  ],
};

export function getPicks(slug: string): Pick[] {
  const list = picks[slug] ?? [];
  if (!AFFILIATE_ACTIVE) return [];
  if (AMAZON_TAG.startsWith("REPLACE")) {
    throw new Error(
      "picks.ts: set AMAZON_TAG before turning affiliate mode on."
    );
  }
  const missing = list.filter(p => !p.asin);
  if (missing.length > 0) {
    throw new Error(
      `picks.ts: add an ASIN for ${missing.map(p => p.name).join(", ")} (guide ${slug}), or remove the pick.`
    );
  }
  return list;
}

export function amazonUrl(asin?: string): string {
  if (!asin) return "#";
  return `https://www.amazon.ca/dp/${asin}?tag=${AMAZON_TAG}`;
}
