// Anapana catalogue: planning prices per guest, excluding GST, to be tested in the 2028 pilots.
// GST rates follow the plan's working assumptions and are confirmed on the invoice.

export type Gst = 'package' | 'wellness' | 'exempt' | 'class' | 'stay' | 'goods' | 'transport';
export const GST_RATE: Record<Gst, number> = { package: 0.05, wellness: 0.05, exempt: 0, class: 0.18, stay: 0.18, goods: 0.18, transport: 0.05 };
export const GST_LABEL: Record<Gst, string> = {
  package: 'Tour package, 5%', wellness: 'Wellness treatment, 5%', exempt: 'Doctor consultation, exempt', class: 'Class, 18%',
  stay: 'Accommodation, 18%', goods: 'Rental and media, 18%', transport: 'Transport, 5%'
};

export interface Product {
  slug: string; name: string; kicker: string; price: number; unit: string; usd?: string; practice: string; practiceHours?: number;
  format: string; season: string; from: string; line: string; includes: string[]; art: string; formats?: { name: string; text: string; price?: string; photo?: string }[];
  days?: { d: string; t: string; photo?: string }[]; photo?: string; note?: string; groupMax?: string;
}

export const products: Product[] = [
  {
    slug: 'days', photo: 'place-monsoon-2', name: 'Days', kicker: 'One day out of the city', price: 7500, unit: 'a guest', usd: 'about $85', practice: '4 hours of guided Anapana', practiceHours: 4,
    format: 'One day, up to 16 guests. About 07:00 to 19:00 from Pune. From Mumbai, near routes only: Karjat, Matheran, Lonavala.', season: 'All year', from: 'Monsoon Days from June 2028',
    line: 'Leave before light. Walk a ridge, sit four times, eat well, be home for dinner.',
    includes: ['Return transport from Mumbai or Pune', 'A 2 to 3 hour guided walk', 'Four 45-minute guided sits with walking practice between', 'Breakfast and lunch', 'Route briefing and Fort stories in the app'],
    formats: [
      { name: 'Monsoon Day', text: 'June to September, on private estates, village paths and lodge land. Rice planting with a village in July. We keep away from waterfalls, dam edges and stream crossings.', price: '₹7,500', photo: 'place-monsoon' },
      { name: 'Warli Day', text: 'Dahanu and Jawhar. Warli painting with a village artist, orchards, an early walk.', price: '₹7,500', photo: 'culture-warli' },
      { name: 'Ritu Day', text: 'One Day in each of the six Indian seasons, on the Ritu Pass.', price: '₹39,000 for six' }
    ],
    art: 'mist'
  },
  {
    slug: 'weekends', photo: 'place-rajgad', name: 'Weekends', kicker: 'Friday to Sunday in the hills', price: 36000, unit: 'a guest', usd: 'about $410', practice: '10 hours of guided Anapana', practiceHours: 10,
    format: 'Three days, two nights, up to 14 guests. Silence from 21:00 to breakfast.', season: 'All year', from: 'Monsoon pilot Weekends from June 2028, at ₹30,000. Full season from October 2028',
    line: 'Two nights, two dawns, one long walk and a great deal of quiet.',
    includes: ['Transport from Mumbai or Pune', 'Two nights twin-share at a partner lodge, or in our own camp on Forts and Ghats from October 2029, all meals', 'One long guided walk, and a second activity by season', 'Two yoga sessions', '10 hours of guided practice'],
    formats: [
      { name: 'Forts and Ghats', text: 'October to May. Rajgad to Torna along the ridge, the Tamhini ghat at dawn. In our own camp from October 2029; until then the best stay in the valley, at ₹4,000 less.', photo: 'place-torna' },
      { name: 'Monsoon Weekend', text: 'June to September, on a private estate. Rice planting with a village, a cloud-forest walk on private land, practice with rain on the roof.', photo: 'place-monsoon' },
      { name: 'Silent Weekend', text: 'Two nights of walking and practice without conversation, for those who cannot take ten days. Every season.' },
      { name: 'Darshana Weekend', text: 'A scholar in residence: four talks on one track, with the walking and the practice. Every season, from 2029.', price: '₹46,000' },
      { name: 'Sea Forts', text: 'October to May. Murud-Janjira, Korlai and Revdanda, a creek paddle, Konkani food. A mango edition in April and May.', photo: 'place-janjira' },
      { name: 'Firefly Nights', text: 'A dated edition, late May to mid June, before the rains. On private land or a Forest-approved site.' },
      { name: 'Paddle and Pedal', text: 'For families and Teams, October to May. A lake at first light where licensed, a ghat road by e-bike.' }
    ],
    note: '₹41,000 at Anapana Vihara, the basecamp, from October 2030.',
    art: 'ridge'
  },
  {
    slug: 'journeys', photo: 'place-ajanta', name: 'Journeys', kicker: 'Forts, Caves and Ghats', price: 246000, unit: 'a guest', usd: 'about $2,800', practice: '20 hours of guided Anapana', practiceHours: 20,
    format: 'Seven days, six nights, up to 12 guests. Silent mornings.', season: 'October to March', from: 'First departures December 2028',
    line: 'Seven days from Mumbai to the painted caves of Ajanta and back. Forts on foot, caves with a historian, silent mornings.',
    includes: ['All transport, lodges and meals', 'An art historian for Ellora and Ajanta: the talk outside, silence inside', '20 hours of guided practice, including a five-hour sit near Igatpuri', 'One 60-minute abhyanga on day five', 'One Baithak evening'],
    days: [
      { d: 'Day 1', t: 'Mumbai to Bhandardara. A lakeside camp, our own from October 2029.' },
      { d: 'Day 2', t: 'Kalsubai on foot at sunrise. A paddle on Arthur Lake where licensed.', photo: 'place-kalsubai' },
      { d: 'Day 3', t: 'A meditation morning near Igatpuri, then the road to Ellora.' },
      { d: 'Day 4', t: 'Ellora and Ajanta with an art historian. The talk outside, silence inside.', photo: 'place-ellora' },
      { d: 'Day 5', t: 'To the hills near Pune. Yoga, a massage and rest.' },
      { d: 'Day 6', t: 'Rajgad on foot. The Tamhini ghat by e-bike, if you wish.', photo: 'place-rajgad-2' },
      { d: 'Day 7', t: 'A farm cooking class, or rafting at Kolad when the dam releases water. Back to Mumbai.' }
    ],
    note: 'Dated editions follow the seasons: the Konkan coast in Hemant, fort walks in Shishir.',
    art: 'cave'
  },
  {
    slug: 'short-retreats', name: 'Short retreats', kicker: 'Three days, midweek', price: 45000, unit: 'a guest', usd: 'about $510', practice: '15 hours on the Practice focus', practiceHours: 15,
    format: 'Three days, two nights, midweek, up to 12 guests.', season: 'All year', from: 'From 2029 at a partner lodge, then midweek in our own camp',
    line: 'For people who cannot take five nights. Choose one focus and go deep.',
    includes: ['Two nights full board', 'Daily yoga and guided practice', 'One focus: Practice or Yoga', 'Walks between sessions'],
    formats: [
      { name: 'Practice focus', text: '15 hours of guided Anapana over three days.' },
      { name: 'Yoga focus', text: 'A long daily practice with alignment work.' }
    ],
    note: '₹50,000 at Anapana Vihara from October 2030, where an Ayurveda reset joins the two focuses. March to May at a cool lodge, not in tents.',
    art: 'dawn'
  },
  {
    slug: 'retreats', name: 'Retreats', kicker: 'Five nights at the basecamp', price: 75000, unit: 'a guest', usd: 'about $850', practice: '30 hours of guided Anapana', practiceHours: 30,
    format: 'Five nights at Anapana Vihara. One fully silent day.', season: 'Monsoon, March to May, festive weeks', from: 'From October 2030',
    line: 'About six hours of practice a day, a silent day, and a valley that does most of the teaching.',
    includes: ['Five nights full board', '30 hours of guided practice and a one-to-one talk with the teacher', 'Daily yoga', 'A consultation with an Ayurvedic doctor and one abhyanga', 'A Baithak evening and an optional bhajan circle'],
    art: 'night'
  },
  {
    slug: 'teams', name: 'Teams', kicker: 'Offsites for leadership teams', price: 15000, unit: 'a guest-day', usd: 'about $170', practice: '1 hour a day, or a 4-hour day on request', practiceHours: 1,
    format: 'Two to three midweek days, designed with you.', season: 'All year', from: 'From October 2028',
    line: 'Hard conversations go better after a hard walk and an hour of quiet.',
    includes: ['Facilitation and design', 'Guided activities by ability', 'Transport, stay and food', 'An optional Seva visit: direct your company CSR to the project your team saw'],
    art: 'water'
  },
  {
    slug: 'schools', name: 'Schools', kicker: 'Outdoor learning', price: 6000, unit: 'a student-day', practice: 'Short sits suited to age',
    format: 'Three days of outdoor learning for international and premium schools.', season: 'November to February', from: 'From 2030',
    line: 'Forts as history lessons, rivers as science, and a first taste of sitting still.',
    includes: ['Trained instructors and safeguarding lead', 'Fort stories and field science', 'Short guided sits'],
    art: 'rock'
  }
];

