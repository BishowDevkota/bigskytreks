import type { Stop, TourPackage } from "./types";

/**
 * Pokhara Kathmandu Chitwan Tour: a seven-day loop from the Sunauli–Belahiya
 * border with India. In by road to Pokhara, across to Kathmandu by air, down to
 * Chitwan by road and back to the border on the last day.
 *
 * Coordinates for the border and Sauraha were looked up in OpenStreetMap
 * (Nominatim) on 2026-11-05; Pokhara and Kathmandu reuse the pins the trek
 * pages use, so every page drops the same marker on the same spot. Road
 * distances are OSRM figures rounded; drive times are realistic Nepali-road
 * times, not OSRM's (which are about half).
 */

const BORDER: Stop = {
  name: "Sunauli Border",
  label: "Sunauli–Belahiya Border",
  elevation: 100,
  lat: 27.47874,
  lng: 83.46682,
  placeDescription: "The main India–Nepal border crossing on the road from Gorakhpur, where the tour begins and ends.",
};

const POKHARA: Stop = {
  name: "Pokhara",
  label: "Pokhara (Lakeside)",
  elevation: 822,
  lat: 28.21084,
  lng: 83.96065,
  placeDescription: "Lakeside hotel on Phewa Lake, the base for the Sarangkot sunrise and the city sights.",
};

const KATHMANDU: Stop = {
  name: "Kathmandu",
  label: "Kathmandu (Thamel)",
  elevation: 1400,
  lat: 27.71734,
  lng: 85.3104,
  placeDescription: "Hotel in Thamel, close to the old city and the valley's heritage sites.",
};

const CHITWAN: Stop = {
  name: "Chitwan",
  label: "Sauraha, Chitwan",
  elevation: 150,
  lat: 27.58016,
  lng: 84.50231,
  placeDescription: "Jungle resort in Sauraha, on the Rapti River at the edge of Chitwan National Park.",
};

/** Viewpoint named in a day title; not an overnight stop, so no map pin. */
const SARANGKOT = { name: "Sarangkot", elevation: 1592 };

const POKHARA_HOTEL = "Hotel in Lakeside, Pokhara";
const KATHMANDU_HOTEL = "Hotel in Thamel, Kathmandu";
const CHITWAN_RESORT = "Jungle resort in Sauraha, Chitwan";

const PKR = "big-sky-treks/pokhara-city-tour/";
const KTM = "big-sky-treks/kathmandu-city-tour/";
const NGK = "big-sky-treks/kathmandu-nagarkot-tour/";
const CTW = "big-sky-treks/chitwan-tour/";

