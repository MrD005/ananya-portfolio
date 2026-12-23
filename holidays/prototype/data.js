/* Sample content only. Prices, timings and availability are made up for the prototype. */
const RATE = 84; // INR per USD, sample rate

// Hotel: name, area, stars, photo, price per room per night, reasons to book
// Sight: name, price per person (SIC), start hour, length in hours, note
// leg: how the traveller reaches this city from the stop before it
const DEST = {
  Dubai: { img: 'burj', air: 'Dubai International Airport', code: 'DXB', fly: 21500, start: 1, stops: [
    { city: 'Dubai', leg: ['Drive', '1 hr 30 min', 900], hotels: [
      ['Park Inn by Radisson Bur Dubai', 'Bur Dubai', 5, 'pool', 5200, ['Near Dubai Marina and Skydive Dubai (within 9 km)', 'Outdoor pool and garden']],
      ['City Max Bur Dubai', 'Bur Dubai', 5, 'dusk', 5650, ['Near the Dubai Mall and The Walk (within 9 km)', 'Rooftop pool, open until late']],
      ['Square Inn Bur Dubai', 'Bur Dubai', 4, 'interior', 4100, ['Five minutes from the metro', 'Quiet rooms for families']],
      ['Marina Towers Hotel', 'Dubai Marina', 4, 'tower', 6900, ['Walk to the marina and the beach', 'Free beach shuttle']]],
      sights: [['Dubai City Tour', 1080, 9, 4, 'Guide included'], ['Desert Safari', 1480, 15, 6, 'Dinner included'], ['Dhow Cruise', 1180, 19, 2, 'Dinner included'], ['Burj Khalifa', 2630, 17, 2, '124th floor, non-prime time'], ['Marina Cruise', 1390, 11, 2, 'Skyline views'], ['Dubai Frame and Gold Souk', 990, 10, 3, 'Guide included']] },
    { city: 'Abu Dhabi', leg: ['Drive', '1 hr 30 min', 900], hotels: [
      ['Corniche Bay Hotel', 'Corniche', 5, 'dusk', 6400, ['Sea-facing rooms', 'Walk to the Corniche beach']],
      ['Yas Garden Inn', 'Yas Island', 4, 'villa', 5300, ['Close to the theme parks', 'Free park shuttle']]],
      sights: [['Grand Mosque Visit', 950, 9, 3, 'Guide included'], ['Ferrari World', 5900, 11, 6, 'Entry ticket'], ['Louvre Abu Dhabi', 1650, 15, 3, 'Entry ticket']] }] },
  Thailand: { img: 'thailand', air: 'Suvarnabhumi Airport', code: 'BKK', fly: 19800, start: 3, stops: [
    { city: 'Bangkok', leg: ['Flight', '1 hr 20 min', 3200], hotels: [
      ['Riverside Grand Bangkok', 'Riverside', 5, 'dusk', 6800, ['Sunset views over the river', 'Free boat to the city pier']],
      ['Silom Garden Hotel', 'Silom', 4, 'villa', 4300, ['Two minutes from the Skytrain', 'Garden pool']],
      ['Sukhumvit Stay', 'Sukhumvit', 3, 'interior', 2900, ['Near shops and street food', 'Good value for groups']]],
      sights: [['Grand Palace and Wat Phra Kaew', 1450, 9, 3, 'Guide included'], ['Chao Phraya River Cruise', 1800, 19, 2, 'Dinner included'], ['Chatuchak Weekend Market', 500, 10, 3, 'Free time'], ['Floating Market Tour', 1250, 7, 5, 'Boat ride included']] },
    { city: 'Phuket', air: 'Phuket International Airport', code: 'HKT', leg: ['Flight', '1 hr 20 min', 3200], hotels: [
      ['Laguna Beach Resort Phuket', 'Bang Tao', 5, 'pool', 7200, ['Direct beach access', 'Three pools and a kids club']],
      ['Patong Palms Hotel', 'Patong', 4, 'huts', 4600, ['Walk to Patong beach', 'Breakfast by the pool']]],
      sights: [['Phi Phi Island Day Trip', 2900, 8, 8, 'Lunch included'], ['Phuket Old Town Walk', 700, 16, 3, 'Guide included'], ['Big Buddha and Viewpoint', 850, 9, 3, 'Pickup included'], ['Phang Nga Bay Cruise', 2600, 8, 7, 'Lunch included']] },
    { city: 'Krabi', air: 'Krabi International Airport', code: 'KBV', leg: ['Speedboat', '2 hr', 1500], hotels: [
      ['Railay Cliff Resort', 'Railay', 5, 'huts', 6900, ['Beach reached only by boat', 'Cliff-view rooms']],
      ['Ao Nang Bay Hotel', 'Ao Nang', 4, 'villa', 4200, ['Walk to the night market', 'Pool with sea views']]],
      sights: [['Four Islands Tour', 1600, 9, 6, 'Lunch included'], ['Hot Springs and Emerald Pool', 1350, 9, 5, 'Entry ticket'], ['Sunset Kayaking', 1100, 16, 2, 'Guide included']] }] },
  Bali: { img: 'bali', air: 'Ngurah Rai Airport', code: 'DPS', fly: 27400, start: 2, stops: [
    { city: 'Ubud', leg: ['Drive', '1 hr 15 min', 700], hotels: [
      ['Ubud Forest Villas', 'Central Ubud', 5, 'huts', 7400, ['Villas set in the forest', 'Free shuttle to Ubud centre']],
      ['Rice Field Lodge', 'Tegallalang', 4, 'pool', 4400, ['Views over the rice terraces', 'Yoga each morning']]],
      sights: [['Ulun Danu Temple Tour', 1400, 9, 6, 'Guide included'], ['Rice Terrace and Swing', 1250, 11, 4, 'Entry ticket'], ['Ubud Monkey Forest', 750, 9, 2, 'Entry ticket'], ['Balinese Cooking Class', 1650, 16, 3, 'Dinner included']] },
    { city: 'Seminyak', leg: ['Drive', '1 hr 15 min', 700], hotels: [
      ['Seminyak Sands Resort', 'Seminyak Beach', 5, 'pool', 6600, ['Steps from the beach', 'Two pools']],
      ['Kuta Corner Hotel', 'Kuta', 3, 'dusk', 3100, ['Near shops and cafes', 'Good value for groups']]],
      sights: [['Uluwatu Temple Sunset', 1300, 16, 4, 'Dance show included'], ['Nusa Penida Day Trip', 3100, 7, 10, 'Lunch included'], ['Water Sports at Tanjung Benoa', 1900, 10, 3, 'Gear included']] }] },
  Singapore: { img: 'singapore', air: 'Changi Airport', code: 'SIN', fly: 24600, start: 1, stops: [
    { city: 'Singapore', leg: ['Drive', '25 min', 500], hotels: [
      ['Bayfront City Hotel', 'Marina Bay', 5, 'tower', 12800, ['Walk to Gardens by the Bay', 'City-view rooms']],
      ['Orchard Lane Hotel', 'Orchard', 4, 'interior', 8900, ['Two minutes from the MRT', 'Near the main shopping street']]],
      sights: [['Jewel Changi and City Tour', 1700, 9, 4, 'Guide included'], ['Gardens by the Bay', 1900, 17, 3, 'Entry ticket'], ['Night Safari', 3300, 19, 3, 'Tram ride included'], ['River Cruise', 1350, 18, 1, 'Entry ticket']] },
    { city: 'Sentosa', leg: ['Drive', '25 min', 500], hotels: [
      ['Sentosa Shore Resort', 'Siloso Beach', 5, 'pool', 14200, ['Direct beach access', 'Free island bus']]],
      sights: [['Universal Studios', 5400, 10, 8, 'Entry ticket'], ['Cable Car and Wings of Time', 2300, 17, 3, 'Entry ticket']] }] },
  Vietnam: { img: 'vietnam', air: 'Da Nang Airport', code: 'DAD', fly: 22900, start: 2, stops: [
    { city: 'Da Nang', leg: ['Drive', '45 min', 500], hotels: [
      ['My Khe Beach Hotel', 'My Khe', 5, 'dusk', 5100, ['Across from the beach', 'Rooftop pool']],
      ['Dragon Bridge Inn', 'City Centre', 4, 'interior', 3300, ['Walk to the Dragon Bridge', 'Near the night market']]],
      sights: [['Ba Na Hills and Golden Bridge', 3200, 8, 7, 'Lunch included'], ['Marble Mountains', 850, 15, 3, 'Guide included'], ['Dragon Bridge Night Cruise', 700, 20, 1, 'Boat ride included']] },
    { city: 'Hoi An', leg: ['Drive', '45 min', 500], hotels: [
      ['Lantern Riverside Hotel', 'Old Town', 4, 'huts', 3900, ['Walk to the Old Town', 'Free bicycles']]],
      sights: [['Hoi An Lantern Evening', 900, 18, 3, 'Boat ride included'], ['Basket Boat and Cooking Class', 1500, 9, 4, 'Lunch included']] }] },
  Kerala: { img: 'kerala', air: 'Cochin International Airport', code: 'COK', fly: 9800, start: 2, stops: [
    { city: 'Munnar', leg: ['Drive', '4 hr', 900], hotels: [
      ['Tea Valley Resort', 'Pothamedu', 5, 'huts', 4800, ['Views over the tea gardens', 'Campfire every evening']],
      ['Misty Hills Inn', 'Munnar Town', 3, 'interior', 2300, ['Walk to the town market', 'Good value for groups']]],
      sights: [['Tea Museum and Gardens', 450, 10, 3, 'Entry ticket'], ['Eravikulam National Park', 700, 8, 4, 'Entry ticket'], ['Kathakali Evening Show', 500, 18, 2, 'Entry ticket']] },
    { city: 'Alleppey', leg: ['Drive', '4 hr', 900], hotels: [
      ['Backwater Houseboat', 'Punnamada Lake', 5, 'kerala', 6200, ['Private boat with crew', 'All meals cooked on board']],
      ['Lakeside Palms Resort', 'Punnamada Lake', 4, 'pool', 3900, ['Pool beside the lake', 'Free canoe rides']]],
      sights: [['Village Canoe Tour', 650, 9, 3, 'Guide included'], ['Alleppey Beach Sunset', 300, 17, 2, 'Pickup included'], ['Ayurvedic Massage', 1500, 15, 1, 'One hour session']] }] },
  Maldives: { img: 'maldives', air: 'Velana International Airport', code: 'MLE', fly: 23800, start: 1, stops: [
    { city: 'South Male Atoll', leg: ['Speedboat', '50 min', 3200], hotels: [
      ['Adaraan Club Ranahali', 'South Atoll', 4, 'maldives', 13800, ['Private beach on two sides', 'All meals available']],
      ['Coral Lagoon Villas', 'North Atoll', 5, 'huts', 21500, ['Villas over the water', 'House reef for snorkelling']]],
      sights: [['Snorkelling Safari', 2100, 9, 3, 'Gear included'], ['Sunset Dolphin Cruise', 2400, 17, 2, 'Snacks included'], ['Sandbank Picnic', 3600, 11, 4, 'Lunch included']] }] }
};