export interface Option { id: string; name: string; dev?: string; detail: string; price: number; per: 'guest' | 'group' | 'day'; gst: Gst; avail: string; group: string; }

export const optionGroups = [
  { key: 'body', name: 'Body', title: 'Ayurveda and massage', note: 'Four treatments at launch by travelling therapists; the full menu at the basecamp from October 2030.' },
  { key: 'mind', name: 'Mind', title: 'Practice', note: 'Private teaching on any trip.' },
  { key: 'trail', name: 'Trail', title: 'Rope and ride', note: 'Extras for the day on the trail. A dawn paddle where the lake is licensed, and a private guide for a longer route, come later.' },
  { key: 'culture', name: 'Culture', title: 'Kitchens, talks and art', note: 'Taught by local cooks, scholars, musicians and Warli artists.' },
  { key: 'comfort', name: 'Comfort', title: 'Stay, travel and kit', note: 'Each option is available from the start of the product it attaches to.' }
];

export const options: Option[] = [
  { id: 'pada', group: 'body', name: 'Pada abhyanga', dev: 'पादाभ्यंग', detail: 'Foot and lower-leg massage with a kansa bowl. 30 minutes.', price: 2000, per: 'guest', gst: 'wellness', avail: 'From launch' },
  { id: 'shiro', group: 'body', name: 'Shiro abhyanga', detail: 'Head, neck and shoulder oil massage. 30 minutes.', price: 2000, per: 'guest', gst: 'wellness', avail: 'From launch' },
  { id: 'recovery', group: 'body', name: "Trekker's recovery", detail: 'Deep-tissue work for legs and back. 60 minutes.', price: 4500, per: 'guest', gst: 'wellness', avail: 'From launch' },
  { id: 'abhyanga', group: 'body', name: 'Abhyanga', dev: 'अभ्यंग', detail: 'Full-body warm-oil massage. 60 minutes.', price: 4500, per: 'guest', gst: 'wellness', avail: 'From launch, where the lodge has a room' },
  { id: 'swedana', group: 'body', name: 'Abhyanga with steam', detail: 'Warm-oil massage followed by herbal steam. 90 minutes.', price: 6500, per: 'guest', gst: 'wellness', avail: 'Basecamp, from October 2030' },
  { id: 'shirodhara', group: 'body', name: 'Shirodhara', dev: 'शिरोधारा', detail: 'Warm oil poured in a steady stream on the forehead. 45 minutes.', price: 5500, per: 'guest', gst: 'wellness', avail: 'Basecamp, from October 2030' },
  { id: 'potli', group: 'body', name: 'Potli', dev: 'पोटली', detail: 'Warm herbal poultice massage. 75 minutes.', price: 6000, per: 'guest', gst: 'wellness', avail: 'Basecamp, from October 2030' },
  { id: 'doctor', group: 'body', name: 'Ayurvedic doctor consultation', detail: 'Constitution, seasonal routine and diet with a BAMS doctor. 45 minutes.', price: 2500, per: 'guest', gst: 'exempt', avail: 'Basecamp, from October 2030' },
  { id: 'reset', group: 'body', name: 'Seasonal reset', detail: 'Consultation, abhyanga with steam, shirodhara and a meal for the season. Half day.', price: 12000, per: 'guest', gst: 'wellness', avail: 'Basecamp, from October 2030' },

  { id: 'sit', group: 'mind', name: 'Private sit with a teacher', detail: 'One to one. 60 minutes.', price: 3000, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'yoga', group: 'mind', name: 'Private yoga', detail: '60 minutes. ₹1,500 each for two to four guests.', price: 3000, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'breath', group: 'mind', name: 'Breath clinic', detail: 'Pranayama in a small group. 90 minutes.', price: 1500, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'silent', group: 'mind', name: 'Silent extension', detail: 'One more night and a fully silent day after a Weekend.', price: 12000, per: 'guest', gst: 'package', avail: 'Basecamp, from October 2030' },

  { id: 'first', group: 'trail', name: 'First Rope', detail: 'Knots, belaying, three or four top-rope climbs, a first lowered descent. Half day on a single-pitch crag on private land, four guests to one instructor, eight at most. Run by a registered partner school, with its instructors and kit.', price: 5000, per: 'guest', gst: 'class', avail: 'October to May, from October 2028. For Indian citizens, NRIs included; OCI cardholders and foreign guests once our legal advice allows.' },
  { id: 'ebike', group: 'trail', name: 'E-bike day', detail: 'An e-bike for the ride on any trip. Per day.', price: 2500, per: 'day', gst: 'goods', avail: 'With the trip; dry spells only in the monsoon' },

  { id: 'kitchen', group: 'culture', name: 'Kitchens of India', detail: 'Demonstration, then you eat what is cooked. 2.5 hours. Maharashtrian, Malvani-Konkani and Parsi every week; a guest chef each month.', price: 3500, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'kitchenhands', group: 'culture', name: 'Kitchens of India, hands-on', detail: 'Cook it yourself. 3 hours, up to eight people.', price: 5000, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'kitchenfamily', group: 'culture', name: 'Private family kitchen', detail: 'Your family at the stove, up to six people.', price: 18000, per: 'group', gst: 'class', avail: 'From launch' },
  { id: 'talk', group: 'culture', name: 'Darshana talk', dev: 'दर्शन', detail: 'One 2-hour talk: forts and caves, the Upanishads, the Gita, Buddhism, Jainism, Patanjali, classical dance, ragas.', price: 3000, per: 'guest', gst: 'class', avail: 'From launch' },
  { id: 'series', group: 'culture', name: 'Darshana series', detail: 'Four days, 2.5 hours a day, one track. On Journeys, Retreats and the Darshana Weekend.', price: 10000, per: 'guest', gst: 'class', avail: 'From 2029' },
  { id: 'baithak', group: 'culture', name: 'Baithak evening', dev: 'बैठक', detail: 'A music or dance recital, with the artist explaining what you are hearing.', price: 2500, per: 'guest', gst: 'class', avail: 'From launch; one included in each Journey and Retreat' },
  { id: 'sanskrit', group: 'culture', name: 'Five verses', detail: 'Learn to recite five Sanskrit verses, with their meaning. 90 minutes.', price: 2500, per: 'guest', gst: 'class', avail: 'From 2029' },
  { id: 'sanskritcourse', group: 'culture', name: 'Sanskrit recitation course', detail: 'Four sessions.', price: 8000, per: 'guest', gst: 'class', avail: 'On Journeys and Retreats, from 2029' },
  { id: 'sitar', group: 'culture', name: 'First sitar', dev: 'सितार', detail: 'A first lesson with a Pune musician, who brings the instruments. 90 minutes, up to six guests. Private lesson ₹9,000.', price: 4500, per: 'guest', gst: 'class', avail: 'From 2029' },
  { id: 'warli', group: 'culture', name: 'Warli painting studio', detail: 'The tribal art of the northern Sahyadris, with a Warli artist. 3 hours. Take your piece home.', price: 4000, per: 'guest', gst: 'class', avail: 'From launch, on Warli Days' },
  { id: 'village', group: 'culture', name: 'Village half day', detail: 'Farm work by season, an hour at a village cowshed, lunch in a farm home. ₹500 goes to the village fund.', price: 4500, per: 'guest', gst: 'package', avail: 'From June 2028' },

  { id: 'single', group: 'comfort', name: 'Single room', detail: 'Weekend ₹12,000 · Retreat ₹20,000 · Journey ₹45,000. Priced here for a Weekend.', price: 12000, per: 'guest', gst: 'package', avail: 'With the trip' },
  { id: 'car', group: 'comfort', name: 'Private car from the city', detail: 'Up to four guests, return.', price: 9000, per: 'group', gst: 'transport', avail: 'With the trip' },
  { id: 'night', group: 'comfort', name: 'Extra night', detail: 'Full board, twin-share.', price: 12000, per: 'guest', gst: 'stay', avail: 'With the trip' },
  { id: 'kit', group: 'comfort', name: 'Trail kit rental', detail: 'Poles, rain shell, daypack, headlamp. Per Weekend; ₹6,000 per Journey.', price: 2500, per: 'guest', gst: 'goods', avail: 'From June 2028' },
  { id: 'monsoonkit', group: 'comfort', name: 'Monsoon kit', detail: 'Leech socks, gaiters, dry bags, poncho. Per trip.', price: 1000, per: 'guest', gst: 'goods', avail: 'June to September, from June 2028' },
  { id: 'poles', group: 'comfort', name: 'Trekking poles', detail: 'Rented on their own. Per trip. We do not rent boots: we check yours before the trip, and a partner store delivers trail shoes at cost.', price: 500, per: 'guest', gst: 'goods', avail: 'From June 2028' },
  { id: 'portrait', group: 'comfort', name: 'Portrait hour', detail: 'A Trail Fellow photographer, about 30 edited photos. Per group or family.', price: 7500, per: 'group', gst: 'class', avail: 'From launch' }
];

