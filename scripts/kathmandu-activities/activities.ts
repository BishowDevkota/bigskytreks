/**
 * The six activities in "Outdoor Activities in Kathmandu", in the order the
 * user listed them.
 *
 * Operator figures (jump height, line length, weight and age limits, prices)
 * come from the operators' and agents' published pages, looked up 2026-11-08;
 * where sources disagreed the page gives the range or says the operator has the
 * final say. Prices are Big Sky Treks' per-person rates built on those fees
 * plus private transport, a guide and lunch, and still need the owner's review.
 *
 * Rafting runs on the Sindhupalchok Bhote Koshi, east of the city, not the
 * Trishuli: the August 2026 Rasuwa flood came down the Trishuli corridor and no
 * source yet confirms that Trishuli day trips have resumed.
 */
import {
  BHAKTAPUR,
  CHANGU_NARAYAN,
  DHULIKHEL_ZIPLINE,
  KHADICHAUR,
  LAST_RESORT,
  NAGARJUN_CRAG,
  NAGARKOT,
  SHANKHARAPUR_LAUNCH,
  SUKUTE,
  TELKOT,
} from "./places";
import type { Activity } from "./types";

const FLOOD_FAQ = (what: string) => ({
  question: "Was this affected by the 2026 Bhote Koshi flood?",
  answer:
    `The flood of August 2026 came down the Bhote Koshi in Rasuwa, north of Kathmandu, and on into the Trishuli. ${what} is on the other Bhote Koshi, in Sindhupalchok east of the city, a separate river that flows into the Sun Koshi. We still confirm conditions with the operator before every trip.`,
});

// ── Bungee Jumping ──────────────────────────────────────────────────────────

