// Blog posts (part 2). Same shape as posts-karnataka.js.

const D = '/images/destinations';
const B = '/images/blog';

export const postsSouth = [
  {
    slug: 'bangalore-to-ooty-road-trip-via-bandipur',
    seoTitle: 'Bangalore to Ooty Road Trip via Bandipur', // <title> tag (≤41 chars + brand)
    place: 'Ooty',
    title: 'Bangalore to Ooty: Tigers, Thirty-Six Hairpins and a Toy Train in the Clouds',
    excerpt:
      'Two national parks, one of India’s most dramatic ghat roads and a hill town wrapped in eucalyptus and tea. Everything you need for a great Ooty road trip.',
    description:
      'Bangalore to Ooty road trip guide via Bandipur and Mudumalai: forest night ban timings, Kalhatti ghat, Nilgiri Mountain Railway, Doddabetta, Botanical Garden and Nilgiris e-pass tips.',
    keywords: ['Bangalore to Ooty road trip', 'Ooty tourist places', 'Bandipur night traffic ban', 'Nilgiri toy train', 'Bangalore to Ooty cab'],
    date: '2026-06-28',
    hero: { img: `${D}/ooty`, alt: 'Ooty Lake surrounded by forested hills' },
    facts: { distance: '~270 km', drive: '7–8 hrs', best: 'Oct – Jun', stay: '2–3 days' },
    gallery: [
      { after: 2, img: `${D}/bandipur`, alt: 'A tiger resting in the dry grass at Bandipur', caption: 'Bandipur — keep your eyes on the forest edge as you drive through.' },
      { after: 5, img: `${B}/ooty-railway`, alt: 'The Nilgiri Mountain Railway crossing a stone bridge', caption: 'The Nilgiri Mountain Railway, a UNESCO World Heritage line, crossing a viaduct.' },
    ],
    sections: [
      {
        h: 'A road trip that’s half the destination',
        p: [
          'Plenty of hill stations are pretty. What makes Ooty special from Bengaluru is the journey: through Mysore, across the Bandipur and Mudumalai forests, and up into the Nilgiris on roads that switch back and forth through tea and eucalyptus.',
          'Do it in daylight, with time to stop, and the drive becomes the highlight people talk about afterwards.',
        ],
      },
      {
        h: 'Timing the forest stretch',
        p: [
          'The highway through Bandipur and Mudumalai closes to most traffic at night, roughly from nine in the evening to six in the morning, to protect the wildlife. Plan to cross well within the day window — arriving at the check-post after closing means a long wait or a very long detour.',
          'Leaving Bengaluru by six puts you in the forest by late morning, which is perfect. Rules and timings can change, so a driver who does this route regularly is invaluable.',
        ],
      },
      {
        h: 'Through Bandipur and Mudumalai',
        p: [
          'For about an hour, the road runs through protected forest. Spotted deer graze at the roadside, langurs watch from the trees, and elephants are seen often enough that everyone keeps looking. Tigers are rare sightings from the road, but they live here.',
          'Stopping, feeding animals or getting out of the vehicle is prohibited inside the forest, and for good reason. Drive slowly, keep the windows up near elephants, and simply enjoy the quiet.',
        ],
      },
      {
        h: 'Kalhatti or Gudalur: choosing your climb',
        p: [
          'From Theppakadu there are two ways up. The Kalhatti ghat via Masinagudi is shorter but steep, with thirty-six hairpin bends — thrilling, with superb views, but demanding on brakes and drivers. Some vehicle types are restricted on it at times.',
          'The route via Gudalur and Naduvattam is longer but gentler, passing tea estates and misty viewpoints. Many experienced drivers prefer it for larger vehicles and for the return journey. Ask your driver which suits your car and the day’s conditions.',
        ],
      },
      {
        h: 'Ooty town: the lake, the garden and the old charm',
        p: [
          'The Government Botanical Garden, laid out in the nineteenth century, is green, terraced and full of old trees — lovely for a morning stroll. Ooty Lake offers boating that children adore, and the town still has a few colonial-era buildings and churches worth a look.',
          'Ooty can be crowded in the peak summer weeks. Wander early in the day or walk the quieter roads above the town, where the air smells of pine and eucalyptus.',
        ],
      },
      {
        h: 'The Nilgiri Mountain Railway',
        p: [
          'The little blue-and-cream train between Mettupalayam and Ooty is part of the Mountain Railways of India World Heritage Site. On its steepest section it uses a rack-and-pinion system to climb, crawling through tunnels and over viaducts with the valley dropping away beside you.',
          'Seats sell out quickly, especially in summer and on weekends. Even a short ride between Ooty and Coonoor gives you the experience. Book well in advance and treat it as the special outing it is.',
        ],
      },
      {
        h: 'Doddabetta and the views over the Nilgiris',
        p: [
          'At roughly 2,637 metres, Doddabetta is the highest point in the Nilgiris, just a short drive from town. On a clear day the hills spread out in every direction, layered blue and green.',
          'Clouds move fast here; if it is misty, wait a few minutes or come back early the next morning. Pykara Lake and its falls, on the road to Mysore, make another lovely half-day outing.',
        ],
      },
      {
        h: 'Tea, chocolate and Ooty varkey',
        p: [
          'Visit a tea factory to see leaves withered, rolled and dried, and taste the difference between grades. Ooty is also known for its homemade chocolates — buy from shops that make their own — and for varkey, a flaky, crisp biscuit that pairs perfectly with tea.',
          'Coonoor, about forty minutes away, is quieter and greener. Sim’s Park and the viewpoints like Dolphin’s Nose make it worth a day of its own.',
        ],
      },
      {
        h: 'Practical tips: e-pass, weather and what to pack',
        p: [
          'In recent years, vehicles entering the Nilgiris have needed an e-pass during busy periods. Check the current rules before you leave and keep the pass handy on your phone. Fuel up before the forest stretch.',
          'Even in summer, evenings are cool; in winter, nights can dip close to freezing. Pack layers, a warm jacket and comfortable walking shoes.',
        ],
      },
      {
        h: 'A three-day Ooty plan',
        p: [
          'Day one: early start, breakfast in Mysore, the forest by late morning, and Ooty by afternoon. Day two: the Botanical Garden, the toy train to Coonoor and back, and the lake in the evening. Day three: Doddabetta at sunrise, a tea factory, and an unhurried drive home through the forest.',
          'A chauffeur who knows the ghats, the forest timings and the e-pass routine takes all the stress away — leaving you free to watch for elephants.',
        ],
        tips: ['Cross the forest before 9 PM', 'Book the toy train early', 'Check the Nilgiris e-pass', 'Pack warm layers'],
      },
    ],
  },

  {
    slug: 'gokarna-beaches-and-temple-town-guide',
    seoTitle: 'Gokarna Travel Guide: Beaches & Temples', // <title> tag (≤41 chars + brand)
    place: 'Gokarna',
    title: 'Gokarna: A Temple Town, Five Beaches and the Slowest Sunsets on the Coast',
    excerpt:
      'Gokarna is two places at once — a sacred pilgrimage town and a string of quiet coves linked by cliff paths. Here is how to enjoy both without rushing either.',
    description:
      'Gokarna travel guide from Bangalore: Mahabaleshwar Temple, Om Beach, Kudle, Half Moon and Paradise beaches, the beach trek, swimming safety, best time and itinerary.',
    keywords: ['Gokarna trip from Bangalore', 'Gokarna beaches', 'Om Beach Gokarna', 'Gokarna beach trek', 'Bangalore to Gokarna cab'],
    date: '2026-09-12',
    hero: { img: `${D}/gokarna`, alt: 'Om Beach in Gokarna with its curved shoreline' },
    facts: { distance: '~480 km', drive: '8–9 hrs', best: 'Oct – Mar', stay: '2–3 days' },
    gallery: [
      { after: 3, img: `${B}/gokarna-kudle`, alt: 'Kudle Beach seen through the trees', caption: 'Kudle Beach, the easiest-going of Gokarna’s coves.' },
      { after: 5, img: `${B}/gokarna-halfmoon`, alt: 'Rocky headland near Half Moon Beach in Gokarna', caption: 'The cliff path towards Half Moon Beach.' },
    ],
    sections: [
      {
        h: 'Two Gokarnas in one',
        p: [
          'Gokarna the town is old and devout. Pilgrims come for the Mahabaleshwar Temple, the streets are lined with Sanskrit schools and traditional houses, and the rhythm of the day is set by temple bells.',
          'Gokarna the coast is a string of quiet beaches tucked between headlands, connected by footpaths. The beauty of a trip here is moving between the two — temple in the morning, sea in the afternoon.',
        ],
      },
      {
        h: 'Getting there from Bengaluru',
        p: [
          'It is a long drive — around eight to nine hours — usually via Tumakuru, Chitradurga and Hubballi, then down towards the coast at Ankola. Many travellers leave at night and arrive for breakfast, or break the journey for a night along the way.',
          'An overnight drive is much easier with a professional chauffeur and a comfortable car. You sleep, they drive, and you wake to the smell of the sea.',
        ],
      },
      {
        h: 'Mahabaleshwar Temple and the Atmalinga',
        p: [
          'According to legend, Ravana was carrying the Atmalinga given to him by Shiva when Ganesha tricked him into setting it down here, where it stuck fast to the earth. The Mahabaleshwar Temple is built around that spot and is one of Karnataka’s holiest shrines.',
          'Dress traditionally; men are typically asked to remove shirts inside the inner shrine. Walk down Car Street afterwards, where the temple chariots are kept, and visit the Koti Teertha tank.',
        ],
      },
      {
        h: 'Kudle Beach: the easy one',
        p: [
          'Kudle is the closest beach to town and the most relaxed — a long curve of sand with a handful of cafés and guesthouses at the back. It is a good base if you want to walk to everything else.',
          'Mornings are calm and empty. In the evening, the cafés light up and everyone turns to face the sunset.',
        ],
      },
      {
        h: 'Om Beach and its famous shape',
        p: [
          'Om Beach takes its name from its shape: two crescents joined by a rocky point that resemble the Om symbol from above. It is the most famous of Gokarna’s beaches and is reachable by road as well as on foot.',
          'There are rocky outcrops to sit on, small shacks for a cold drink, and some water-sports operators in season. Watch the sea carefully — currents here can be strong.',
        ],
      },
      {
        h: 'The cliff walk to Half Moon and Paradise',
        p: [
          'From Om Beach, a path climbs over the headland to Half Moon Beach, and on to Paradise Beach beyond — a walk of a couple of hours through scrub and over rocks, with the sea below you the whole way.',
          'Start early, carry water and wear proper shoes rather than flip-flops. Boats from Paradise or Half Moon can bring you back to Om or Kudle, which saves your legs for the evening.',
        ],
      },
      {
        h: 'A serious word on swimming safety',
        p: [
          'The Arabian Sea here is beautiful but not always gentle. Rip currents are common, especially during and just after the monsoon, and drownings unfortunately do happen. Swim only where locals do, never alone, and never after drinking.',
          'Obey any red flags or lifeguard instructions. The beaches are perfectly enjoyable from the shoreline when the sea is rough.',
        ],
      },
      {
        h: 'Food: fish thalis and beach cafés',
        p: [
          'The coastal food is excellent. Fish thalis with fried fish, a coconut-based curry, rice and sol kadhi are the thing to order. Town has good vegetarian restaurants too, serving simple Udupi-style meals.',
          'Beach cafés lean towards travellers’ menus — pancakes, smoothies, wood-fired pizza — and are perfect for a long, lazy lunch facing the sea.',
        ],
      },
      {
        h: 'Day trips: Mirjan Fort and Yana',
        p: [
          'About twenty kilometres away, Mirjan Fort is an overgrown laterite fort with moats and walls slowly being reclaimed by the forest — atmospheric and rarely crowded.',
          'Further inland, Yana is known for two striking black limestone rock formations rising out of the forest. It is a longer outing but worth it for its strangeness.',
        ],
      },
      {
        h: 'When to go and how long to stay',
        p: [
          'October to March is ideal — calm seas, clear skies and pleasant evenings. The monsoon brings heavy rain and rough water, and many beach shacks close. April and May are hot and humid.',
          'Give Gokarna at least two full days after the long drive. The whole point is to slow down, and that takes a little time.',
        ],
        tips: ['Travel overnight with a chauffeur', 'Walk the beach trail in the morning', 'Respect red flags', 'Dress traditionally for the temple'],
      },
    ],
  },

  {
    slug: 'wayanad-travel-guide-from-bangalore',
    seoTitle: 'Wayanad Travel Guide from Bangalore', // <title> tag (≤41 chars + brand)
    place: 'Wayanad',
    title: 'Wayanad: Ancient Carvings, a Heart-Shaped Lake and Kerala’s Green Highlands',
    excerpt:
      'Wayanad mixes prehistory, spice gardens and some of the greenest hills in South India — all within a day’s drive. A guide to a thoughtful, unhurried visit.',
    description:
      'Wayanad travel guide from Bangalore: Chembra Peak heart-shaped lake, Edakkal Caves petroglyphs, Banasura Sagar Dam, Kuruva Island, spice plantations, best time and itinerary.',
    keywords: ['Wayanad trip from Bangalore', 'Wayanad tourist places', 'Edakkal Caves', 'Chembra Peak trek', 'Bangalore to Wayanad cab'],
    date: '2026-09-30',
    hero: { img: `${D}/wayanad`, alt: 'Chembra Peak in Wayanad covered in green grass' },
    facts: { distance: '~280 km', drive: '6 hrs', best: 'Oct – May', stay: '2–3 days' },
    gallery: [
      { after: 3, img: `${B}/wayanad-edakkal`, alt: 'Petroglyphs carved on the rock walls of Edakkal Caves', caption: 'Carvings inside the Edakkal Caves, thousands of years old.' },
      { after: 6, img: `${B}/wayanad-kuruva`, alt: 'Calm water and trees at Kuruva Island', caption: 'Kuruva Island, a cluster of river islands on the Kabini.' },
    ],
    sections: [
      {
        h: 'Why Wayanad feels timeless',
        p: [
          'Wayanad is a high plateau in northern Kerala, ringed by the Western Ghats. Its hills are covered in coffee, tea, pepper and cardamom, and its forests are home to elephants and tigers. But it is also one of the oldest inhabited landscapes in South India, with rock carvings that go back thousands of years.',
          'That mix of the ancient and the very green makes Wayanad feel unlike any other hill district nearby.',
        ],
      },
      {
        h: 'The drive and the forest window',
        p: [
          'From Bengaluru it is around six hours via Mysore and Gundlupet, entering Kerala through the Muthanga forest. This stretch, like Bandipur, is closed to most traffic at night, roughly nine in the evening to six in the morning — plan to cross in daylight.',
          'Watch for deer and elephants along the forest road, and enjoy the change as you climb into Wayanad: suddenly everything is green, and the houses have the sloping tiled roofs of Kerala.',
        ],
      },
      {
        h: 'Edakkal Caves: a gallery from prehistory',
        p: [
          'High on Ambukuthi hill, the Edakkal Caves are not true caves but a deep cleft formed between giant boulders. On the walls are carvings — human figures, animals, symbols — some believed to date back to the Neolithic period.',
          'The climb up is steep and takes thirty to forty-five minutes, partly on steps and partly on rock. Go early, carry water, and check the closing day and visitor limits before you set out.',
        ],
      },
      {
        h: 'Chembra Peak and the heart-shaped lake',
        p: [
          'Chembra is Wayanad’s highest peak, at a little over 2,000 metres. Partway up the trek is a small lake shaped almost perfectly like a heart, which has become one of Kerala’s most photographed spots.',
          'The trek is managed by the forest department, with permits, fixed timings and limited numbers, and it has been closed during some periods for conservation. Check the current status and start early.',
        ],
      },
      {
        h: 'Banasura Sagar Dam',
        p: [
          'Banasura Sagar is often described as the largest earth dam in India. The reservoir is dotted with small islands formed when the valley was flooded, with the Banasura hills rising behind.',
          'A speedboat or pedal boat on the reservoir is a fun hour, especially with children. Mornings are calm and clear before the afternoon clouds roll in.',
        ],
      },
      {
        h: 'Spice gardens and plantation walks',
        p: [
          'Wayanad is spice country. Many homestays and estates offer walks among pepper vines climbing silver oaks, cardamom under the forest canopy, and coffee bushes heavy with red cherries in season.',
          'Buy spices directly from a plantation or a cooperative. Fresh Wayanad pepper and cardamom are noticeably better than what you find in city supermarkets.',
        ],
      },
      {
        h: 'Kuruva Island and the Kabini',
        p: [
          'Kuruva is a cluster of river islands on the Kabini, covered in evergreen forest. Visitors cross on bamboo rafts and walk through the islands on marked paths.',
          'Entry is limited each day and the islands usually close during the monsoon when the river rises. Arrive early to be sure of getting in.',
        ],
      },
      {
        h: 'Waterfalls, lakes and temples',
        p: [
          'Soochipara and Meenmutty falls are beautiful after the rains, while Pookode Lake, a small natural freshwater lake ringed by forest, is calm and pretty for a short boat ride.',
          'Thirunelli Temple, deep in the forest near the Brahmagiri hills, is an ancient Vishnu shrine and a peaceful place to visit early in the day.',
        ],
      },
      {
        h: 'Travelling responsibly in the hills',
        p: [
          'Wayanad’s hills are fragile and the monsoon can be severe. During heavy rain, follow local advisories, avoid trails near steep slopes, and be flexible with plans.',
          'Staying in locally run homestays, eating at small family restaurants and buying from cooperatives helps the communities who look after these hills.',
        ],
      },
      {
        h: 'Best time and a simple itinerary',
        p: [
          'October to May is the best window, with clear days in winter and pleasant weather into spring. The monsoon is lush but wet and less predictable.',
          'Day one: drive in through the forest, settle into your homestay and take a spice walk. Day two: Edakkal Caves in the morning and Banasura Sagar in the afternoon. Day three: Kuruva Island or Pookode Lake, then home before the forest gates close.',
        ],
        tips: ['Cross Muthanga in daylight', 'Check Chembra trek status', 'Edakkal early with water', 'Buy spices from a plantation'],
      },
    ],
  },

  {
    slug: 'munnar-tea-country-guide',
    seoTitle: 'Munnar Travel Guide: Tea Country', // <title> tag (≤41 chars + brand)
    place: 'Munnar',
    title: 'Munnar: Rolling Tea Gardens, Rare Mountain Goats and Mornings Above the Clouds',
    excerpt:
      'Endless tea, cool air and views that make you stop the car every ten minutes. How to see Munnar beyond the crowded viewpoints.',
    description:
      'Munnar travel guide from Bangalore: tea gardens, Eravikulam National Park and Nilgiri tahr, Top Station, Mattupetty, Kolukkumalai sunrise, Neelakurinji, best time and itinerary.',
    keywords: ['Munnar trip from Bangalore', 'Munnar tourist places', 'Eravikulam National Park', 'Kolukkumalai sunrise', 'Bangalore to Munnar cab'],
    date: '2026-10-08',
    hero: { img: `${D}/munnar`, alt: 'Munnar town surrounded by green hills' },
    facts: { distance: '~480 km', drive: '10–11 hrs', best: 'Sep – May', stay: '3 days' },
    gallery: [
      { after: 2, img: `${B}/munnar-tea`, alt: 'Neatly trimmed tea bushes on rolling hills in Munnar', caption: 'The tea gardens that make Munnar famous.' },
      { after: 4, img: `${B}/munnar-eravikulam`, alt: 'Hills and tea estates near Eravikulam National Park', caption: 'The high grasslands around Eravikulam, home of the Nilgiri tahr.' },
    ],
    sections: [
      {
        h: 'Why Munnar is worth the long drive',
        p: [
          'Munnar sits where three mountain streams meet, high in the Western Ghats of Kerala. Over a century ago, the slopes were cleared for tea, and today they roll away in every direction, clipped into neat, glossy green rows.',
          'It is a long journey from Bengaluru, but few places in South India feel so completely different from the city — cool, quiet, and endlessly green.',
        ],
      },
      {
        h: 'The route: Salem, Udumalpet and the sandalwood forests',
        p: [
          'The drive takes ten to eleven hours, usually via Hosur, Salem and Udumalpet, entering Kerala through Chinnar and the sandalwood forests of Marayoor. Marayoor is also known for its jaggery, still made the traditional way — a sweet stop.',
          'This is an ideal trip for a chauffeur-driven car. Leave very early or break the journey overnight; either way, arrive with energy left for the hills.',
        ],
      },
      {
        h: 'Tea gardens and the Tea Museum',
        p: [
          'Start with a walk through the estates. Tea pluckers move along the rows with baskets, and the bushes form patterns that change with the light. Many estates allow you to walk the roads between them — ask locally.',
          'The Tea Museum in town explains how Munnar’s tea industry began and how leaves become the tea in your cup, with machinery and a small factory demonstration. Buy tea here or at estate outlets.',
        ],
      },
      {
        h: 'Eravikulam National Park and the Nilgiri tahr',
        p: [
          'Eravikulam protects high grasslands and shola forest, and is the best place to see the Nilgiri tahr, an endangered mountain goat found only in the Western Ghats. In the Rajamala area, the tahr are often seen close to the path, quite unbothered by visitors.',
          'Anamudi, the highest peak in South India, rises within the park, though climbing it is not permitted. The park usually closes for a few weeks in the calving season, typically around February to March — check before planning around it.',
        ],
      },
      {
        h: 'The Neelakurinji bloom',
        p: [
          'Once every twelve years, the hills around Munnar turn violet-blue when the Neelakurinji shrub flowers all at once. The last major bloom was in 2018, which means the next is expected around 2030.',
          'If your trip coincides with a bloom, book far in advance — it draws visitors from all over the world. If not, the grasslands are beautiful in any season.',
        ],
      },
      {
        h: 'Mattupetty, Echo Point and Kundala',
        p: [
          'The road east from town passes Mattupetty Dam, Echo Point and Kundala Lake, each set among tea estates and eucalyptus. They are popular and can be busy, but the drive itself is gorgeous.',
          'Keep an eye out for wild elephants near the reservoirs, especially in the early morning and evening.',
        ],
      },
      {
        h: 'Top Station: looking into Tamil Nadu',
        p: [
          'At the end of that road, Top Station sits on the edge of the Ghats, with the plains of Tamil Nadu far below. On clear mornings you can see for miles; on misty days, you stand inside the clouds.',
          'Go early, before the mist rises from the valley. It is about an hour’s drive from town.',
        ],
      },
      {
        h: 'Sunrise at Kolukkumalai',
        p: [
          'Kolukkumalai is among the highest tea estates in the world, reached by jeep from near Suryanelli on a rough track. Sunrise from the top, with mist pooling in the valleys below and peaks rising out of it, is one of the great sights of South India.',
          'The jeeps leave well before dawn. Book through your hotel, wear warm clothes, and expect a bumpy ride — regular cars cannot make it.',
        ],
      },
      {
        h: 'Food, weather and what to pack',
        p: [
          'Kerala food here is hearty: appam with stew, puttu and kadala curry, and generous meals. Try cardamom tea and local homemade chocolates.',
          'Munnar is cool year-round, with chilly winter nights. The monsoon from June to August is heavy, with landslide risks on some roads. Pack warm layers, rain gear in the wet months, and good shoes.',
        ],
      },
      {
        h: 'A three-day Munnar itinerary',
        p: [
          'Day one: drive in via Marayoor, arriving by evening. Day two: Eravikulam in the morning, the Tea Museum and estate walks in the afternoon. Day three: Kolukkumalai sunrise, then Mattupetty and Top Station.',
          'With a fourth day, add a slow morning at your hotel or a visit to nearby spice gardens. A comfortable car and an experienced driver turn the long route into part of the holiday.',
        ],
        tips: ['Break the long drive or start very early', 'Eravikulam in the morning', 'Book Kolukkumalai jeeps ahead', 'Pack warm layers'],
      },
    ],
  },

  {
    slug: 'pondicherry-travel-guide-french-quarter',
    seoTitle: 'Pondicherry Travel Guide: French Quarter', // <title> tag (≤41 chars + brand)
    place: 'Pondicherry',
    title: 'Pondicherry: Yellow Walls, Sea Breeze and a Little Corner of France in Tamil Nadu',
    excerpt:
      'Bougainvillea over yellow walls, croissants by the sea and the calm of Auroville. A guide to Pondicherry for people who like to wander.',
    description:
      'Pondicherry travel guide from Bangalore: French Quarter (White Town), Promenade Beach, Sri Aurobindo Ashram, Auroville Matrimandir, Paradise Beach, cafés, best time and itinerary.',
    keywords: ['Pondicherry trip from Bangalore', 'Pondicherry tourist places', 'White Town Pondicherry', 'Auroville Matrimandir', 'Bangalore to Pondicherry cab'],
    date: '2026-10-17',
    hero: { img: `${D}/pondicherry`, alt: 'Pondicherry coastline and Promenade Beach from above' },
    facts: { distance: '~310 km', drive: '6–7 hrs', best: 'Oct – Mar', stay: '2–3 days' },
    gallery: [
      { after: 2, img: `${B}/pondy-whitetown`, alt: 'A street in the French Quarter of Pondicherry', caption: 'Street life at the edge of the French Quarter.' },
      { after: 5, img: `${B}/pondy-matrimandir`, alt: 'Aerial view of the Matrimandir golden sphere in Auroville', caption: 'The Matrimandir at the centre of Auroville.' },
    ],
    sections: [
      {
        h: 'A town that feels like nowhere else in India',
        p: [
          'Pondicherry — Puducherry officially — was a French colony until 1954, and the old French Quarter still looks it: straight streets, mustard-yellow villas, shuttered windows and bougainvillea spilling over garden walls.',
          'Next door is the Tamil Quarter, with its own beautiful old houses and temples. Walking between the two, in an afternoon, is the essence of a Pondicherry trip.',
        ],
      },
      {
        h: 'The drive from Bengaluru',
        p: [
          'It is about six to seven hours, typically via Krishnagiri and Tiruvannamalai. The Arunachaleswarar Temple in Tiruvannamalai, one of the largest temple complexes in India, makes a superb stop on the way.',
          'Leave early and you will be by the sea in time for an evening walk on the promenade.',
        ],
      },
      {
        h: 'White Town: walking the French Quarter',
        p: [
          'The French Quarter is best explored on foot or by bicycle, early in the morning when the light is soft and the streets are quiet. The street names are still French — Rue Romain Rolland, Rue Suffren — and many villas have been restored as boutique hotels and cafés.',
          'Look for the Église de Notre Dame des Anges, the French Institute and the old administrative buildings, and simply wander. Getting a little lost is part of the pleasure.',
        ],
      },
      {
        h: 'Promenade Beach in the evening',
        p: [
          'Along the seafront, Goubert Avenue becomes a long pedestrian promenade in the evenings, when traffic is kept off the beach road. Families stroll, people sit on the rocks, and the breeze off the Bay of Bengal is wonderful after a hot day.',
          'Come back at sunrise too — the sun comes up over the sea here, and the promenade is quiet except for walkers and joggers.',
        ],
      },
      {
        h: 'Sri Aurobindo Ashram',
        p: [
          'The Sri Aurobindo Ashram, founded by the philosopher-yogi and later guided by the Mother, is at the heart of the town. The courtyard with their flower-covered samadhi is a place of deep silence.',
          'Visitors are welcome at set hours. Phones stay off, voices stay low, and many people find it the calmest few minutes of their trip.',
        ],
      },
      {
        h: 'Auroville and the Matrimandir',
        p: [
          'About a half-hour drive north, Auroville is an experimental township founded in 1968, imagined as a place where people from all over the world could live together. At its centre is the Matrimandir, a vast golden sphere set in gardens.',
          'Most visitors walk to the viewing point from the visitor centre. Entry to the inner meditation chamber is limited and needs advance booking — check the current procedure. Spend time in Auroville’s cafés and boutiques too.',
        ],
      },
      {
        h: 'Paradise Beach and the backwaters',
        p: [
          'Paradise Beach is reached by boat from Chunnambar, a short drive south of town. The ride through the backwaters is half the fun, and the beach itself is wide and golden.',
          'Swim only where permitted — the sea along this coast can be rough — and carry water and sun protection, as shade is limited.',
        ],
      },
      {
        h: 'Cafés, bakeries and Franco-Tamil food',
        p: [
          'Pondicherry’s food scene is one of its great joys: proper croissants and baguettes from French bakeries, wood-fired pizza, crêpes, and excellent seafood. Creole dishes blend French and Tamil influences in interesting ways.',
          'For something more local, try a South Indian breakfast in the Tamil Quarter or a fish curry meal at a family restaurant. And yes — eat dessert every day.',
        ],
      },
      {
        h: 'Best time to visit and getting around',
        p: [
          'October to March brings pleasant weather, although the northeast monsoon can bring heavy rain around October and November. Summers are hot and humid.',
          'Rent a bicycle or scooter for the French Quarter, and keep a car for Auroville, Paradise Beach and the drive. Parking in White Town can be tight, so a chauffeur who drops you off and waits nearby is a real comfort.',
        ],
      },
      {
        h: 'A two-day Pondicherry plan',
        p: [
          'Day one: drive via Tiruvannamalai, arrive by afternoon, wander White Town and end on the promenade. Day two: sunrise by the sea, the Ashram, Auroville and the Matrimandir, and a long café lunch. With a third day, add Paradise Beach.',
          'Pondicherry is meant to be savoured slowly. Leave room in your plans for doing nothing at all.',
        ],
        tips: ['Walk White Town at sunrise', 'Book the Matrimandir chamber ahead', 'Promenade in the evening', 'Stop at Tiruvannamalai on the way'],
      },
    ],
  },
];