export const terms = [
  'Children 8 to 15 sharing with parents: 30% off the base price.',
  'Private departure, your group and your dates: list price from 6 guests.',
  'If an official order closes a route, you choose the fallback route or date, or a full refund.',
  'Guests who are not Indian citizens, OCI cardholders included, bring their own adventure travel cover.',
  'Prices are per guest and exclude GST. They are planning prices for the 2028 pilots.'
];

export const passes = [
  { name: 'Ritu Pass', dev: 'ऋतु', holds: 'Six Days, one in each of the six Indian seasons.', price: 39000, list: 45000, from: 'October 2028' },
  { name: 'Wellbeing Card', holds: 'Five 60-minute treatments on any visit.', price: 20000, list: 22500, from: 'October 2030' },
  { name: 'Anapana Circle', holds: 'A year: two Weekends, four Days, six treatments, 10% off the rest, first call on dated editions. Per person.', price: 125000, list: 139000, from: 'October 2030' }
];

export const foundations = [
  { name: 'Circle-up', where: 'In person · 30 min', text: 'Introductions, what to expect, house rules, safety, photo consent. Every trip begins here.' },
  { name: 'Route briefing', where: 'In the app · 45–60 min', text: 'Distance, ascent, time, water, exits and logistics for your route. Or on the coach with the trip lead.' },
  { name: 'Trail craft', where: 'In the app · 30 min', text: 'Walking on basalt and laterite, monsoon footing, poles, layers, footwear, heat, leeches.' },
  { name: 'Fort stories', where: 'In the app · 40 min a fort', text: 'How the Maratha forts were built and held: machi, buruj, gomukhi gates, cisterns. Vetted by historians.' }
];