const bungee: Activity = {
  title: "Bungee Jumping near Kathmandu",
  slug: "bungee-jumping-near-kathmandu",
  difficulty: "moderate",
  bestTime: "Sep-May",
  departureDay: "saturday",
  maxGroupSize: 16,
  stops: [LAST_RESORT],
  site: LAST_RESORT,
  dayTitle: "Drive to The Last Resort (1,225 m), the 160 m Bungee Jump over the Bhote Koshi and Back to Kathmandu",
  paras: [
    "Pick-up from your hotel at 6:30 am and the drive east out of the valley on the <strong>Araniko Highway</strong>, through Banepa and Dhulikhel and down to the river at Dolalghat. The road then follows the river north past Lamosangu and Barhabise into the narrowing gorge of the <strong>Bhote Koshi</strong>. It is about 100 km and three and a half to four hours, with a tea stop on the way.",
    "At <strong>The Last Resort</strong> you check in, sign the declaration and are weighed; your weight decides which cord the crew uses. After the safety briefing the jump crew fits your harness and checks it before you walk out onto the suspension bridge, <strong>160 m above the river</strong>.",
    "The jump is a free fall of a few seconds into the gorge before the cord takes your weight and the rebounds begin. When the swinging stops you are lowered towards the river and walk back up to the resort, where lunch is served. If you booked the canyon swing or a second jump, it runs from the same bridge after lunch.",
    "The drive back leaves in the early afternoon, and you are at your hotel in <strong>Kathmandu</strong> in the evening, usually around 7 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["6:30 am", "Pick-up from your hotel in Kathmandu."],
    ["10:30 am", "Arrive at The Last Resort: check-in, weigh-in and safety briefing."],
    ["11:00 am", "Bungee jumps from the bridge, one at a time in the order the crew sets."],
    ["1:00 pm", "Lunch at the resort, and the canyon swing for anyone who booked it."],
    ["2:30 pm", "Drive back to Kathmandu."],
    ["7:00 pm", "Back at your hotel, later if the traffic is heavy."],
  ],
  pricing: [["1-1", 285], ["2-5", 180], ["6-15", 150], ["16-100", 135]],
  overview: [
    "<strong>Bungee jumping near Kathmandu</strong> means The Last Resort, on the Bhote Koshi in Sindhupalchok, about 100 km from the city on the road to the Tibetan border. You jump from a suspension bridge strung across the gorge, with a <strong>160 m drop</strong> to the river below, one of the highest bungee jumps in Asia. It has run for more than twenty years and is still the jump most people mean when they say they bungeed in Nepal.",
    "It is a full day from Kathmandu: three and a half to four hours each way on the Araniko Highway, with the jump and lunch at the resort in between. We drive you there and back privately, so you are not tied to the operator's 6 am bus, and your guide handles the check-in, the paperwork and the timings while you work up the nerve to step off. The canyon swing from the same bridge can be added on the day.",
  ],
  highlights: [
    ["A 160 m Free Fall", "Step off a suspension bridge over the Bhote Koshi gorge, one of the highest bungee jumps in Asia."],
    ["The Original Nepal Bungee", "The Last Resort has run jumps here for more than twenty years, with its own trained jump crew."],
    ["Canyon Swing Option", "Add the swing from the same bridge: a free fall that turns into a long arc across the gorge."],
    ["Private Transport", "A private vehicle from your hotel and back, on your own timing rather than the operator's bus."],
    ["Lunch in the Gorge", "Lunch at the resort after the jump, while the rest of your group takes their turn."],
  ],
  facts: [
    ["Where", "The Last Resort, Panglang, Sindhupalchok, in the Bhote Koshi gorge on the Araniko Highway"],
    ["Jump Height", "160 m from the bridge to the river"],
    ["Drive from Kathmandu", "About 100 km, 3½ to 4 hours each way"],
    ["Door to Door", "6:30 am pick-up, back at your hotel around 7 pm"],
    ["Weight", "Roughly 40 to 100 kg for the bungee; the crew weighs everyone and has the final say"],
    ["Age", "Under 18 only with written consent from a parent or guardian"],
    ["Operating Days", "Every day but Monday from March to May and September to November; Wednesday, Friday, Saturday and Sunday from December to February and June to August"],
    ["Group Departure", "Every Saturday, or as a private trip on any day the bridge is open"],
  ],
  sections: [
    {
      heading: "The Jump, Step by Step",
      paras: [
        "Everyone is weighed on arrival, because your weight decides the cord. The crew then runs the safety briefing, fits the harness and checks it again on the bridge before you walk out to the platform at the middle of the span.",
        "On the platform the jump master talks you through the count. You lean out and go: a few seconds of free fall into the gorge, then the cord takes over and you bounce several times before the swinging settles. You are lowered towards the river and walk back up to the resort on a path. From harness to riverbank most people take less than half an hour; the fall itself lasts only seconds, and almost everyone says it is the moment before stepping off that is hardest.",
      ],
    },
    {
      heading: "Who Can Jump",
      paras: [
        "No fitness is needed, but your body takes a strong jolt when the cord stretches. Do not jump if you have a heart condition, high blood pressure, epilepsy, back or neck problems, a recent operation, fracture or dislocation, or if you are pregnant. Alcohol on the day rules you out.",
        "The published weight range varies a little between the operator's own pages, at roughly 40 to 100 kg for the bungee and a little more for the swing, so tell us your weight when you book and we will confirm it. Jumpers under 18 need written consent from a parent or guardian. Declare any medical condition at booking rather than on the bridge: the crew will refuse anyone they are unsure about.",
      ],
    },
    {
      heading: "The Canyon Swing",
      paras: [
        "The swing uses the same bridge but works differently. Instead of bouncing back up, you drop into the gorge and the rope carries you in a long pendulum across it. Many people find it more frightening than the bungee, because it lasts longer and you can see where you are going.",
        "You can take the swing instead of the bungee, or as well as it. A second go of either, on the same day, is one of the add-ons on this page and can also be bought at the resort.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear comfortable clothes you can move in and closed shoes that fasten firmly. Glasses need a strap, or leave them with your guide. Anything loose, such as phones, hats, jewellery and coins, stays behind, because whatever is not attached to you ends up in the river.",
        "Bring a warm layer from November to February, when the gorge is cold in the morning, plus sunscreen, a water bottle and some cash if you want to buy the jump video at the resort.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from Kathmandu to The Last Resort and back, about 100 km each way on the Araniko Highway."],
    ["Bungee Jump", "One 160 m bungee jump with the operator's harness, cord, jump crew, safety briefing and taxes."],
    ["Lunch", "Lunch at The Last Resort after the jump."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner, and snacks on the road."],
    ["Photos and Video", "The operator's video of your jump, sold at the resort (see the add-ons)."],
    ["More Jumps", "The canyon swing, a second jump or a tandem jump, available as add-ons or at the resort."],
    ["Travel Insurance", "Travel insurance that covers bungee jumping. Many standard policies exclude it, so check yours."],
  ],
  addons: [
    { title: "Canyon Swing or Second Jump", description: "A second go from the same bridge on the same day: the canyon swing, or another bungee jump.", unit: "person", pricePerUnit: 55 },
    { title: "Jump Video", description: "The operator's video of your jump, handed over at the resort before you leave.", unit: "person", pricePerUnit: 20 },
  ],
  faqs: [
    {
      question: "How high is the bungee jump?",
      answer: "The bridge is 160 m above the Bhote Koshi. You get a few seconds of free fall before the cord starts to take your weight, then several rebounds. It is one of the highest bungee jumps in Asia.",
    },
    {
      question: "Is it safe?",
      answer: "The Last Resort has run jumps from this bridge for more than twenty years, with its own trained crew who weigh every jumper, choose the cord for that weight and check the harness before you walk out. No adventure sport is free of risk, so be honest on the medical declaration and follow the crew's instructions on the bridge.",
    },
    {
      question: "What are the age and weight limits?",
      answer: "Roughly 40 to 100 kg for the bungee, with a slightly higher limit for the swing; the crew weighs you on arrival and the scale decides. Jumpers under 18 need written consent from a parent or guardian. Tell us your weight when you book and we will confirm it with the operator.",
    },
    {
      question: "How long is the day?",
      answer: "About twelve and a half hours door to door: a 6:30 am pick-up, three and a half to four hours each way on the Araniko Highway, and the jump and lunch in between. You are back at your hotel around 7 pm.",
    },
    {
      question: "Which days can I jump?",
      answer: "From March to May and September to November the bridge is open every day except Monday. From December to February and June to August it opens on Wednesday, Friday, Saturday and Sunday only. Our group trip goes on Saturdays, which works all year.",
    },
    FLOOD_FAQ("The Last Resort"),
  ],
  similar: ["white-water-rafting-near-kathmandu", "zipline-adventure-near-kathmandu", "paragliding-in-kathmandu"],
  sectionText: {
    itinerary: "A full day from Kathmandu to The Last Resort on the Bhote Koshi for the 160 m bungee jump, with lunch at the resort and private transport both ways.",
    map: "The Last Resort on the Bhote Koshi in Sindhupalchok, about 100 km north-east of Kathmandu by the Araniko Highway. Tap the pin to see the site.",
  },
  meta: {
    title: "Bungee Jumping near Kathmandu: 160 m Bhote Koshi | Big Sky Treks",
    description: "Bungee jump 160 m into the Bhote Koshi gorge at The Last Resort: a day trip from Kathmandu with private transport, lunch and a guide.",
    keywords:
      "bungee jumping near Kathmandu,bungee jumping in Nepal,Bhote Koshi bungee,The Last Resort bungee,160 m bungee jump Nepal,canyon swing Nepal,bungee day trip from Kathmandu",
    tags: "Outdoor Activity,Bungee Jumping,Bhote Koshi",
  },
};

// ── White Water Rafting ─────────────────────────────────────────────────────

const rafting: Activity = {
  title: "White Water Rafting near Kathmandu",
  slug: "white-water-rafting-near-kathmandu",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "friday",
  maxGroupSize: 16,
  stops: [KHADICHAUR, SUKUTE],
  site: KHADICHAUR,
  hasRoute: true,
  dayTitle: "Drive to Khadichaur (750 m), Raft the Bhote Koshi to Sukute Beach (670 m) and Back to Kathmandu",
  paras: [
    "Pick-up from your hotel at 6:30 am and the drive east on the <strong>Araniko Highway</strong> through Banepa and Dhulikhel, down to the river at Dolalghat and up the valley past Balefi to <strong>Khadichaur</strong>. It is about 80 km and two and a half to three hours.",
    "At the put-in the rafting company's river guides hand out life jackets, helmets and paddles and give the safety briefing: how to sit and brace in the raft, the paddle commands, what to do if you fall in and how to pull someone back aboard. You practise the strokes in calm water before the first rapid.",
    "The run to <strong>Sukute Beach</strong> is about 9½ km of river that drops some 80 m, so the rapids come one after another with little flat water between them. It takes around two hours with stops, with a guide at the back of every raft calling the strokes and a safety kayaker alongside. Lunch is at a riverside camp at Sukute, where you change into dry clothes before the drive back to Kathmandu, about two and a half hours, at your hotel by around 6:30 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["6:30 am", "Pick-up from your hotel in Kathmandu."],
    ["9:30 am", "Arrive at Khadichaur: kit, safety briefing and paddle practice."],
    ["10:15 am", "On the water, rafting down to Sukute Beach."],
    ["12:30 pm", "Lunch at the riverside camp at Sukute, and a change into dry clothes."],
    ["2:00 pm", "Drive back to Kathmandu."],
    ["6:30 pm", "Back at your hotel, later if the traffic is heavy."],
  ],
  pricing: [["1-1", 210], ["2-5", 130], ["6-15", 105], ["16-100", 95]],
  overview: [
    "The best <strong>white water rafting near Kathmandu</strong> is on the Bhote Koshi, the river that comes down from the Tibetan border through Sindhupalchok, two and a half to three hours east of the city. The day run from <strong>Khadichaur to Sukute Beach</strong> is short but steep: about 9½ km of grade III to IV rapids with hardly a pause, which makes it one of the most exciting single days of rafting in Nepal.",
    "No rafting experience is needed. Licensed river guides run every raft and teach you the strokes before you start, and a safety kayaker comes down with the group. We drive you to the put-in and back with a guide, lunch is at a riverside camp at Sukute, and you are back at your hotel in the evening.",
  ],
  highlights: [
    ["Continuous Rapids", "About 9½ km of grade III to IV white water, steeper than most day runs in Nepal."],
    ["No Experience Needed", "Licensed river guides in every raft, a full briefing and practice before the first rapid."],
    ["Safety Kayaker", "A kayaker runs the river with the group, ready to pick up anyone who falls in."],
    ["Riverside Lunch", "Lunch at a camp on the sandy bend at Sukute Beach after the run."],
    ["Door to Door", "Private transport from your hotel and back, with a Big Sky Treks guide all day."],
  ],
  facts: [
    ["River", "Bhote Koshi, Sindhupalchok (mapped as the Sun Koshi below Barhabise)"],
    ["Put-in and Take-out", "Khadichaur (750 m) to Sukute Beach (670 m)"],
    ["River Distance", "About 9½ km, dropping about 80 m"],
    ["Time on the Water", "About 2 hours, including stops"],
    ["Rapids", "Grade III to IV, bigger when the water is high after the monsoon"],
    ["Drive from Kathmandu", "About 80 km, 2½ to 3 hours each way"],
    ["Age and Experience", "From 12 years; no experience needed, but you must be comfortable in water"],
    ["Season", "October to May; the river is too high for day trips in the monsoon"],
    ["Group Departure", "Every Friday, or as a private trip on any day in the season"],
  ],
  sections: [
    {
      heading: "The River",
      paras: [
        "The Bhote Koshi rises in Tibet and enters Nepal at Kodari, then falls steeply through Sindhupalchok towards the Sun Koshi. Rafting companies sell this stretch as the Bhote Koshi; on maps the river takes the name Sun Koshi below Barhabise, so you will see both names for the same water.",
        "From Khadichaur to Sukute the river drops about 80 m in 9½ km. That gradient is what makes the run: rapid follows rapid, with eddies to regroup in rather than long calm pools. The water is cold all year, coming off the Himalaya, and the rapids are biggest in October, just after the monsoon, and gentler by spring.",
      ],
    },
    {
      heading: "Safety on the Water",
      paras: [
        "Every raft has a licensed river guide at the back who steers and calls the strokes, and a safety kayaker runs the river with the group. You wear a life jacket and helmet throughout, and the briefing covers what to do if you fall in: keep your feet up and downstream, hold on to your paddle, and swim for the raft or the kayaker.",
        "You do not need to be a strong swimmer, but you must be comfortable in water and able to follow instructions quickly. Do not raft if you have a heart condition, epilepsy, a recent injury, or if you are pregnant, and tell us about any medical condition when you book.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear a swimsuit or quick-drying shorts and a T-shirt, with sandals that strap on firmly or old trainers; flip-flops come off in the first rapid. From November to February a wetsuit or a fleece under the splash jacket makes the cold water bearable. Glasses need a strap.",
        "Bring a full change of clothes and a towel for after the run, sunscreen and a water bottle. Leave valuables at your hotel: anything you take on the river should be something you would not mind losing, and phones go in the guides' dry bag.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to the put-in at Khadichaur, and from Sukute Beach back to Kathmandu."],
    ["Rafting", "The run from Khadichaur to Sukute Beach with a licensed river guide in every raft, a safety kayaker, and the raft, paddle, life jacket, helmet and splash jacket."],
    ["Lunch", "Lunch at the riverside camp at Sukute Beach."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner, and snacks on the road."],
    ["Photos and Video", "Photos and video of your raft, which some rafting companies sell after the run."],
    ["Travel Insurance", "Travel insurance that covers white water rafting. We strongly recommend it."],
  ],
  addons: [],
  faqs: [
    {
      question: "Do I need to be able to swim?",
      answer: "It helps, but it is not essential. Your life jacket keeps you afloat, and the guides and safety kayaker pick up anyone who falls in. What matters is that you are comfortable in water and can follow the guide's instructions quickly.",
    },
    {
      question: "What grade are the rapids?",
      answer: "Grade III to IV. The run is steep, so the rapids come close together, and they are biggest in October when the water is still high after the monsoon. It is exciting for first-timers but does not need any rafting experience.",
    },
    {
      question: "What is the minimum age?",
      answer: "Twelve. Children need to be comfortable in water and able to hold on and paddle when the guide calls it. Tell us their ages when you book.",
    },
    {
      question: "How long is the rafting?",
      answer: "About two hours on the water, including stops, over about 9½ km. The whole day is longer because of the drive: a 6:30 am pick-up and back at your hotel around 6:30 pm.",
    },
    {
      question: "Can I do the bungee jump on the same trip?",
      answer: "The Last Resort, where the bungee is, is about 20 km further up the same river, but both are full days from Kathmandu, so most people do them on separate days. Ask us if you would like to combine them with a night by the river.",
    },
    FLOOD_FAQ("This run"),
  ],
  similar: ["bungee-jumping-near-kathmandu", "zipline-adventure-near-kathmandu", "mountain-biking-in-kathmandu"],
  sectionText: {
    itinerary: "A full day from Kathmandu to raft the Bhote Koshi from Khadichaur to Sukute Beach, with lunch by the river and private transport both ways.",
    map: "The rafting run on the Bhote Koshi from the put-in at Khadichaur to the take-out at Sukute Beach, following the river as mapped on OpenStreetMap. Tap a pin to see the stop.",
  },
  meta: {
    title: "White Water Rafting near Kathmandu: Bhote Koshi | Big Sky Treks",
    description: "Raft 9½ km of grade III–IV rapids on the Bhote Koshi, a day trip from Kathmandu with licensed river guides, a safety kayaker, lunch and transport.",
    keywords:
      "white water rafting near Kathmandu,rafting in Nepal,Bhote Koshi rafting,one day rafting from Kathmandu,rafting day trip Kathmandu,Sukute rafting,Sun Koshi rafting",
    tags: "Outdoor Activity,White Water Rafting,Bhote Koshi",
  },
};

// ── Paragliding ─────────────────────────────────────────────────────────────

const paragliding: Activity = {
  title: "Paragliding in Kathmandu",
  slug: "paragliding-in-kathmandu",
  difficulty: "easy",
  bestTime: "Oct-May",
  departureDay: "sunday",
  maxGroupSize: 16,
  stops: [SHANKHARAPUR_LAUNCH],
  site: SHANKHARAPUR_LAUNCH,
  dayTitle: "Drive via Sankhu to the Ridge at Shankharapur (1,895 m), a Tandem Paragliding Flight and Back to Kathmandu",
  paras: [
    "Pick-up from your hotel at 8:30 am and the drive east across the valley past Boudhanath to <strong>Sankhu</strong>, the old Newar town at the foot of the north-eastern rim, then up the hill road to the take-off on the ridge above it. It is about 28 km and an hour to an hour and a quarter, depending on traffic.",
    "At the launch at <strong>Shankharapur</strong> you meet your pilot, who checks the wind, fits your harness and helmet and talks you through the take-off: a few steps forward and a short run down the slope until the wing lifts you. From there you sit back in the harness. There is nothing to steer and nothing to hold on to except the view.",
    "The flight lasts 20 to 30 minutes, longer when the air is good, with the Kathmandu Valley spread out below and, on clear days, the snow peaks along the northern skyline. Your pilot can keep it smooth or add a few turns if you want them. Your vehicle meets you at the landing field at Patap and drives you back to Kathmandu, with lunch on the way, and you are at your hotel in the early afternoon.",
  ],
  meals: "Lunch",
  schedule: [
    ["8:30 am", "Pick-up from your hotel in Kathmandu."],
    ["9:45 am", "Arrive at the launch above Sankhu: meet your pilot and the briefing."],
    ["10:15 am", "Your tandem flight, 20 to 30 minutes; the pilots set the order by wind and weight."],
    ["11:00 am", "Land at Patap, where your vehicle meets you."],
    ["12:00 pm", "Lunch at a local restaurant on the way back."],
    ["1:30 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 170], ["2-5", 135], ["6-15", 125], ["16-100", 120]],
  overview: [
    "<strong>Paragliding in Kathmandu</strong> takes off from the ridge above Sankhu, on the north-eastern rim of the valley, an hour or so from Thamel. It is a tandem flight: a licensed pilot flies the wing and you sit in the harness in front, with <strong>20 to 30 minutes in the air</strong> over terraced hills and Newar villages and, on a clear day, the Himalaya to the north. No experience is needed, only a few running steps at take-off.",
    "Most visitors assume paragliding in Nepal means Pokhara, but the Shankharapur site has been flown since the mid-2010s and fits into a morning in Kathmandu. We drive you to the launch and pick you up from the landing field, with lunch on the way back, so you can fly before an afternoon in the city or between treks.",
  ],
  highlights: [
    ["Fly from the Valley Rim", "Take off at about 1,895 m on the ridge above Sankhu, with the Kathmandu Valley beneath you."],
    ["20 to 30 Minutes in the Air", "Longer when the air is good; your pilot can keep it gentle or add some turns."],
    ["No Experience Needed", "A tandem flight with a licensed pilot; all you do is take a few running steps."],
    ["Himalayan Skyline", "On clear days the snow peaks of Langtang and Jugal line the northern horizon."],
    ["Back by Early Afternoon", "Hotel pick-up and drop with lunch on the way, so the rest of the day is yours."],
  ],
  facts: [
    ["Take-off", "Shankharapur launch on the ridge above Sankhu, about 1,895 m"],
    ["Landing", "Fields at Patap, about 30 minutes by jeep track from the launch"],
    ["Drive from Kathmandu", "About 28 km, 1 to 1¼ hours each way"],
    ["Flight Time", "20 to 30 minutes, weather permitting"],
    ["Flight Type", "Tandem, with a licensed paragliding pilot"],
    ["Weight and Age", "Usually about 40 to 100 kg, and children from about 12 with a parent's consent; we confirm with the pilots when you book"],
    ["Season", "All year except the monsoon (June to September), with the clearest views from October to December"],
    ["Group Departure", "Every Sunday, or as a private trip on any flying day"],
  ],
  sections: [
    {
      heading: "How a Tandem Flight Works",
      paras: [
        "Your pilot is clipped in behind you and flies the wing; you sit in your own harness in front. Before take-off the pilot checks the wind and your straps and explains the one thing you have to do: walk, then run a few steps down the slope when told, and keep running until your feet leave the ground.",
        "Once you are up you settle back into the harness as if into a chair. The pilot works the rising air along the ridge to gain height, then heads out over the valley. Landing is gentle: you lift your legs or stand up when the pilot says, and touch down at a walk in the field.",
      ],
    },
    {
      heading: "Weather and Flying Conditions",
      paras: [
        "Paragliding depends on the wind, and the pilots decide on the day whether and when to fly. Strong or gusty wind, low cloud or rain keep everyone on the ground; you may wait at the launch for a while for the air to settle. If the pilots cannot fly, we bring you back and you can fly on another day.",
        "The flying season runs from October to May. October to December has the clearest air and the best views of the Himalaya; spring brings stronger thermals and longer flights but more haze. In the monsoon the site rarely flies.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear closed shoes with a good grip, such as trainers or light boots, for the take-off run, and long trousers. It is cooler in the air than on the ground, so bring a windproof jacket or fleece, plus sunglasses with a strap and sunscreen.",
        "Leave loose items in the vehicle. If you get motion sickness, eat a light breakfast and tell your pilot, who will keep the flight smooth.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to the launch above Sankhu, and from the landing field at Patap back to Kathmandu."],
    ["Paragliding Flight", "A 20 to 30 minute tandem flight with a licensed pilot, with the harness, helmet, briefing and site fees."],
    ["Lunch", "Lunch at a local restaurant on the way back."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner, and snacks."],
    ["Photos and Video", "The pilot's in-flight photos and video, sold after landing (see the add-ons)."],
    ["Travel Insurance", "Travel insurance that covers paragliding. Many standard policies exclude air sports, so check yours."],
  ],
  addons: [
    {
      title: "In-Flight Photos and Video",
      description: "Photos and video of your flight, taken by your pilot with a camera on a hand-held pole or mounted on the wing, handed over after landing.",
      unit: "person",
      pricePerUnit: 25,
    },
  ],
  faqs: [
    {
      question: "Do I need any experience?",
      answer: "None. It is a tandem flight: a licensed pilot flies the wing and you sit in front. All you do is run a few steps at take-off when the pilot tells you, then sit back and enjoy the view.",
    },
    {
      question: "Is paragliding in Kathmandu as good as in Pokhara?",
      answer: "They are different. Pokhara has Phewa Lake and the Annapurnas close above you, and its flights are famous for good reason. Shankharapur is closer if you are based in Kathmandu, takes only a morning, and gives you the whole Kathmandu Valley with the Himalaya on the northern horizon on a clear day.",
    },
    {
      question: "What are the weight and age limits?",
      answer: "Usually about 40 to 100 kg, and children from about 12 with a parent's consent. The pilots have the final say on the day, depending on the wind, so tell us your weight and any children's ages when you book.",
    },
    {
      question: "Will I feel sick?",
      answer: "Most people do not. If you are prone to motion sickness, eat a light breakfast and ask your pilot to keep the flight smooth, without spirals or steep turns.",
    },
    {
      question: "How long does the whole trip take?",
      answer: "About five hours door to door: an 8:30 am pick-up, an hour or so each way by road, 20 to 30 minutes in the air and lunch on the way back. Waiting at the launch for the wind can add time.",
    },
  ],
  similar: ["zipline-adventure-near-kathmandu", "bungee-jumping-near-kathmandu", "mountain-biking-in-kathmandu"],
  sectionText: {
    itinerary: "A morning from Kathmandu to the Shankharapur launch above Sankhu for a 20 to 30 minute tandem paragliding flight, with lunch and private transport.",
    map: "The Shankharapur paragliding launch on the ridge above Sankhu, on the north-eastern rim of the Kathmandu Valley. Tap the pin to see the site.",
  },
  meta: {
    title: "Paragliding in Kathmandu: Tandem Flight | Big Sky Treks",
    description: "Tandem paragliding in Kathmandu from the Shankharapur ridge above Sankhu: 20 to 30 minutes over the valley, with pick-up, lunch and a licensed pilot.",
    keywords:
      "paragliding in Kathmandu,tandem paragliding Kathmandu,Shankharapur paragliding,paragliding near Kathmandu,paragliding in Nepal,Sankhu paragliding,Kathmandu valley paragliding",
    tags: "Outdoor Activity,Paragliding,Kathmandu Valley",
  },
};

// ── Rock Climbing ───────────────────────────────────────────────────────────

const climbing: Activity = {
  title: "Rock Climbing in Kathmandu",
  slug: "rock-climbing-in-kathmandu",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "saturday",
  maxGroupSize: 12,
  stops: [NAGARJUN_CRAG],
  site: NAGARJUN_CRAG,
  dayTitle: "Drive to the Nagarjun Forest (1,380 m), a Day of Guided Rock Climbing and Back to Kathmandu",
  paras: [
    "Pick-up from your hotel at 8:30 am and a short drive north-west through Balaju to the Phulbari gate of the <strong>Nagarjun forest</strong>, part of Shivapuri Nagarjun National Park. It takes 20 to 30 minutes from Thamel. Your guide pays the park entry and you walk a short way into the forest to the cliffs.",
    "Your climbing instructor sets up top ropes on the routes, then fits your harness, helmet and climbing shoes and teaches the basics: tying in with a figure-of-eight knot, how the belay works, and how to climb with your feet rather than pulling with your arms. You start on the easier lines and move up as you get the feel of the rock.",
    "The day goes on with climbing in turns and a packed lunch at the crag around midday. Beginners usually manage several routes; climbers with experience can try harder lines and practise belaying under supervision. In the mid-afternoon the ropes come down and you drive back to Kathmandu, at your hotel by around 4:30 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["8:30 am", "Pick-up from your hotel in Kathmandu."],
    ["9:00 am", "Arrive at the Phulbari gate and walk in to the crag."],
    ["9:30 am", "Gear fitting, knots, belaying and the first easy routes."],
    ["12:30 pm", "Packed lunch at the crag."],
    ["1:15 pm", "More climbing, moving on to harder routes."],
    ["4:00 pm", "Pack up and drive back, at your hotel by around 4:30 pm."],
  ],
  pricing: [["1-1", 145], ["2-5", 100], ["6-15", 85], ["16-100", 80]],
  overview: [
    "<strong>Rock climbing in Kathmandu</strong> is closer than most people expect: the cliffs in the Nagarjun forest, on the north-western edge of the city, are 20 to 30 minutes from Thamel. With more than a dozen routes up to about 40 m, they suit complete beginners as well as climbers who want a day on real rock between treks.",
    "This is a guided top-rope day. Your instructor rigs the ropes, provides all the equipment and teaches you the knots, the belay and the footwork, then coaches you up routes that get harder as you go. We include the transport, the national park entry and a packed lunch at the crag, and you are back at your hotel by late afternoon.",
  ],
  highlights: [
    ["Real Rock near the City", "Cliffs in the Nagarjun forest, only 20 to 30 minutes from Thamel."],
    ["Beginners Welcome", "Top-rope climbing with an instructor who teaches you everything from the first knot."],
    ["All Equipment Provided", "Harness, helmet, climbing shoes, ropes and chalk, checked and fitted for you."],
    ["Routes up to 40 m", "More than a dozen lines, from easy first climbs to harder routes for experienced climbers."],
    ["Lunch at the Crag", "A packed lunch in the forest between climbs, with the park entry included."],
  ],
  facts: [
    ["Where", "Nagarjun forest, Shivapuri Nagarjun National Park, entered at the Phulbari gate above Balaju"],
    ["Drive from Thamel", "About 5 km, 20 to 30 minutes each way"],
    ["Routes", "More than a dozen, up to about 40 m"],
    ["Style", "Top-rope climbing, rigged and managed by your instructor"],
    ["Climbing Time", "About 5 hours at the crag, with lunch"],
    ["Experience", "None needed; experienced climbers can try harder lines"],
    ["Entry Fee", "Shivapuri Nagarjun National Park entry, included"],
    ["Group Departure", "Every Saturday, or as a private trip on any dry day"],
  ],
  sections: [
    {
      heading: "The Crag and the Climbing",
      paras: [
        "Nagarjun is the nearest outdoor climbing to Kathmandu: cliffs in the forest of the national park, a short walk from the Phulbari gate. There are more than a dozen routes up to about 40 m, enough to keep beginners busy all day and give experienced climbers a proper workout.",
        "For a change of scene, ask us about Hattiban, about an hour south of the city above the Pharping road, which has more routes and a longer approach through the forest. We can run the same day there on request.",
      ],
    },
    {
      heading: "Who It Suits",
      paras: [
        "First-timers are the main climbers here. You need no experience and no great strength: climbing is mostly about balance and using your legs, and the instructor shows you how. Children from about ten who are happy at a height can climb with a parent.",
        "If you climb at home, tell us your level when you book. Bring your own shoes and harness if you prefer them, and the instructor will set up harder routes and decide on the day what you can do on your own.",
      ],
    },
    {
      heading: "Safety on the Rock",
      paras: [
        "On a top rope the rope runs from your harness up to an anchor at the top of the route and back down to the person belaying you, so a slip means a short drop onto the rope rather than a fall. Your instructor rigs every anchor, checks every knot and harness before you leave the ground, and supervises every belay. Helmets are worn all day at the foot of the cliffs.",
        "Wet rock is slippery and dangerous, so climbing stops in rain and does not run straight after heavy rain. In the monsoon, from June to September, trips depend on a dry spell; October to May is the reliable season.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear clothes you can stretch in, such as leggings, climbing trousers or loose shorts, and trainers for the walk in; climbing shoes are provided. Bring a warm layer for the shade of the forest, a sun hat and sunscreen, and a daypack with a water bottle.",
        "Short fingernails help, and leave rings and watches at the hotel. Bring your passport or a copy for the park gate.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to the Phulbari gate and back."],
    ["Climbing Instructor", "A qualified climbing instructor who rigs and manages the ropes and coaches you up each route."],
    ["Climbing Equipment", "Harness, helmet, climbing shoes, ropes, belay devices and chalk."],
    ["Park Entry", "The Shivapuri Nagarjun National Park entry fee, paid by your guide at the gate."],
    ["Lunch", "A packed lunch at the crag, with tea or coffee from a flask."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner."],
    ["Travel Insurance", "Travel insurance that covers rock climbing. We recommend it for any adventure activity."],
    ["Personal Gear", "Comfortable clothes, trainers for the walk in, a daypack and any personal medicines."],
  ],
  addons: [
    { title: "Private Instructor", description: "An instructor just for you or your pair, so you climb more routes and get more coaching on technique.", unit: "instructor", pricePerUnit: 45 },
  ],
  faqs: [
    {
      question: "I have never climbed. Can I do this?",
      answer: "Yes. Most people on this day are first-timers. The instructor teaches you the knots, the belay and the footwork, you start on the easiest routes, and the rope holds you if you slip.",
    },
    {
      question: "Can children climb?",
      answer: "Children from about ten who are happy at a height usually love it, climbing with a parent on the same day. Tell us their ages and sizes when you book so we bring harnesses and shoes that fit.",
    },
    {
      question: "I climb at home. Can I climb harder routes?",
      answer: "Yes. Tell us your grade when you book and bring your own shoes and harness if you like. The instructor sets up the harder lines for you and decides on the day what you can do on your own.",
    },
    {
      question: "Is there indoor climbing in Kathmandu too?",
      answer: "Yes, there are indoor climbing walls in and around Thamel, good for an evening session. This day is outdoors on real rock in the forest, which is a different experience.",
    },
  ],
  similar: ["mountain-biking-in-kathmandu", "paragliding-in-kathmandu", "zipline-adventure-near-kathmandu", "nagarjun-jamacho-gumba-day-hike"],
  sectionText: {
    itinerary: "A day of guided top-rope climbing on the cliffs in the Nagarjun forest, 20 to 30 minutes from Thamel, with all equipment, park entry and lunch.",
    map: "The Phulbari gate of the Nagarjun forest above Balaju, a short walk from the climbing cliffs. Tap the pin to see the site.",
  },
  meta: {
    title: "Rock Climbing in Kathmandu: Nagarjun Day Trip | Big Sky Treks",
    description: "Guided top-rope rock climbing in the Nagarjun forest, 20 minutes from Thamel, with an instructor, all equipment, park entry and lunch. Beginners welcome.",
    keywords:
      "rock climbing in Kathmandu,rock climbing Nepal,Nagarjun rock climbing,climbing near Kathmandu,outdoor climbing Kathmandu,beginner rock climbing Nepal,Hattiban climbing",
    tags: "Outdoor Activity,Rock Climbing,Kathmandu Valley",
  },
};

// ── Mountain Biking ─────────────────────────────────────────────────────────

const biking: Activity = {
  title: "Mountain Biking in Kathmandu",
  slug: "mountain-biking-in-kathmandu",
  difficulty: "moderate",
  bestTime: "Oct-May",
  departureDay: "tuesday",
  maxGroupSize: 12,
  stops: [NAGARKOT, TELKOT, CHANGU_NARAYAN, BHAKTAPUR],
  site: NAGARKOT,
  hasRoute: true,
  dayTitle: "Drive to Nagarkot (1,950 m), Ride via Telkot (1,525 m) and Changu Narayan (1,541 m) Down to Bhaktapur (1,400 m)",
  paras: [
    "Pick-up from your hotel at 7:30 am with the bikes loaded on the vehicle, and the drive east through Bhaktapur and up the winding road to <strong>Nagarkot</strong>, an hour and a quarter to an hour and a half. At the top your guide fits the bikes, sets the saddle heights and runs a short skills check on a quiet lane before you set off.",
    "The ride heads west off the ridge on dirt roads and village tracks, mostly downhill, past terraced fields and farmhouses, with the Himalaya behind you on a clear morning, to the tea shops at <strong>Telkot</strong>. From there a rolling track follows the ridge to <strong>Changu Narayan</strong>, the oldest temple in the Kathmandu Valley, where you lock the bikes, visit the temple and stop for lunch.",
    "After lunch comes a fast descent on the paved road off the Changu ridge to the edge of <strong>Bhaktapur</strong>, where the bikes go back on the vehicle and you walk into the old town for an hour around Durbar Square, Taumadhi and the five-tiered Nyatapola temple. The drive back to Kathmandu takes 45 minutes to an hour, and you are at your hotel by about 5 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["7:30 am", "Pick-up from your hotel, with the bikes on the vehicle."],
    ["9:00 am", "Arrive at Nagarkot: bike fitting and a skills check."],
    ["9:30 am", "Ride down the ridge to Telkot."],
    ["11:00 am", "Ride on along the ridge to Changu Narayan."],
    ["12:00 pm", "Visit the temple and lunch at Changu Narayan."],
    ["1:30 pm", "Descend to Bhaktapur and walk around the old town."],
    ["4:00 pm", "Drive back to Kathmandu, at your hotel by about 5 pm."],
  ],
  pricing: [["1-1", 165], ["2-5", 120], ["6-15", 105], ["16-100", 100]],
  overview: [
    "<strong>Mountain biking in Kathmandu</strong> is at its best on the eastern rim of the valley. This day starts at Nagarkot, the hill station at 1,950 m, and rides west along the ridge on dirt roads and village tracks via Telkot to <strong>Changu Narayan</strong>, the valley's oldest temple, then drops down to <strong>Bhaktapur</strong>. It is about 20 km, far more down than up, with views of the Himalaya at the start on a clear morning.",
    "You do not need to be an expert, but you should be happy riding on loose gravel and dirt. We bring front-suspension bikes in your size with helmets and gloves, a guide rides with you, and the vehicle meets the group along the way. The entry tickets for Changu Narayan and Bhaktapur, lunch and an hour in Bhaktapur's old town are included.",
  ],
  highlights: [
    ["Ride Down from Nagarkot", "Start at 1,950 m on the valley rim and ride mostly downhill to Bhaktapur."],
    ["Village Tracks and Terraces", "Dirt roads through farmland and Newar villages, away from the main roads."],
    ["Changu Narayan Temple", "Lunch at the oldest temple in the Kathmandu Valley, a UNESCO World Heritage monument."],
    ["Bhaktapur Old Town", "An hour on foot around Durbar Square and the Nyatapola temple to finish."],
    ["Bikes and Support", "Front-suspension bikes in your size, a riding guide and a vehicle that meets the group."],
  ],
  facts: [
    ["Start", "Nagarkot (1,950 m), 1¼ to 1½ hours' drive from Thamel with the bikes"],
    ["Finish", "Bhaktapur (1,400 m), 45 minutes to an hour back to Thamel"],
    ["Distance", "About 20 km by bike"],
    ["Climb and Descent", "About 260 m up and 810 m down"],
    ["Riding Time", "3 to 4 hours, plus the temple, lunch and Bhaktapur"],
    ["Surface", "Dirt roads and village tracks to Changu Narayan, then a paved road down to Bhaktapur, with a few short, steep pushes"],
    ["Bikes", "Front-suspension mountain bikes in your size, with a helmet and gloves"],
    ["Entry Fees and Tickets", "Changu Narayan temple and Bhaktapur city tickets, included"],
    ["Group Departure", "Every Tuesday, or as a private ride on any day"],
  ],
  sections: [
    {
      heading: "The Ride and Difficulty",
      paras: [
        "Most of the ride is downhill or rolling, but not all of it. The longest climb is the stretch from Telkot up onto the Changu Narayan ridge, and there are short, steep rises elsewhere where you may prefer to push. The surface to Changu Narayan is mostly dirt and gravel, rutted in places after rain, and the last descent to Bhaktapur is on a paved road.",
        "It suits anyone who rides a bike regularly and is comfortable on loose ground, including teenagers who ride confidently. No technical singletrack is involved. If anyone tires, the vehicle meets the group at Telkot and Changu Narayan, so they can ride a section in it.",
      ],
    },
    {
      heading: "The Bikes and Safety",
      paras: [
        "We bring front-suspension mountain bikes in your size, checked before the ride, with a helmet and gloves for everyone. Helmets are worn at all times on the bike. Your guide rides at the front, carries tools and spares and fixes punctures and small problems on the way.",
        "Village tracks are shared with people, buffalo, motorbikes and the occasional bus, so ride at a speed that lets you stop, and keep left. Tell us if you would rather bring your own pedals, saddle or helmet.",
      ],
    },
    {
      heading: "Changu Narayan and Bhaktapur",
      paras: [
        "Changu Narayan is the oldest temple in the Kathmandu Valley, dedicated to Vishnu and set on a ridge above the valley floor. Its stone inscription dates from the fifth century, and the temple and its carvings are part of the Kathmandu Valley UNESCO World Heritage Site.",
        "Bhaktapur is the best preserved of the valley's three royal cities. The bikes stay on the vehicle at the edge of the old town and you walk in, past potters at work and the brick temples of Durbar Square and Taumadhi, where the five-tiered Nyatapola temple stands. Leave time for a cup of the town's famous juju dhau, the sweet yoghurt.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear padded cycling shorts or comfortable trousers, closed shoes with a grippy sole, and layers: it is cool at Nagarkot in the morning and warm by the time you reach Bhaktapur. Sunglasses keep the dust out of your eyes.",
        "Bring a rain jacket from June to September, sunscreen, a daypack with a water bottle, and clothes that cover shoulders and knees for the temples.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private vehicle with the bikes from your hotel to Nagarkot, meeting the group along the ride where the road allows, and from Bhaktapur back to your hotel."],
    ["Mountain Bike", "A front-suspension mountain bike in your size, checked before the ride, with a helmet, gloves and a repair kit."],
    ["Entry Fees and Tickets", "The Changu Narayan temple and Bhaktapur city tickets, paid by your guide on the day."],
    ["Lunch", "Lunch at a local restaurant at Changu Narayan."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner, and anything you buy in Bhaktapur."],
    ["Travel Insurance", "Travel insurance that covers cycling. It is not compulsory for a day ride, but we recommend it."],
    ["Personal Gear", "Riding clothes, closed shoes and sunglasses, and your own pedals or helmet if you prefer them."],
  ],
  addons: [
    { title: "Second Guide", description: "A second riding guide so a mixed group can split into a faster and a slower group.", unit: "guide", pricePerUnit: 35 },
  ],
  faqs: [
    {
      question: "How fit do I need to be?",
      answer: "Reasonably fit and used to riding a bike. The ride is about 20 km and mostly downhill, but there are climbs, the longest from Telkot up to the Changu Narayan ridge. If you tire, the vehicle meets the group at Telkot and Changu Narayan.",
    },
    {
      question: "Is it mostly downhill?",
      answer: "Mostly. You start at Nagarkot at 1,950 m and finish at Bhaktapur at 1,400 m, with about 810 m of descent and 260 m of climbing over the day.",
    },
    {
      question: "Do I need mountain biking experience?",
      answer: "No technical skills are needed, as there is no singletrack. You should be comfortable riding on dirt and loose gravel and using your brakes on descents. Your guide runs a short skills check at Nagarkot before you set off.",
    },
    {
      question: "Can I bring my own bike?",
      answer: "Yes. Tell us when you book and we will carry it on the vehicle with the others. Make sure it is in good order, with tyres and brakes suited to dirt roads.",
    },
    {
      question: "Is it suitable for children?",
      answer: "Teenagers who ride confidently on loose ground enjoy it. Tell us their heights when you book so we can bring bikes that fit; for younger children we can suggest a shorter, easier ride.",
    },
  ],
  similar: ["rock-climbing-in-kathmandu", "zipline-adventure-near-kathmandu", "paragliding-in-kathmandu", "nagarkot-changu-narayan-2-day-hike"],
  sectionText: {
    itinerary: "A day's mountain bike ride from Nagarkot via Telkot and Changu Narayan down to Bhaktapur, about 20 km on dirt roads and village tracks, with bikes, lunch and entry tickets.",
    map: "The ride from Nagarkot via Telkot and Changu Narayan to Bhaktapur, traced on OpenStreetMap tracks and roads a bike can ride. Tap a numbered pin to see the stop.",
  },
  meta: {
    title: "Mountain Biking in Kathmandu: Nagarkot to Bhaktapur | Big Sky Treks",
    description: "Ride 20 km from Nagarkot via Changu Narayan down to Bhaktapur on dirt roads and village tracks, with bikes, a riding guide, lunch and entry tickets.",
    keywords:
      "mountain biking in Kathmandu,mountain biking Nepal,Nagarkot mountain bike,Kathmandu valley cycling,mountain bike day tour Kathmandu,Changu Narayan bike ride,Bhaktapur cycling",
    tags: "Outdoor Activity,Mountain Biking,Kathmandu Valley",
  },
};

// ── Zipline Adventure ───────────────────────────────────────────────────────

const zipline: Activity = {
  title: "Zipline Adventure near Kathmandu",
  slug: "zipline-adventure-near-kathmandu",
  difficulty: "easy",
  bestTime: "Sep-Jun",
  departureDay: "wednesday",
  maxGroupSize: 16,
  stops: [DHULIKHEL_ZIPLINE],
  site: DHULIKHEL_ZIPLINE,
  dayTitle: "Drive to the Dhulikhel Zipline (1,330 m), Ride the 1.1 km Line and Lunch in Dhulikhel",
  paras: [
    "Pick-up from your hotel at 8 am and the drive east out of the valley on the <strong>Araniko Highway</strong> through Banepa to <strong>Dhulikhel</strong>, about 35 km and an hour to an hour and a half. The zipline is on the hillside below the town, at Thakle Danda.",
    "At the top station the crew weighs you, fits your harness, helmet and gloves and explains the ride and the landing. Then you clip on to the steel cable and go: the line runs about <strong>1.1 km</strong> down the hillside with a drop of around 100 m, and depending on your weight the ride takes roughly one to two minutes, at speeds the operator puts at 60 to over 100 km/h. You can ride seated in the classic harness, or face-down and head first in the superman harness.",
    "The crew brings you back up from the landing near Khawa. Lunch is at a restaurant in Dhulikhel, an old Newar trading town with one of the widest Himalayan views near Kathmandu on a clear day, before the drive back to your hotel by about 2:30 pm.",
  ],
  meals: "Lunch",
  schedule: [
    ["8:00 am", "Pick-up from your hotel in Kathmandu."],
    ["9:30 am", "Arrive at the zipline: weigh-in, harness and briefing."],
    ["10:00 am", "Your ride down the line, then the transfer back up from the landing."],
    ["11:30 am", "Lunch in Dhulikhel, with the mountain view on a clear day."],
    ["1:00 pm", "Drive back to Kathmandu."],
    ["2:30 pm", "Back at your hotel."],
  ],
  pricing: [["1-1", 130], ["2-5", 95], ["6-15", 80], ["16-100", 75]],
  overview: [
    "The <strong>zipline near Kathmandu</strong> at Dhulikhel runs about <strong>1.1 km</strong> down the hillside below the town, with a drop of around 100 m, an hour or so from the city on the Araniko Highway. You ride in a harness on a steel cable, seated or face-down in the superman harness, at speeds the operator puts at 60 to over 100 km/h depending on your weight.",
    "It is a half day that suits almost anyone. No fitness or experience is needed, children from about seven can ride, and it pairs well with lunch in Dhulikhel, an old Newar trading town with a sweeping view of the Himalaya. We drive you there and back with a guide, so you are at your hotel by mid-afternoon.",
  ],
  highlights: [
    ["A 1.1 km Line", "One of the longest ziplines near Kathmandu, running down the hillside below Dhulikhel."],
    ["Superman Option", "Ride face-down and head first in the superman harness, or sit in the classic one."],
    ["Easy for Everyone", "No fitness or experience needed, with riders from about seven years old."],
    ["Lunch in Dhulikhel", "A Newar hill town with a view of the Himalaya from Langtang to Gaurishankar on clear days."],
    ["Half a Day", "Back at your hotel by mid-afternoon, with private transport and a guide."],
  ],
  facts: [
    ["Where", "Thakle Danda below Dhulikhel, Kavre, landing near Khawa"],
    ["Drive from Kathmandu", "About 35 km, 1 to 1½ hours each way"],
    ["Line Length", "About 1.1 km"],
    ["Drop", "About 100 m from the top station to the bottom"],
    ["Ride Time", "Roughly one to two minutes, depending on your weight and the wind"],
    ["Ride Styles", "Classic (seated), superman (face-down) or couple"],
    ["Limits", "Riders from about 7 years old and 30 to 125 kg; the crew has the final say"],
    ["Group Departure", "Every Wednesday, or as a private trip on any day"],
  ],
  sections: [
    {
      heading: "The Ride",
      paras: [
        "Ziplining needs no skill: once you are clipped on, gravity does the work. You leave the top station at Thakle Danda, pick up speed over the terraces and slow down towards the landing, where the crew unclips you. The operator gives speeds of 60 to over 100 km/h, faster for heavier riders and in a tail wind, and the ride lasts about one to two minutes.",
        "In the classic harness you sit upright, as in a swing. In the superman harness you lie face-down and fly head first, which feels much faster. Couples can ride together on the same line.",
      ],
    },
    {
      heading: "Who Can Ride",
      paras: [
        "Riders from about seven years old and between about 30 and 125 kg can go; the crew weighs everyone and has the final say. A fear of heights is less of a problem than you might think, because you are moving and seated, and most nervous riders are glad they went.",
        "Do not ride if you have a heart condition, high blood pressure, back or neck problems, a recent injury or operation, or if you are pregnant, and tell us about any medical condition when you book.",
      ],
    },
    {
      heading: "Make a Day of It in Dhulikhel",
      paras: [
        "Dhulikhel is an old Newar town on the trade route to Tibet, with brick houses, temples and one of the broadest views of the Himalaya near Kathmandu, from Langtang to Gaurishankar on a clear day. Lunch is in the town after the ride.",
        "With more time, add a walk: the Dhulikhel to Namobuddha day hike starts here and follows the ridge to one of the holiest Buddhist sites in Nepal. Ask us and we will plan the zipline and the hike as one full day.",
      ],
    },
    {
      heading: "What to Wear and Bring",
      paras: [
        "Wear closed shoes, trousers or shorts you can sit in comfortably, and tie long hair back. Glasses need a strap. Leave loose items with your guide, as anything that falls from the line is gone.",
        "Bring a light jacket for the breeze on the line, sunscreen and a water bottle, plus some cash if you want to buy the operator's photos or video.",
      ],
    },
  ],
  inclusions: [
    ["Transport", "A private car, jeep or van from your hotel to the zipline at Dhulikhel and back."],
    ["Zipline Ride", "One classic ride with the harness, helmet, gloves, briefing and the transfer back up from the landing."],
    ["Lunch", "Lunch at a restaurant in Dhulikhel."],
  ],
  exclusions: [
    ["Other Meals", "Breakfast and dinner, and snacks."],
    ["Photos and Video", "Photos and video of your ride, sold by the operator."],
    ["Travel Insurance", "Travel insurance that covers adventure activities. It is not compulsory for a zipline ride, but we recommend it."],
  ],
  addons: [
    { title: "Superman Ride Upgrade", description: "Ride face-down and head first in the superman harness instead of seated.", unit: "person", pricePerUnit: 10 },
    { title: "Second Ride", description: "Another ride down the line the same morning, classic or superman.", unit: "person", pricePerUnit: 35 },
  ],
  faqs: [
    {
      question: "How fast is the zipline?",
      answer: "The operator gives speeds of 60 to over 100 km/h. Heavier riders and riders with a tail wind go faster, and the superman harness feels quicker than the classic seat. The ride down the 1.1 km line lasts roughly one to two minutes.",
    },
    {
      question: "What is the difference between the classic and superman rides?",
      answer: "In the classic harness you sit upright, as in a swing. In the superman harness you lie face-down and fly head first, arms out if you like. The classic ride is included and the superman ride is a small upgrade.",
    },
    {
      question: "Can children ride?",
      answer: "Yes, from about seven years old and 30 kg. Younger or lighter children cannot ride, as the harness has to fit properly. Tell us their ages and weights when you book.",
    },
    {
      question: "I am afraid of heights. Will I manage?",
      answer: "Many nervous riders do. You are seated and moving, not looking down from a ledge, and the crew clips and checks everything for you. If you change your mind at the top, you do not have to go.",
    },
    {
      question: "Can I combine it with a hike?",
      answer: "Yes. The Dhulikhel to Namobuddha day hike starts in the same town, so the zipline in the morning and the walk to Namobuddha in the afternoon make a full day. Ask us to plan them together.",
    },
  ],
  similar: ["paragliding-in-kathmandu", "bungee-jumping-near-kathmandu", "mountain-biking-in-kathmandu", "dhulikhel-to-namobuddha-day-hike"],
  sectionText: {
    itinerary: "A half day from Kathmandu to ride the 1.1 km zipline below Dhulikhel, with lunch in the town and private transport both ways.",
    map: "The Dhulikhel zipline on the hillside below Dhulikhel in Kavre, about 35 km east of Kathmandu. Tap the pin to see the site.",
  },
  meta: {
    title: "Zipline Adventure near Kathmandu: Dhulikhel 1.1 km | Big Sky Treks",
    description: "Ride the 1.1 km zipline below Dhulikhel, seated or superman-style, a half day from Kathmandu with private transport, a guide and lunch in Dhulikhel.",
    keywords:
      "zipline near Kathmandu,zipline in Nepal,Dhulikhel zipline,zip line Kathmandu,superman zipline Nepal,zipline adventure Kathmandu,things to do near Kathmandu",
    tags: "Outdoor Activity,Zipline,Dhulikhel",
  },
};

export const ACTIVITIES: Activity[] = [bungee, rafting, paragliding, climbing, biking, zipline];