export const pokharaKathmanduChitwanTour: TourPackage = {
  title: "Pokhara Kathmandu Chitwan Tour",
  slug: "pokhara-kathmandu-chitwan-tour",
  difficulty: "easy",
  bestTime: "Oct-Apr",
  fixedDepartureDay: "saturday",
  maxGroupSize: 20,
  heroImage: `${PKR}1776858086849-pokhara-city-tour-hero`,
  start: BORDER,
  titlePlaces: [BORDER, POKHARA, KATHMANDU, CHITWAN, SARANGKOT],

  /**
   * Per person, twin sharing. Bands follow the vehicle a group fits in: a car
   * for one to three, a jeep or van for four to six, a larger van up to twelve
   * and a coach beyond. Placeholder figures costed from the inclusions — review
   * before relying on them.
   */
  pricing: [
    ["1-1", 1250],
    ["2-3", 800],
    ["4-6", 675],
    ["7-12", 600],
    ["13-100", 550],
  ],

  days: [
    {
      title: "Arrival in Pokhara (822 m) – Drive from Sunauli Border (185 km, 7–8 Hours)",
      ends: POKHARA,
      stay: POKHARA_HOTEL,
      paras: [
        "Your tour begins at the <strong>Sunauli–Belahiya border</strong>, where our representative meets you on the Nepal side with your private vehicle and driver. Indian citizens need no visa, just a passport or voter ID card, which you will also need for the domestic flight on day 3. Travellers of other nationalities stop at the Nepal immigration office in Belahiya for a tourist visa on arrival, and we help with the formalities.",
        "From the border we drive north through Bhairahawa to Butwal, where the flat Terai ends abruptly against the first ridge of the hills. The <strong>Siddhartha Highway</strong> then winds up through forest past the old hill town of <strong>Tansen</strong>, drops to cross the Kali Gandaki at Ramdi and climbs again through the terraced farmland of Syangja, with a lunch stop on the way. On a clear afternoon the first views of Machhapuchhre and the Annapurnas appear as the road nears Pokhara.",
        "Check in at your hotel in <strong>Lakeside</strong>, Pokhara's hotel and restaurant district along the eastern shore of Phewa Lake, and stretch your legs with an easy evening walk along the lake front after the long day on the road. Your guide runs through tomorrow's plan before dinner. Overnight in Pokhara.",
      ],
    },
    {
      title: "Explore Pokhara – Sunrise at Sarangkot (1,592 m), Phewa Lake and World Peace Pagoda",
      ends: POKHARA,
      stay: POKHARA_HOTEL,
      paras: [
        "An early start: we leave Lakeside before dawn for the twenty-minute drive up to <strong>Sarangkot (1,592 m)</strong>, the ridge above the city where the sun comes up over Dhaulagiri, Annapurna South, Machhapuchhre (Fishtail) and the rest of the Annapurna range, with Manaslu far to the east on the clearest mornings. Back at the hotel for breakfast, we then cross town to the <strong>Bindhyabasini Temple</strong>, one of Pokhara's oldest temples, on a hillock above the old bazaar, and the nearby Mahendrapul bridge, where the Seti River runs through a gorge so narrow and deep the water is barely visible.",
        "Late morning is for the sights on the south side of the city: <strong>Davis Falls</strong>, where the outflow of Phewa Lake plunges into an underground channel; the <strong>Gupteshwor Mahadev Cave</strong> across the road, whose Shiva shrine sits deep in the rock beside the falling water; and the <strong>International Mountain Museum</strong>, devoted to the Himalaya, its peoples and the history of mountaineering.",
        "After lunch in Lakeside, a wooden boat takes you across <strong>Phewa Lake</strong> to the island temple of <strong>Tal Barahi</strong>, then on to the far shore for the 45-minute climb through forest to the <strong>World Peace Pagoda</strong> (about 1,100 m), a white Buddhist stupa that looks back over the lake to the city and the Annapurnas. The vehicle can take you up by road instead if you prefer. Stay for the late-afternoon light before returning to Lakeside. Overnight in Pokhara.",
      ],
    },
    {
      title: "Fly from Pokhara (822 m) to Kathmandu (1,400 m) and Visit Swayambhunath (25 Minutes Flight)",
      ends: KATHMANDU,
      stay: KATHMANDU_HOTEL,
      paras: [
        "After breakfast, transfer to <strong>Pokhara International Airport</strong> for the 25-minute flight to Kathmandu. Take a seat on the left-hand side of the plane: the Himalaya runs along the northern horizon for most of the way, from the Annapurnas past Manaslu and Ganesh Himal towards Langtang. If your flight leaves later in the day, there is time for a last walk along the lake first.",
        "Your Kathmandu guide meets you at the domestic terminal of Tribhuvan International Airport and takes you to your hotel in <strong>Thamel</strong>, the lively quarter of narrow lanes, shops and rooftop restaurants on the edge of the old city. In the afternoon we drive to <strong>Swayambhunath</strong>, one of the oldest Buddhist shrines in the valley, crowning a hill on its western side. Its painted Buddha eyes, prayer wheels and resident monkeys, which give it the nickname Monkey Temple, are part of the Kathmandu Valley UNESCO World Heritage Site, and its terrace gives the best view over the whole city.",
        "Return to Thamel for the evening. Dinner is your choice of the neighbourhood's restaurants, which serve everything from Newari set meals to North and South Indian thalis. Overnight in Kathmandu.",
      ],
    },
    {
      title: "Explore Kathmandu – Durbar Square, Boudhanath and Pashupatinath Evening Aarti",
      ends: KATHMANDU,
      stay: KATHMANDU_HOTEL,
      paras: [
        "A full day with your guide among the city's great monuments, all part of the Kathmandu Valley UNESCO World Heritage Site. We start at <strong>Kathmandu Durbar Square</strong>, the old royal palace square: the Hanuman Dhoka palace, the pagoda temples of Taleju and Jagannath, the fierce Kal Bhairav statue, and the <strong>Kumari Ghar</strong>, home of the Kumari, the young girl worshipped as a living goddess, who sometimes appears at her courtyard window.",
        "From there we cross the city to <strong>Boudhanath</strong>, one of the largest stupas in the world and the centre of Tibetan Buddhist life in Nepal. Walk the circuit around the dome clockwise with the pilgrims and monks, turn the prayer wheels and visit one of the monasteries around the square, then have lunch at a rooftop restaurant looking over the stupa.",
        "In the late afternoon we go to <strong>Pashupatinath</strong> on the Bagmati River, Nepal's holiest Hindu temple and one of the most important Shiva shrines in South Asia. Hindu visitors may enter the main temple for darshan; others look across to it from the terraces above the cremation ghats on the east bank. At dusk we stay for the <strong>evening aarti</strong>, the ceremony of lamps, bells and chanting held on the ghats every day, before driving back to Thamel. Overnight in Kathmandu.",
      ],
    },
    {
      title: "Drive from Kathmandu (1,400 m) to Chitwan (150 m) and Tharu Village Walk (155 km, 5–6 Hours)",
      ends: CHITWAN,
      stay: CHITWAN_RESORT,
      paras: [
        "An early start after breakfast to get out of the valley ahead of the traffic. The <strong>Prithvi Highway</strong> climbs over the valley rim at Nagdhunga and drops into the gorge of the <strong>Trishuli River</strong>, which it follows for most of the morning past rafting camps, fruit stalls and the cable-car station for Manakamana at Kurintar. At Mugling the road turns south and follows the river down through the last of the hills to Narayangadh and the plains.",
        "We reach <strong>Sauraha</strong>, the village on the north bank of the Rapti River at the edge of Chitwan National Park, around lunchtime. Your naturalist guide meets you at the resort and runs through the next two days over lunch; from here until breakfast on the last day, all meals are included.",
        "In the afternoon, walk through the <strong>Tharu villages</strong> around Sauraha, with their mud-walled houses painted in ochre and white, rice fields and buffalo carts, and learn the story of the Tharu, the indigenous people who farmed these malarial forests long before anyone else could live here. Watch the sun set over the Rapti from the riverbank, then return to the resort for a <strong>Tharu cultural dance</strong> show, including the famous stick dance. Overnight in Chitwan.",
      ],
    },
    {
      title: "Explore Chitwan – Canoe Ride, Jungle Walk and Jeep Safari",
      ends: CHITWAN,
      stay: CHITWAN_RESORT,
      paras: [
        "<strong>Chitwan National Park</strong>, Nepal's first national park and a UNESCO World Heritage Site, protects nearly a thousand square kilometres of sal forest, grassland and river, home to the greater one-horned rhinoceros, the Bengal tiger, sloth bears, leopards, four species of deer and more than 500 species of birds. The day begins at first light with a <strong>dugout canoe</strong> ride down the Rapti, gliding past mugger crocodiles basking on the sandbanks and kingfishers, storks and herons in the morning mist.",
        "The canoe drops you downstream for a <strong>guided jungle walk</strong> with your naturalist, reading tracks and learning the plants of the forest, ending at the <strong>Elephant Breeding Centre</strong>, where the park raises the elephants it uses for anti-poaching patrols. Back to the resort for lunch and a rest through the heat of the day.",
        "In the afternoon a <strong>jeep safari</strong> heads deep into the park along its forest tracks and through the grasslands. It is the best way to cover ground and the likeliest time to find rhinos grazing, herds of spotted deer and wild boar; sloth bears, leopards and tigers are rarely seen but always possible. Return to Sauraha at dusk for dinner and your last evening in the jungle. Overnight in Chitwan.",
      ],
    },
    {
      title: "Departure from Chitwan – Drive to Sunauli Border (150 km, 4–5 Hours)",
      ends: BORDER,
      stay: null,
      paras: [
        "Early risers can join a <strong>bird-watching walk</strong> along the Rapti at dawn, the best hour for the hornbills, peafowl and parakeets of the riverside forest. After breakfast we check out and leave Chitwan.",
        "The drive west follows the <strong>East–West Highway</strong>: across the Narayani at Gaindakot, through the farming towns of Nawalparasi and along the forested foot of the hills to Butwal, then south through Bhairahawa to the border at Belahiya. The road is flat and fast by Nepali standards, and we arrive in the early afternoon.",
        "Your guide helps with any formalities on the Nepal side (travellers of other nationalities have their passport stamped out at the Belahiya immigration office) and sees you to the crossing into <strong>Sunauli</strong> on the Indian side, where the tour ends. With time to spare, <strong>Lumbini</strong>, the birthplace of the Buddha, is only 22 km from Bhairahawa and can be added on the way as a half-day visit.",
      ],
    },
  ],

  overview: [
    "The <strong>Pokhara Kathmandu Chitwan Tour</strong> is a seven-day loop through Nepal's three most-visited destinations, beginning and ending at the <strong>Sunauli border</strong> with India. It starts with the drive over the hills to Pokhara, where you watch the sun rise over the Annapurnas from Sarangkot and cross Phewa Lake by boat; flies along the Himalaya to Kathmandu for the stupas, temples and palace squares of the capital; and finishes on the plains in <strong>Chitwan National Park</strong>, among rhinos, crocodiles and Tharu villages, a short drive from the border.",
    "Because the route is a loop (in by the Siddhartha Highway, across by air, out by the Prithvi and East–West highways), it never doubles back, and the 25-minute flight saves a full day on the road. Every road journey is in a private vehicle, the sightseeing is led by licensed guides, and the pace is easy throughout, which makes this a good first trip to Nepal for families, couples and groups travelling from India.",
  ],

  highlights: [
    ["Sarangkot Sunrise", "Dawn over Dhaulagiri, the Annapurnas and Machhapuchhre from the ridge above Pokhara."],
    ["Phewa Lake", "A boat ride to the Tal Barahi island temple and the climb to the World Peace Pagoda."],
    ["Mountain Flight", "The 25-minute flight from Pokhara to Kathmandu along the Himalaya, saving a day on the road."],
    ["Kathmandu Heritage Sites", "Swayambhunath, Kathmandu Durbar Square, Boudhanath and the evening aarti at Pashupatinath."],
    ["Chitwan National Park", "Rhinos from a jeep, crocodiles from a dugout canoe, and the villages and dances of the Tharu people."],
  ],

  sections: [
    {
      heading: "Crossing at Sunauli: Documents and Money",
      paras: [
        "<strong>Indian citizens</strong> don't need a visa for Nepal, but should carry a valid <strong>Indian passport or Election Commission voter ID card</strong>: you will be asked for it at hotel check-in and at the airport for the Pokhara–Kathmandu flight. Children should travel with their own identity document too.",
        "<strong>Other nationalities</strong> get a Nepal tourist visa on arrival at the Belahiya immigration office, just inside the border. Bring your passport, a passport photo and the fee in cash (US dollars are simplest). If you are returning to India at the end of the tour, check that your Indian visa allows a second entry by land at Sunauli; not every visa type does.",
        "<strong>Money:</strong> the Nepali rupee is pegged to the Indian rupee at 1.6 to 1. Indian rupees are accepted in many shops and hotels near the border, there are ATMs in Bhairahawa, Pokhara, Kathmandu and Sauraha, and most hotels take cards. <strong>Vehicles:</strong> we collect you at Belahiya, so there is no need to bring a car across from India; Indian vehicles need a daily customs permit (bhansar) to enter Nepal.",
      ],
    },
    {
      heading: "Best Time for the Pokhara Kathmandu Chitwan Tour",
      paras: [
        "<strong>October to April</strong> is the season. October and November bring the clearest mountain views from Sarangkot and the flight, comfortable days in all three places and the Dashain and Tihar festivals, which are also the busiest weeks of the year, so book early. December to February is clear and cool: Kathmandu mornings are close to freezing, and the Terai around Chitwan and Sunauli wakes to thick fog that usually lifts by late morning.",
        "March and April are warm, and wildlife viewing in Chitwan is at its best once the tall grass has been cut back in late winter, though a spring haze often softens the mountain views. From May the plains are very hot, and the <strong>monsoon</strong> (June to September) brings green landscapes and fewer visitors but clouded mountains, occasional flight delays and landslides on the hill roads. In Chitwan, jeep safaris may be shortened when the tracks flood.",
      ],
    },
    {
      heading: "Hotels, Meals and Getting Around",
      paras: [
        "In Pokhara you stay at a 3-star hotel in <strong>Lakeside</strong>, a short walk from Phewa Lake, and in Kathmandu at a 3-star hotel in <strong>Thamel</strong>, close to the old city. In Chitwan your base is a jungle resort in <strong>Sauraha</strong>, a short walk from the Rapti and the park boundary. All rooms are twin-sharing with private bathrooms, and single rooms are available at a supplement.",
        "Breakfast is included at the city hotels and all meals in Chitwan. For lunch and dinner in Pokhara and Kathmandu you choose from the cities' many restaurants, which include Indian and pure-vegetarian kitchens.",
        "Every road journey is in a private vehicle reserved for your party: a car for one to three travellers, a jeep or van for larger families and a coach for big groups. The Pokhara–Kathmandu leg is a scheduled domestic flight. Airlines generally allow around 20 kg of checked luggage plus a small cabin bag, and charge for excess baggage by the kilogram.",
      ],
    },
    {
      heading: "How the Route Works",
      paras: [
        "The tour is a loop, so nothing is driven twice. Day 1 climbs from the border into the hills on the <strong>Siddhartha Highway</strong> (about 185 km, 7–8 hours with stops). Day 3 replaces the 200 km road between Pokhara and Kathmandu with a 25-minute flight. Day 5 follows the <strong>Prithvi Highway</strong> down the Trishuli valley to Chitwan (about 155 km, 5–6 hours), and day 7 runs west along the flat <strong>East–West Highway</strong> back to the border (about 150 km, 4–5 hours).",
        "The two long drives are the price of starting at Sunauli, and the Siddhartha Highway in particular is narrow and winding through the hills. Take a travel-sickness tablet if you are prone to it; we stop every couple of hours for tea and a stretch. In return, the pace in between is gentle: the only real walking is the climb to the World Peace Pagoda and the jungle walk in Chitwan, both at an easy pace.",
      ],
    },
  ],

  inclusions: [
    ["Border Pickup & Drop", "Meet and greet at the Sunauli–Belahiya border on day 1 and drop-off at the border on day 7, with help through the formalities on the Nepal side."],
    ["Transport", "Private vehicle with driver for every road journey: Sunauli to Pokhara, the Pokhara sightseeing and airport transfer, the Kathmandu airport pickup and sightseeing, Kathmandu to Chitwan and Chitwan to Sunauli."],
    ["Domestic Flight", "Pokhara to Kathmandu flight ticket with airport taxes."],
    ["Accommodation", "Six nights: two at a 3-star hotel in Lakeside, Pokhara, two at a 3-star hotel in Thamel, Kathmandu, and two at a jungle resort in Sauraha, Chitwan, in twin-sharing rooms with private bathrooms."],
    ["Meals", "Breakfast at the Pokhara and Kathmandu hotels, and full board in Chitwan from lunch on day 5 to breakfast on day 7."],
    ["Guides", "Licensed English-speaking city guides for the Pokhara and Kathmandu sightseeing (Hindi-speaking on request), and a naturalist guide for all the Chitwan activities."],
    ["Phewa Lake Boat", "Boat across Phewa Lake to the Tal Barahi Temple and the World Peace Pagoda trail."],
    ["Jungle Activities", "Tharu village walk, Tharu cultural dance, dugout canoe ride on the Rapti River, guided jungle walk, Elephant Breeding Centre visit and jeep safari in Chitwan National Park."],
    ["Entrance Fees", "All monument, temple, museum and cave entrance fees on the itinerary, and the Chitwan National Park entry permit."],
    ["Taxes", "Official paperwork, service charges and government taxes."],
  ],

  exclusions: [
    ["Travel to Sunauli", "Your travel to and from the Sunauli border on the Indian side, and any hotel night there before or after the tour."],
    ["Nepal Visa", "Not needed by Indian citizens. Other nationalities can get a tourist visa on arrival at the Belahiya immigration office."],
    ["City Meals", "Lunch and dinner in Pokhara and Kathmandu."],
    ["Optional Activities", "Paragliding, the Manakamana cable car and the Lumbini visit (available as add-ons)."],
    ["Hotel Upgrades", "4- and 5-star hotels in Pokhara and Kathmandu or a luxury lodge in Chitwan, available on request at a supplement."],
    ["Travel Insurance", "Recommended to cover medical treatment, trip cancellation and lost luggage."],
    ["Personal Expenses", "Drinks, bottled water, snacks, laundry, phone calls and souvenirs."],
    ["Tips", "Gratuities for guides and drivers."],
    ["Unforeseen Costs", "Extra nights or transport caused by flight cancellations, landslides, road closures or other events beyond our control."],
  ],

  addons: [
    {
      title: "Paragliding From Sarangkot",
      description: "A tandem paragliding flight of 20–30 minutes from Sarangkot with a licensed pilot, landing beside Phewa Lake. Fitted into day 2, or the morning of day 3 if the flight leaves late.",
      unit: "person",
      pricePerUnit: 95,
    },
    {
      title: "Manakamana Cable Car",
      description: "Stop at Kurintar on the drive to Chitwan for the cable car up to the Manakamana temple (1,302 m), one of Nepal's most revered Hindu shrines. Includes the return cable car ticket; adds two to three hours to day 5.",
      unit: "person",
      pricePerUnit: 45,
    },
    {
      title: "Lumbini Visit on Day 7",
      description: "Visit Lumbini, the birthplace of the Buddha, on the way to the border: the Maya Devi Temple, the Ashoka Pillar and the monastic zone, with a local guide and entrance fees. Adds three to four hours; you reach Sunauli in the late afternoon.",
      unit: "person",
      pricePerUnit: 40,
    },
    {
      title: "Extra Night in Pokhara or Kathmandu",
      description: "An extra hotel night with breakfast in Pokhara or Kathmandu, for more time by the lake or in the city.",
      unit: "room",
      pricePerUnit: 100,
    },
  ],

  faqs: [
    {
      question: "How do we get to the Sunauli border, and what time should we arrive?",
      answer: "The nearest major railway station is Gorakhpur Junction, about 95 km and three hours by road from Sunauli, and Gorakhpur Airport has flights from several Indian cities. Buses and taxis run from Gorakhpur to the border throughout the day. Aim to reach Belahiya by about 9 am so the drive to Pokhara finishes in daylight; if that means travelling overnight, consider spending the night before in Bhairahawa, and we can book the hotel for you.",
    },
    {
      question: "Can we drive from Pokhara to Kathmandu instead of flying?",
      answer: "Yes. The road journey is about 200 km and takes six to seven hours by private vehicle along the Prithvi Highway. We re-price the tour without the flight, but you lose the afternoon at Swayambhunath, which we then fit into the sightseeing day.",
    },
    {
      question: "What happens if the Pokhara–Kathmandu flight is delayed or cancelled?",
      answer: "Flights on this route are short and frequent, and most delays are weather holds of an hour or two. If yours is cancelled, we rebook you on the next available flight; if flights are grounded for the day, we drive you to Kathmandu by private vehicle and rearrange the sightseeing so you still see every site.",
    },
    {
      question: "Are we likely to see a rhino or a tiger in Chitwan?",
      answer: "A rhino, very likely: the greater one-horned rhino is seen on most jeep safaris, and sometimes from the riverbank at Sauraha itself. Tigers are a different matter. Chitwan has a healthy population, but they are shy and only a small share of visitors see one. Crocodiles, deer, monkeys and a wide variety of birds are almost guaranteed.",
    },
    {
      question: "Can we add Manakamana, Muktinath or other temples?",
      answer: "Manakamana is an easy add-on: the cable car starts at Kurintar on the Kathmandu–Chitwan road and adds two to three hours to day 5. In Kathmandu, Budhanilkantha and Dakshinkali can be fitted into the sightseeing day. Muktinath needs two extra days from Pokhara, by flight to Jomsom and jeep to the temple; ask us for a quote.",
    },
    {
      question: "Is vegetarian or Jain food available?",
      answer: "Yes. Vegetarian food is easy to find everywhere on the route, both Pokhara and Thamel have pure-vegetarian Indian restaurants, and the Chitwan resort prepares vegetarian and Jain meals if you tell us when you book.",
    },
    {
      question: "Can we upgrade the hotels?",
      answer: "Yes. Pokhara and Kathmandu both have 4- and 5-star hotels, and Sauraha has luxury jungle lodges. Tell us the standard you would like and we will quote the supplement; the rest of the itinerary stays the same.",
    },
    {
      question: "Is this tour suitable for children and older travellers?",
      answer: "Yes, it is one of the easiest tours we run. There is no trekking and no altitude to worry about: the highest point is the Sarangkot viewpoint at 1,592 m, reached by road. The long drives on days 1 and 5 are the hardest part, so bring snacks and entertainment for children. The climb to the World Peace Pagoda can be replaced by a drive to the top.",
    },
    {
      question: "What should we pack?",
      answer: "Light cotton clothing for the day, with a warm layer for the Sarangkot sunrise and winter evenings. For Chitwan, bring clothes in neutral colours such as khaki, green or brown, insect repellent, a hat, sunscreen and comfortable walking shoes. Keep your identity documents in your hand luggage.",
    },
    {
      question: "Can the tour run in reverse, or start from another border?",
      answer: "Yes. It works just as well in reverse (Sunauli to Chitwan, Kathmandu and Pokhara), and it can start from the Raxaul–Birgunj border instead, which is closer for travellers from Bihar, or from Kathmandu airport if you are flying in. The days and prices change slightly; ask us for the adjusted itinerary.",
    },
    {
      question: "Is this a private tour, and can we choose our dates?",
      answer: "Yes. The vehicle, driver and guides are reserved for your party alone. As well as the weekly fixed departure, the tour can start on any date you choose; select custom dates when you book.",
    },
    {
      question: "Do we need travel insurance?",
      answer: "It is not required for this tour, as there is no trekking or high altitude, but we strongly recommend a policy covering medical treatment, trip cancellation and lost luggage, particularly with a domestic flight and long road journeys in the itinerary.",
    },
  ],

  gallery: [
    { id: `${PKR}1776858086849-pokhara-city-tour-hero`, alt: "Colourful wooden rowing boats moored on Phewa Lake", caption: "Painted rowing boats waiting for passengers on the shore of Phewa Lake at Lakeside, Pokhara." },
    { id: `${PKR}1776858119698-pokhara-city-tour-gallery-5`, alt: "Golden statue in front of a view tower, below the Annapurna range", caption: "The viewing tower at Sarangkot, the classic sunrise point above Pokhara, beneath the Annapurna range." },
    { id: `${PKR}1776858107044-pokhara-city-tour-gallery-3`, alt: "Annapurna range glowing pink at dawn, reflected in Phewa Lake with a rowing boat", caption: "Dawn on the Annapurna range, reflected in Phewa Lake with a lone boat on the water." },
    { id: `${PKR}1776858113289-pokhara-city-tour-gallery-4`, alt: "White World Peace Pagoda with a golden Buddha and snow peaks in the distance", caption: "The World Peace Pagoda on the hill above Phewa Lake, facing the Annapurna range." },
    { id: `${PKR}1776858101086-pokhara-city-tour-gallery-2`, alt: "Paraglider soaring above the Pokhara valley, with Machhapuchhre and the Annapurnas behind", caption: "Paragliding over the Pokhara valley from Sarangkot, an optional add-on on this tour." },
    { id: `${KTM}1776757363305-kathmandu-city-tour-gallery-1`, alt: "Tiered pagoda temples of a Durbar Square framed by a carved archway", caption: "Pagoda temples of one of the Kathmandu Valley's royal Durbar Squares, seen through a carved archway." },
    { id: `${KTM}1776757383651-kathmandu-city-tour-hero`, alt: "Boudhanath Stupa with prayer flags under an orange evening sky", caption: "Boudhanath Stupa under the evening sky, the centre of Tibetan Buddhist life in Kathmandu." },
    { id: `${NGK}1776758304914-kathmandu-nagarkot-tour-gallery-5`, alt: "Pashupatinath temple and its riverside buildings on the Bagmati River", caption: "Pashupatinath on the banks of the Bagmati, where the evening aarti ends the Kathmandu sightseeing day." },
    { id: `${CTW}1777132445804-chitwan-tour-gallery-4`, alt: "One-horned rhinoceros resting in water", caption: "A greater one-horned rhinoceros cooling off in the water, the animal Chitwan is best known for." },
    { id: `${CTW}1777132440836-chitwan-tour-hero-image`, alt: "Herd of spotted deer stags with large antlers in tall grass", caption: "Spotted deer, or chital, in the grasslands of Chitwan National Park." },
    { id: `${CTW}1777132451479-chitwan-tour-gallery-5`, alt: "Mahouts riding elephants across a river at sunset", caption: "Elephants and their mahouts crossing the river at sunset on the edge of Chitwan." },
  ],

  similar: ["pokhara-city-tour", "kathmandu-city-tour", "chitwan-tour", "lumbini-tour", "kathmandu-nagarkot-tour"],

  sectionText: {
    itinerary: "Seven days from the Sunauli border to Pokhara, Kathmandu and Chitwan and back, with the drive times, sightseeing and overnight stop for every day.",
    inEx: "Border pickup and drop-off, private transport, the Pokhara–Kathmandu flight, six hotel nights, full board in Chitwan, guided sightseeing, jungle activities and all entrance fees are included. Travel to Sunauli, city lunches and dinners, insurance and personal expenses are not.",
    gallery: "Photos from Pokhara, Kathmandu and Chitwan National Park: the lake and its viewpoints, the temples and stupas of the capital and the wildlife of the Terai.",
    map: "The loop from the Sunauli border to Pokhara, Kathmandu and Chitwan and back, with every overnight stop pinned. Tap a marker for the place and where you stay.",
  },

  meta: {
    title: "Pokhara Kathmandu Chitwan Tour – 7 Days from Sunauli Border",
    description: "7-day tour from the Sunauli border: Sarangkot sunrise in Pokhara, a flight to Kathmandu's heritage sites and a jungle safari in Chitwan National Park.",
    keywords: [
      "Pokhara Kathmandu Chitwan Tour",
      "Pokhara Kathmandu Chitwan tour package",
      "Nepal tour from Sunauli",
      "Sunauli to Pokhara tour",
      "Nepal tour package from India",
      "7 day Nepal tour",
      "Kathmandu sightseeing tour",
      "Pokhara sightseeing tour",
      "Chitwan jungle safari",
    ].join(", "),
    tags: ["Pokhara", "Kathmandu", "Chitwan", "Nepal Tour Packages", "Sunauli Border", "Family Tour"].join(", "),
  },
};
