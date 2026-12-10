// Product picks for each guide. Cards show with no buying links while
// AFFILIATE_ACTIVE is false in siteFlags.ts. Turning it on adds the links and
// disclosure. Only picks with an ASIN get a link.
//
// Rules this file is built around (check Associate Central before go-live):
// - No prices and no star ratings or review counts. Amazon only allows these
//   from its own product data, so we describe each pick in our own words.
// - A pick gets a link only when it has a real ASIN.
// - Only a personal note may say we have used something.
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
  bestFor?: string;
  skipIf?: string; // finishes the sentence "Skip if ..."
  asin?: string; // fill in when approved
  imageUrl?: string; // load from Amazon's own feed at go-live; never a saved copy
};

// Your Amazon Associates store ID for amazon.ca, e.g. "travelwell-20".
export const AMAZON_TAG = "voando07-20";

function pick(
  tier: PickTier,
  item: string,
  name: string,
  why: string,
  watchFor?: string
): Pick {
  return { tier, item, name, why, watchFor };
}

export const picks: Record<string, Pick[]> = {
  "in-the-air": [
    {
      tier: "upgrade",
      item: "A travel pillow with head support",
      name: "SARISUN travel pillow",
      why: "I've used this one, and for me it was a game changer.",
      watchFor:
        "The listing for this version shows a built-in eye mask and a strap that attaches to a seat headrest. Versions can differ, so check which one you're getting.",
      story:
        "For me, this mask and pillow setup stopped the dreaded head bob. I slept well and did not have the stiff neck that so often comes from trying to keep your head balanced in the headrest.",
      asin: "B0CFV5LZ3R",
    },
    {
      ...pick(
        "small",
        "An eye mask",
        "LitBear 3D contoured eye mask",
        "A 3D contoured eye mask."
      ),
      story:
        "There are moments you unconsciously blink or open your eyes while wearing a sleep mask. Having one that is contoured makes room for you to open your eyes without rubbing the back side of the mask.",
      asin: "B0BW3P4ZVB",
    },
    {
      ...pick(
        "small",
        "Earplugs",
        "Alpine FlyFit earplugs",
        "Earplugs to pack for your flight."
      ),
      asin: "B00C589DKI",
    },
    {
      ...pick(
        "small",
        "Hand wipes",
        "Sani-Hands individually wrapped hand wipes",
        "Individually wrapped wipes that slip into a pocket.",
        "Check the label for alcohol content and your skin type."
      ),
      story:
        "Nowadays, a little house cleaning when you take your seat is a smart habit.",
      asin: "B00E8QDBR6",
    },
    {
      ...pick(
        "small",
        "Compression socks",
        "360 Relief compression socks, 15 to 20 mmHg",
        "A pair listed at 15 to 20 mmHg.",
        "Check with a doctor first if you have circulation or vein problems."
      ),
      story:
        "Compression socks can help reduce foot and leg swelling on a long flight.",
      asin: "B0CGJB4M15",
    },
    {
      ...pick(
        "small",
        "A light travel blanket",
        "EverSnug travel blanket",
        "A travel blanket for cold cabins."
      ),
      story:
        "My partner swears by this little luxury. Everyone feels more comfy under their own blanket. This one has its own case and fits neatly around your carry-on handles while you're walking through the airport.",
      asin: "B08P8FKQ6T",
    },
    {
      ...pick(
        "small",
        "Noise-cancelling headphones",
        "Soundcore Q20i headphones",
        ""
      ),

      story: "Just good value.",
      asin: "B0C3KWT5V6",
    },
    {
      ...pick(
        "upgrade",
        "A supportive neck pillow",
        "Cabeau Evolution S3 neck pillow",
        ""
      ),

      story:
        "I have this pillow and it has been a long-time favorite of mine. I will say, the new-style wrapping neck pillows are also really good, especially when you are in the window seat and can rest your head against the wall of the plane.",
      asin: "B079X5FTZR",
    },
    {
      tier: "small",
      item: "An airplane Bluetooth adapter",
      name: "Avantree Relay airplane Bluetooth adapter",
      why: "Plugs into a 3.5 mm seat headphone jack so you can listen on Bluetooth headphones or earbuds.",
      watchFor: "Your seat needs a headphone output. Charge it before you fly.",
      story:
        "I personally have the older AirFly model, but these are simple devices, and I've seen this one in use and it worked well for my seat neighbor. It adapts the wired in-flight entertainment system into a wireless one. Pair your headphones to the adapter and you don't need to unplug your headset every time someone needs to get out of their seat. Some of these adapters allow two devices at the same time.",
      asin: "B0C3QQ4X6F",
    },
    {
      tier: "small",
      item: "A phone holder",
      name: "Rotating airplane phone holder",
      why: "A rotating phone holder for watching your own screen on a flight.",
      watchFor:
        "Check that it fits your phone and case, and follow crew instructions during taxi, take-off and landing.",
      story:
        "On my last trip home from Brazil my in-flight entertainment screen froze. This holder was a lifesaver, as I was able to watch some movies I had downloaded on my phone just in case.",
      asin: "B0D8822366",
    },
  ],
  "power-and-plugs": [
    {
      ...pick(
        "small",
        "Plug adapters for your destinations",
        "VYLEE universal travel adapter, 5 in 1",
        "A universal travel plug adapter.",
        "It changes the plug shape only, not the voltage. The seller says it is not for high-power appliances such as hair dryers and straighteners. We didn't see Brazil named in the listing, so don't assume it fits Brazil's Type N sockets."
      ),
      story:
        "These types of adapters are a travel staple. They are simple devices.",
      asin: "B0CX1NWRZL",
    },
    {
      tier: "upgrade",
      item: "A travel voltage converter",
      name: "AceChef 2300 W travel voltage converter",
      why: "A converter with a label rating of 90-250 V in and 90-120 V out.",
      watchFor:
        "Brazil uses the Type N plug, with a hexagonal socket shape, so pack a plug that fits it. The listing we found doesn't name Brazil among its plug adapters. Check your device's label and the converter's manual before plugging in, especially heating tools like hair dryers.",
      story: "It worked well for my Europe trip.",
      asin: "B0GKFZ1H41",
    },
    {
      ...pick(
        "small",
        "Spare charging cables",
        "Anker USB-C to USB-C cable, 100 W",
        "A USB-C to USB-C cable listed at 100 W."
      ),
      story:
        "My Anker cables have held up the longest of all my cables. Check the ports on your devices and plane seat, and pack adapters to match. Don't count on the seat screen supporting Bluetooth headphones.",
      asin: "B09LCD851Z",
    },
    {
      ...pick(
        "small",
        "A small cable pouch",
        "Arae double-layer electronics organizer",
        "An organizer for cables, adapters and chargers."
      ),
      story:
        "I have the original version of this organizer and it is a must-have. I don't know how many times someone beside me needed a cord that I had on hand and I knew where to find it.",
      asin: "B09Y88QB9C",
    },
    {
      ...pick(
        "small",
        "A multi-port charger",
        "Anker Nano 70 W 3-port USB-C charger",
        "A charger listed at 70 W with 3 USB-C ports.",
        "If your destination uses a different plug, you will also need a plug adapter."
      ),
      asin: "B0F8VMY7TD",
    },
    {
      ...pick(
        "small",
        "A power bank that stays under the carry-on limit",
        "INIU 10,000 mAh 45 W power bank",
        "A 10,000 mAh power bank. Check that the label shows a rating of 100 Wh or less.",
        "Pack power banks in your carry-on. Your airline may limit how many you carry and when you use them."
      ),
      asin: "B0D4YH5RR4",
    },
    {
      ...pick(
        "small",
        "A folding travel hair dryer",
        "Conair 1600 W folding-handle travel dryer",
        "A compact folding dryer.",
        "Check the voltage on your exact model's label, and check that the dryer matches the local voltage."
      ),
      story:
        "My partner prefers the folding handle model but also stated that if we are going somewhere that uses 220 to 240 V, then it is easier just to buy a 220 V hair dryer instead of remembering to bring a voltage converter as well, which hasn't always worked anyway.",
      asin: "B0GV4XGJBN",
    },
    {
      ...pick(
        "small",
        "A dual-voltage styling tool",
        "Lovani mini travel flat iron, dual voltage",
        "A mini flat iron listed as dual voltage. Before using only a plug adapter, check that your exact model's label says 100-240 V."
      ),
      story: "Just a suggestion here.",
      asin: "B078339BL2",
    },
    {
      tier: "small",
      item: "A magnetic power bank",
      name: "Anker MagGo magnetic power bank, 10,000 mAh",
      why: "A magnetic portable charger for MagSafe-compatible phones.",
      watchFor:
        "Power banks go in carry-on only. Check that your phone and case support magnetic charging.",
      story:
        "This item just helps keep your airplane seat more organized. There are non-MagSafe-compatible versions available, but if you have ever tried holding your phone and portable charger together, and one drops and is dangling by the cord, you know what I mean. It's just one less hassle to worry about being in a cramped space. Make sure you have the compatible phone case to your phone for this power bank to be as convenient to use as possible.",
      asin: "B0CFDPQXN4",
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
      bestFor: "one light face step on travel days.",
      skipIf: "you want a dedicated beach sunscreen.",
      asin: "B087GNKY8B",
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
      bestFor: "sun and dry plane air.",
      skipIf: "you already carry a lip balm with SPF.",
      asin: "B00JABIBW4",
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
      bestFor: "taking off makeup after a late arrival.",
      skipIf: "you avoid single-use wipes.",
      asin: "B081DHVFW1",
    },
    {
      ...pick(
        "small",
        "A skin-care set in travel sizes",
        "e.l.f. Holy Hydration Jet Set hydration kit",
        "A mini hydration set. Check that each container is 100 ml or less."
      ),
      story:
        "Super convenient, and all the products are neatly arranged in their own packet for travel and fit inside the 1 L clear plastic tote that makes getting through airport security simple.",
      bestFor: "a ready-made routine for your 1 L bag.",
      skipIf: "you already have products you love.",
      asin: "B07ZVXK5K9",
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
      bestFor: "bringing your own favorites.",
      skipIf: "you don't want to fill and leak-test bottles.",
      asin: "B0BZWMJM2F",
    },
    {
      tier: "small",
      item: "A lighted mirror",
      name: "Lighted magnifying handheld mirror",
      why: "A portable, lighted magnifying mirror for touch-ups on the go.",
      story:
        "This is a must for me. I've used it on the plane at night to freshen up my face, or in the Uber at night on the way to a restaurant or show.",
      storyLabel: "My partner's take",
      bestFor: "touch-ups in low light.",
      skipIf: "your bag is already tight.",
      asin: "B07YX5G62X",
    },
    {
      tier: "small",
      item: "Travel wipes",
      name: "Compact travel wipes",
      why: "Unscented wet wipes in small, pocket-size packs for freshening up on travel days.",
      watchFor:
        "Check the pack count before ordering. Even if labeled flushable, it is safest to put wipes in a bin, especially on planes and where plumbing is delicate.",
      story: "You know, and you will thank me.",
      storyLabel: "Packing tip",
      bestFor: "freshening up on long travel days.",
      skipIf: "you already pack wipes that do the job.",
      asin: "B0DH3XY69T",
    },
    {
      tier: "small",
      item: "A beach towel",
      name: "Sand Cloud large Turkish beach towel",
      why: "A large Turkish-style towel for the beach, which can also earn its space on other travel days.",
      watchFor:
        "Check the size, material, color or pattern and washing instructions. Dry it before packing, or carry it separately.",
      story:
        "These are lighter than a beach towel, the sand doesn't stick to them and you just shake them out when you're done. I use mine as a plane blanket as well.",
      storyLabel: "My partner's take",
      bestFor: "beach days, with a second job on the plane.",
      skipIf: "you like a thick, plush towel.",
      asin: "B0BJTGLYTT",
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
      bestFor: "curls that tend to dry out on the road.",
      skipIf: "your go-to leave-in already fits the 100 ml rule.",
      storyLabel: "My partner's experience",
      asin: "B0H1NLYTKQ",
    },
    {
      ...pick(
        "small",
        "A detangling brush",
        "Wet Brush Original detangler",
        "A detangling brush."
      ),
      story: "My partner finds it gentle when just getting out of bed.",
      bestFor: "gentle detangling first thing.",
      skipIf: "you prefer a wide-tooth comb.",
      storyLabel: "My partner's experience",
      asin: "B09RG8Q3C3",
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
      bestFor: "tying back curly or fine hair gently.",
      skipIf: "you need a very firm hold.",
      storyLabel: "My partner's experience",
      asin: "B0798RWHC9",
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
      bestFor: "protecting curls overnight.",
      skipIf: "you don't like sleeping in a cap.",
      storyLabel: "My partner's experience",
      asin: "B0BLYFFMSV",
    },
    {
      ...pick(
        "small",
        "Shampoo and conditioner bars",
        "Kitsch rice water shampoo bar and coconut oil conditioner bar",
        "Solid shampoo and conditioner bars.",
        "Screening officers make the final call at the checkpoint."
      ),
      story:
        "If you want to cut down on liquids in your carry-on, consider packing shampoo and conditioner bars.",
      bestFor: "cutting down liquids in your carry-on.",
      skipIf: "you'd rather not give up your liquid shampoo.",
      storyLabel: "Packing tip",
    },
    {
      ...pick(
        "small",
        "A heat protectant",
        "L'Oréal Paris Dream Lengths Frizz Eraser Serum, 100 ml",
        "A heat protectant for your travel hair routine.",
        "Pump sprays and aerosols both count as liquids. In your carry-on, pack containers of 100 ml or less in your 1 L bag."
      ),
      story:
        "If you're using a hair dryer or straightener on your trip, consider packing a heat protectant.",
      bestFor: "heat styling and frizz with only a carry-on.",
      skipIf: "you're after a spray.",
      storyLabel: "Packing tip",
      asin: "B082LXP644",
    },
    {
      tier: "small",
      item: "A hair drying towel",
      name: "CZZXI microfiber hair drying towels",
      why: "Microfiber turban towels for drying hair.",
      watchFor:
        "Check the number in the pack, the size and the care instructions. Let it dry fully before packing, or carry it in a separate bag.",
      story:
        "Why is it some places only give two towels in a single bed room? That leaves my guy with no towel... you know how it is. I travel with a microfiber hair towel so I have my own towel for my hair at all times. Works even better at the beach when I want to cover my ocean-wet curls from the hot sun.",
      bestFor: "having your own hair towel at the hotel or beach.",
      skipIf: "the towels where you're staying are enough.",
      storyLabel: "My partner's take",
      asin: "B0BQYRVXG2",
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
      asin: "B0D8PRFBY3",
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
      asin: "B0HG5R5L4T",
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
      asin: "B08S35399Y",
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
      asin: "B0BFR2C7Y1",
    },
    {
      ...pick(
        "small",
        "A toiletry bag",
        "BAGSMART hanging toiletry bag",
        "A hanging toiletry bag for your travel bathroom kit."
      ),
      asin: "B07SK29291",
    },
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
      asin: "B07P1SFHK3",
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
      asin: "B0C4Y89LV9",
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
      asin: "B006HFJA12",
    },
    {
      tier: "small",
      item: "A bag tracker",
      name: "Tile by Life360 tracker",
      why: "A small Bluetooth tracker to attach to a bag or keys. It works with iPhone and Android through the Life360 app.",
      watchFor:
        "It needs a Life360 account, and location details depend on Bluetooth range and nearby users of the network.",
      story:
        "They are not perfect, but they do help when your bags don't arrive with you. The airlines may not like that you put a tracker in your bag, but it does help them (even when they don't want to admit it) locate your bag and get it back to you quicker.",
      asin: "B0D63657GY",
    },
    {
      tier: "small",
      item: "A travel door lock",
      name: "Portable travel door lock",
      why: "A portable lock for added privacy while you are inside your room.",
      watchFor:
        "It will not fit every door. Test it on arrival, make sure you can remove it quickly in an emergency, and check your host's or hotel's rules.",
      story:
        "In my travels, I have to say that I have stayed in a few less than desirable Airbnbs. When I was traveling through Eastern Europe there was a lot of action outside our door, and I felt a little better having this door lock on hand. I am sure it would prove even more useful in a hotel situation.",
      asin: "B0GVNDDMVV",
    },
    {
      tier: "upgrade",
      item: "A carry-on suitcase",
      name: "LEVEL8 Grace hardside carry-on suitcase",
      why: "A 20-inch hard-shell carry-on with spinner wheels, a front pocket for electronics and a combination lock.",
      watchFor:
        "Check the outside dimensions, including wheels and handle, against your airline's carry-on limit, and check which color and size the link opens.",
      story:
        "This is worth saving for. If you are traveling with your laptop, this is the carry-on designed for safe packing and easy access to your device. Your clothing and personal items are kept completely separate from your electronics.",
      asin: "B07NHZ1Y7Q",
    },
    {
      tier: "upgrade",
      item: "A camera backpack",
      name: "WANDRD PRVKE Lite travel and camera backpack",
      why: "A compact, weather-resistant backpack made for everyday carry, travel and camera gear, with a laptop sleeve.",
      watchFor:
        "Check which model, size, color and included extras the link opens, and make sure your laptop and camera fit.",
      story:
        "If you are like me and travel with some good camera gear, consider using a camera dry bag. After I ruined one of my favorite lenses at the beach from sand intrusion, I went to using a weatherproof camera backpack. Obviously, it helps to protect your things from inclement weather, but in a salt environment it is a serious piece of protection. Definitely something to consider.",
      asin: "B09NKWDQ3Z",
    },
    {
      tier: "small",
      item: "A dry bag",
      name: "Piscifun waterproof dry bag",
      why: "A multi-use waterproof bag with an adjustable strap, for water days such as paddleboarding.",
      watchFor:
        "Check the size, style and waterproof rating of the version the link opens. Close it as the maker instructs, and test it with something dry inside before trusting it with a camera or phone. It does not replace padding.",
      story:
        "I was on a Mexico beach trip many years ago, and a local there offered to drive me and my partner to a private boat-in only beach that his family uses. It was one of the most memorable beach days of my life. Up to the point where my camera got waterlogged from a high sea adventurous ride back to the resort after some rough weather blew in. You'll find a dry bag more useful than you may realize now. I didn't have this bag on that trip. I wish I had.",
      asin: "B0BBBM5L1N",
    },
    {
      tier: "small",
      item: "Mesh laundry bags",
      name: "PrettyCare zippered mesh laundry bags",
      why: "Zippered bags for keeping underwear and delicates organized in your luggage and together in the wash.",
      watchFor:
        "Check how many bags and which sizes come in the pack. If they are mesh, damp or dirty clothes can pass moisture and smell to the rest of the suitcase.",
      story:
        "My personal recommendation: packing cubes are great for keeping your luggage neat and organized. I have also had the experience of opening up clothes to a musty smell after being on an extended travel itinerary, and the bags were a little dampened by the time I arrived. I have found using mesh laundry bags to be as useful as packing cubes, but they allow the clothes to breathe. Give it a thought to where you are planning to go.",
      asin: "B07P62P5DN",
    },
    {
      tier: "small",
      item: "A luggage scale",
      name: "travel inspira portable luggage scale",
      why: "A small handheld scale for weighing your suitcase before you leave for the airport.",
      watchFor:
        "Check the maximum weight, the units shown and whether a battery is included. Leave yourself a little margin below your airline's limit.",
      story:
        "It isn't so easy to know the exact weight of your bags for the flight home. Scales are often not available, and after adding the new souvenirs and other things you've bought to bring home, having a scale at the hotel saves you from being that person in the check-in lineup who just found out their bag is overweight.",
      asin: "B01CNGXR8K",
    },
    {
      tier: "small",
      item: "A travel coffee maker",
      name: "AeroPress Go travel coffee maker",
      why: "A small, portable manual coffee maker kit for travel, hiking and camping.",
      watchFor:
        "You will still need ground coffee and hot water. Check what the kit includes, and let it dry before packing it away.",
      story:
        "I have found some places I've stayed didn't have a coffee maker or had really bad coffee. I used AeroPress for a decade, and having a good cup of coffee is important. This one packs up tiny.",
      asin: "B07YVL8SF3",
    },
  ],
  "worth-saving-for": [
    {
      tier: "saving",
      item: "A carry-on suitcase",
      name: "Travelpro Platinum Elite carry-on spinner",
      why: "A carry-on spinner suitcase. Check the current warranty terms before you buy.",
      watchFor:
        "Check the exact size against your airline's limits and the current price.",
      story:
        "Okay, on my last trip to Brazil, I spoiled myself with this one. The quality was exceptional, and I was tired of getting my hardshell carry-on repaired. Mine is an older model. This link is a current Platinum Elite softside.",
      asin: "B07DL64SYP",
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
      asin: "B0H2LFV1ZR",
    },
    {
      tier: "saving",
      item: "A carry-on suitcase",
      name: "LEVEL8 Grace hardside carry-on suitcase",
      why: "A 20-inch hard-shell carry-on with spinner wheels, a front pocket for electronics and a combination lock.",
      watchFor:
        "Check the outside dimensions, including wheels and handle, against your airline's carry-on limit, and check which color and size the link opens.",
      story:
        "This is worth saving for. If you are traveling with your laptop, this is the carry-on designed for safe packing and easy access to your device. Your clothing and personal items are kept completely separate from your electronics.",
      asin: "B07NHZ1Y7Q",
    },
    {
      tier: "saving",
      item: "A camera backpack",
      name: "WANDRD PRVKE Lite travel and camera backpack",
      why: "A compact, weather-resistant backpack made for everyday carry, travel and camera gear, with a laptop sleeve.",
      watchFor:
        "Check which model, size, color and included extras the link opens, and make sure your laptop and camera fit.",
      story:
        "If you are like me and travel with some good camera gear, consider using a camera dry bag. After I ruined one of my favorite lenses at the beach from sand intrusion, I went to using a weatherproof camera backpack. Obviously, it helps to protect your things from inclement weather, but in a salt environment it is a serious piece of protection. Definitely something to consider.",
      asin: "B09NKWDQ3Z",
    },
  ],
};

export function getPicks(slug: string): Pick[] {
  const list = picks[slug] ?? [];
  if (!AFFILIATE_ACTIVE) return list;
  if (AMAZON_TAG.startsWith("REPLACE")) {
    throw new Error(
      "picks.ts: set AMAZON_TAG before turning affiliate mode on."
    );
  }
  return list;
}

export function amazonUrl(asin?: string): string {
  if (!asin) return "#";
  return `https://www.amazon.ca/dp/${asin}?tag=${AMAZON_TAG}`;
}

// Finds a pick by its ASIN, so other pages (gifts, links) reuse the same
// names and words as the guides and stay in sync with them.
export function findPick(asin: string): (Pick & { guide: string }) | undefined {
  for (const [guide, list] of Object.entries(picks)) {
    const found = list.find(p => p.asin === asin);
    if (found) return { ...found, guide };
  }
  return undefined;
}