// Room: name, meal, price multiplier, details, cancellation
const ROOMS = [
  ['Standard Double Room', 'Breakfast', 1, '280 sq ft, double bed', 'Free cancellation'],
  ['Standard Double Room', 'Room only', 0.9, '280 sq ft, double bed', 'Non-refundable'],
  ['Deluxe King Room', 'Room only', 1.15, '340 sq ft, king bed', 'Free cancellation'],
  ['Deluxe King Room', 'Breakfast', 1.28, '340 sq ft, king bed', 'Free cancellation'],
  ['Family Suite', 'Breakfast and dinner', 1.75, '520 sq ft, king bed and sofa bed', 'Free cancellation']
];
const TYPES = { SIC: ['SIC', 1, 'Seat in coach, shared with other travellers'], Private: ['Private', 1.8, 'Own car and guide'], Ticket: ['Ticket only', 0.7, 'Entry only, no pickup'] };

// Photos for sightseeing. Places without a matching photo show an icon instead of a wrong picture.
const PHOTO = {
  'Dubai City Tour': 'burj', 'Desert Safari': 'camels', 'Dhow Cruise': 'tower', 'Marina Cruise': 'tower', 'Burj Khalifa': 'skyline',
  'Grand Palace and Wat Phra Kaew': 'chedi', 'Chao Phraya River Cruise': 'temple', 'Phi Phi Island Day Trip': 'lagoon', 'Phang Nga Bay Cruise': 'boats', 'Big Buddha and Viewpoint': 'thailand',
  'Four Islands Tour': 'boats', 'Sunset Kayaking': 'lagoon', 'Ulun Danu Temple Tour': 'bali', 'Jewel Changi and City Tour': 'singapore', 'Ba Na Hills and Golden Bridge': 'vietnam',
  'Village Canoe Tour': 'kerala', 'Snorkelling Safari': 'lagoon', 'Sandbank Picnic': 'palm', 'Sunset Dolphin Cruise': 'maldives', 'Water Sports at Tanjung Benoa': 'palm'
};