export const ladder = [
  { h: 4, name: 'Days', text: 'Four 45-minute sits, walking practice between.' },
  { h: 10, name: 'Weekends', text: 'Silence from 21:00 to breakfast.' },
  { h: 15, name: 'Short retreats', text: 'Three days on the Practice focus.' },
  { h: 20, name: 'Journeys', text: 'Silent mornings, a five-hour sit near Igatpuri.' },
  { h: 30, name: 'Retreats', text: 'About six hours a day and one fully silent day.' }
];

export const seasons = [
  { ritu: 'Vasant', dev: 'वसंत', months: 'Mar–Apr', text: 'Clear dawns, flame-of-the-forest in flower.' },
  { ritu: 'Grishma', dev: 'ग्रीष्म', months: 'May–Jun', text: 'Fireflies before the rains. Firefly Nights.' },
  { ritu: 'Varsha', dev: 'वर्षा', months: 'Jul–Aug', text: 'The monsoon. Rice planting, cloud over private estates, the Wari walk.' },
  { ritu: 'Sharad', dev: 'शरद', months: 'Sep–Oct', text: 'Green hills, wildflowers on the plateaus.' },
  { ritu: 'Hemant', dev: 'हेमंत', months: 'Nov–Dec', text: 'Diwali on the Konkan coast. Sea forts.' },
  { ritu: 'Shishir', dev: 'शिशिर', months: 'Jan–Feb', text: 'Cool, dry days. Ridge walks, fort to fort, at their best.' }
];

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
