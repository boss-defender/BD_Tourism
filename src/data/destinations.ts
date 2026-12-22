export type CategoryId = 'all' | 'wetlands' | 'hills' | 'coast' | 'heritage'
export type PlaceCategory = Exclude<CategoryId, 'all'>

export interface GalleryItem {
  src: string
  caption: string
}

export interface Destination {
  id: string
  name: string
  bn: string
  tagline: string
  summary: string
  category: PlaceCategory
  categoryLabel: string
  division: string
  district: string
  lat: number
  lng: number
  image: string
  gallery: GalleryItem[]
  bestSeason: string
  bestMonths: number[]
  stay: string
  daysMin: number
  gettingThere: string
  nearestHub: string
  signatureFact: string
  badge?: string
  experiences: string[]
  story: string[]
  tip: string
  span: 7 | 5 | 4 | 6
  offset?: boolean
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All places' },
  { id: 'wetlands', label: 'Forests & wetlands' },
  { id: 'hills', label: 'Hills & tea country' },
  { id: 'coast', label: 'Coast & islands' },
  { id: 'heritage', label: 'Living heritage' },
]

const img = (name: string) => `images/${name}.webp`

export const DESTINATIONS: Destination[] = [
  {
    id: 'sundarbans',
    name: 'The Sundarbans',
    bn: 'সুন্দরবন',
    tagline: 'Where the forest breathes with the tide',
    summary: 'A tidal kingdom of mangrove channels, shifting mudflats and misty creeks — the largest mangrove forest on Earth and home of the swimming Bengal tiger.',
    category: 'wetlands',
    categoryLabel: 'Forests & wetlands',
    division: 'Khulna',
    district: 'Khulna · Bagerhat · Satkhira',
    lat: 21.88,
    lng: 89.9,
    image: img('hero-sundarbans'),
    gallery: [
      { src: img('sundarbans-boatman'), caption: 'A boatman poling through a still mangrove channel at dawn' },
      { src: img('sundarbans-tiger'), caption: 'Royal Bengal tiger moving among pneumatophore roots' },
      { src: img('sundarbans-creek'), caption: 'Narrow tidal creek winding beneath salt-water foliage' },
      { src: img('sundarbans-honey'), caption: 'Traditional honey collection deep in the mangrove forest' },
    ],
    bestSeason: 'Nov – Feb',
    bestMonths: [11, 12, 1, 2],
    stay: '3–4 days on a boat',
    daysMin: 3,
    gettingThere: 'Dhaka to Mongla or Khulna by road/train/flight, then a licensed forest vessel',
    nearestHub: 'Mongla port & Khulna city',
    signatureFact: 'UNESCO World Heritage since 1997; Ramsar wetland',
    badge: 'UNESCO World Heritage',
    experiences: [
      'Dawn boat safari past tidal creeks and mudflats as mist lifts off the water',
      'Watchtower stops (such as Katka or Harbaria, as permitted) over open grasslands and deer clearings',
      'Quiet country-boat (dinghy) excursions into narrow, silent mangrove channels',
      'Learn how Golpata palm collectors and mouali honey gatherers read the forest',
    ],
    story: [
      'At the southern lip of the Bengal Delta, where the Ganges, Brahmaputra and Meghna finally surrender their silt to the Bay of Bengal, lies a forest that refuses to stand still. The Sundarbans is shaped twice a day by salt tides: channels widen and narrow, mudbanks appear and vanish, and roots arch above the water like woven lacework. Named for the sundari tree, this is the largest contiguous mangrove ecosystem in the world.',
      'Travelling here is slow by design — you live aboard a vessel, wake to kingfishers and egrets, and measure distance in bends of the river. Royal Bengal tigers are famously elusive in the dense understorey, and that is part of the magic: fresh pugmarks on wet mud, alarm calls echoing across the canopy, and a forest that reminds you how wild it still is.',
    ],
    tip: 'Enter only with licensed tour operators and Forest Department permits. Keep noise low, never feed wildlife, and carry out all plastic waste.',
    span: 7,
  },
  {
    id: 'sajek',
    name: 'Sajek Valley',
    bn: 'সাজেক উপত্যকা',
    tagline: 'An ocean of cloud above the hills',
    summary: 'Perched high in the Rangamati hill country, Sajek is Bangladesh at its most cinematic — sea-of-cloud sunrises, cool pine-scented air and endless folded ridges.',
    category: 'hills',
    categoryLabel: 'Hills & tea country',
    division: 'Chattogram',
    district: 'Baghaichhari · Rangamati',
    lat: 23.38,
    lng: 92.29,
    image: img('hero-sajek'),
    gallery: [
      { src: img('sajek-hut'), caption: 'Hillside lodge looking out over a valley filled with morning cloud' },
      { src: img('sajek-road'), caption: 'Mountain ridge road climbing through layered hill forest' },
      { src: img('sajek-sunset'), caption: 'Last light over distant ridgelines from Sajek' },
    ],
    bestSeason: 'Oct – Feb (post-monsoon clarity)',
    bestMonths: [10, 11, 12, 1, 2],
    stay: '2 nights',
    daysMin: 2,
    gettingThere: 'Dhaka/Chattogram to Khagrachhari or Dighinala, then local 4WD jeeps (Chander Gari)',
    nearestHub: 'Khagrachhari town',
    signatureFact: 'Approx. 450 m elevation on a high hill ridge, bordered by deep valleys',
    experiences: [
      'Pre-dawn climb to a viewpoint for the famous sea-of-clouds sunrise',
      'Open-top jeep ride along winding ridge roads with forested valleys dropping away on both sides',
      'Visit Ruilui Para and Konglak area for sweeping panoramas toward the Mizoram hills',
      'Evening around a bonfire with cool mountain air and star-filled skies',
    ],
    story: [
      'The road to Sajek is a ribbon of tarmac and dust thrown across green shoulders of the Chittagong Hill Tracts. Then, somewhere along the climb, the air turns cooler and the valleys below begin to fill with cloud. At sunrise, hilltops emerge like islands from a soft white ocean — a sight that has earned Sajek its affectionate name, the Kingdom of Clouds.',
      'Sajek is also home to Indigenous communities, including Chakma and Tripura villages, whose terraced jhum cultivation and weaving traditions shape the hillsides. Travel unhurriedly: linger over bamboo-shoot curries and local rice, walk the village paths respectfully, and ask before photographing people or homes.',
    ],
    tip: 'Hill Tracts travel rules and permit requirements can change, especially for foreign passport holders. Confirm current clearance and local check-post procedures before departure.',
    span: 5,
    offset: true,
  },
  {
    id: 'sreemangal',
    name: 'Sreemangal Tea Country',
    bn: 'শ্রীমঙ্গল',
    tagline: 'Emerald hills, rolled by hand and rain',
    summary: 'Bangladesh’s tea capital: sculpted green terraces, shaded forest trails, misty mornings and glasses of legendary layered tea.',
    category: 'hills',
    categoryLabel: 'Hills & tea country',
    division: 'Sylhet',
    district: 'Sreemangal · Moulvibazar',
    lat: 24.31,
    lng: 91.73,
    image: img('sreemangal-hero'),
    gallery: [
      { src: img('tea-terraces'), caption: 'Sculpted rows of tea bushes climbing low hills under shade trees' },
      { src: img('tea-pickers'), caption: 'Tea pluckers harvesting tender leaves in bright green fields' },
      { src: img('tea-trail'), caption: 'Dappled forest path running between tea and shade canopy' },
      { src: img('seven-layer-tea'), caption: 'Seven-layer tea, poured in distinct coloured bands' },
    ],
    bestSeason: 'Oct – Mar (harvest peaks Apr – Nov)',
    bestMonths: [10, 11, 12, 1, 2, 3],
    stay: '2–3 days',
    daysMin: 2,
    gettingThere: 'Direct train or bus from Dhaka to Sreemangal, or fly to Sylhet (Osmani Airport) and drive ~65 km',
    nearestHub: 'Sreemangal town',
    signatureFact: 'One of the highest rainfall areas in Bangladesh, nourishing rolling tea estates',
    experiences: [
      'Walk estate trails through emerald terraces and shaded canopy at first light',
      'Explore Lawachara National Park in search of hoolock gibbons and hornbills with a local guide',
      'Sip authentic seven-layer tea where each layer settles into its own colour and strength',
      'Visit tea factories during the flush season to see withering, rolling and oxidising in action',
    ],
    story: [
      'Around Sreemangal, the flat delta suddenly learns to curve. Tea bushes hug every contour of low hills, clipped into soft waves beneath tall shade trees. Bangladesh’s commercial tea story began here in the nineteenth century, and today the gardens feel both pastoral and alive with work — pluckers moving along the rows, leaf baskets swinging from shoulders, and the sweet malty smell drifting from factory chimneys.',
      'Beyond the tea hedges lies Lawachara, a protected semi-evergreen forest of tall garjan trees, lianas and bamboo. It is one of the best places in South Asia to hear the haunting song of the hoolock gibbon at dawn — a sound that turns a morning walk into something unforgettable.',
    ],
    tip: 'Stay on established estate paths, never pluck leaves without permission, and hire a licensed guide for Lawachara forest trails.',
    span: 4,
  },
  {
    id: 'tanguar',
    name: 'Tanguar Haor',
    bn: 'টাঙ্গুয়ার হাওর',
    tagline: 'A wetland that becomes a mirror sea',
    summary: 'A vast bowl-shaped wetland at the foot of Meghalaya’s hills — glassy water, migratory birds and villages floating between sky and reflection.',
    category: 'wetlands',
    categoryLabel: 'Forests & wetlands',
    division: 'Sylhet',
    district: 'Tahirpur & Dharmapasha · Sunamganj',
    lat: 25.12,
    lng: 91.07,
    image: img('hero-tanguar'),
    gallery: [
      { src: img('tanguar-radial'), caption: 'Wooden boats gathered on clear blue wetland water' },
      { src: img('tanguar-net'), caption: 'A fisherman casting his net on a narrow strip of golden grass' },
      { src: img('tanguar-trees'), caption: 'Submerged trees reflected in still monsoon water' },
      { src: img('tanguar-canoe'), caption: 'Daily canoe life on the open haor' },
    ],
    bestSeason: 'Jul – Oct for water world · Dec – Feb for birds',
    bestMonths: [7, 8, 9, 10, 12, 1, 2],
    stay: '2 days (houseboat overnight)',
    daysMin: 2,
    gettingThere: 'Train/bus from Dhaka to Sylhet, then road to Tahirpur ghat and local boat transfer',
    nearestHub: 'Tahirpur (Sunamganj)',
    signatureFact: 'Ramsar site since June 2000; ~100 km² haor basin at peak monsoon',
    badge: 'Ramsar Wetland',
    experiences: [
      'Spend a night on a traditional wooden houseboat with the sound of water beneath you',
      'Take a sunrise dinghy ride to watch flocks of ducks and waders lift off the water',
      'Spot floating homesteads on raised village mounds and hijal swamp-forest patches',
      'Swim in calm designated stretches and eat freshly caught fish cooked by the boat crew',
    ],
    story: [
      'In the northeast, Bangladesh’s flat plains tip into deep monsoon bowls called haors. For much of the year Tanguar Haor is farmland and shallow water; with the monsoon rains it transforms into a vast inland sea dotted with villages on raised mounds. Beneath the hills of Meghalaya, the horizon stretches so wide that clouds and sky double themselves in the water.',
      'Declared a Ramsar wetland of international importance in 2000, Tanguar shelters well over a hundred fish and bird species, and thousands of migratory waterbirds winter here. Life moves to the rhythm of the boat: schoolchildren commute by dinghy, fishermen mend nets on floating platforms, and dusk turns the water to hammered gold.',
    ],
    tip: 'Tanguar is a fragile Ramsar wetland and home to fishing communities. Choose responsible boat operators, avoid single-use plastics and keep respectful distance from bird roosts.',
    span: 4,
  },
  {
    id: 'ratargul',
    name: 'Ratargul Swamp Forest',
    bn: 'রাটারগুল জলাভূমি',
    tagline: 'Paddle through a flooded emerald cathedral',
    summary: 'A freshwater swamp forest where ancient trees stand knee-deep in water and narrow wooden canoes slip silently beneath twisted roots.',
    category: 'wetlands',
    categoryLabel: 'Forests & wetlands',
    division: 'Sylhet',
    district: 'Gowainghat · Sylhet',
    lat: 24.99,
    lng: 91.65,
    image: img('ratargul-hero'),
    gallery: [
      { src: img('ratargul-school'), caption: 'Children paddling home from school across the open swamp channel' },
      { src: img('ratargul-aerial'), caption: 'Canoes moored along the green peninsula from above' },
      { src: img('ratargul-canopy'), caption: 'Canoe slipping beneath twisting branches and submerged roots' },
      { src: img('ratargul-canoes'), caption: 'Quiet morning moorings at the edge of the swamp forest' },
    ],
    bestSeason: 'Jun – Oct (high water) · Nov – Mar for dry forest walks',
    bestMonths: [6, 7, 8, 9, 10],
    stay: 'Half to full day from Sylhet',
    daysMin: 1,
    gettingThere: 'Sylhet city to Ratargul by CNG/van (~26 km), then local rowboat through the forest',
    nearestHub: 'Sylhet city',
    signatureFact: 'Bangladesh’s best-known freshwater swamp forest, covering roughly 3,300 acres',
    experiences: [
      'Row silently in a narrow wooden canoe beneath low, interlocking branches',
      'Spot snakes, monkeys and kingfishers along waterlogged tree trunks',
      'Climb the watchtower for a bird’s-eye view of the green canopy and waterways',
      'Pair with a visit to nearby tea estates or Bisnakandi’s river valleys',
    ],
    story: [
      'Ratargul feels like a forest turned upside down. During the rainy months the ground vanishes under several feet of fresh water, leaving towering garjan and hijal trees rising straight out of the glassy surface. Canoes glide through corridors of leaves and reflected sky, moving so quietly that a flick of an oar is the loudest sound.',
      'Unlike mangrove forests that live with salt, Ratargul is a freshwater swamp — an increasingly rare ecosystem in South Asia. In winter the water recedes and grassy clearings return; in monsoon, the forest becomes a labyrinth of liquid green that is best experienced from the seat of a small paddle boat.',
    ],
    tip: 'Go early on weekdays for a quieter, less crowded canopy. Wear clothes that can handle a little splash and never lean against fragile branches.',
    span: 4,
  },
  {
    id: 'coxsbazar',
    name: 'Cox’s Bazar',
    bn: 'কক্সবাজার',
    tagline: 'One hundred and twenty kilometres of open horizon',
    summary: 'A sweeping curve of golden sand along the Bay of Bengal, colourful crescent-shaped moon boats and fiery Bay sunsets.',
    category: 'coast',
    categoryLabel: 'Coast & islands',
    division: 'Chattogram',
    district: 'Cox’s Bazar & Teknaf coast',
    lat: 21.43,
    lng: 91.98,
    image: img('cox-hero'),
    gallery: [
      { src: img('cox-moonboat'), caption: 'Painted crescent moon boat (sampan / moon) on the beach' },
      { src: img('cox-sunset'), caption: 'The sun sinking into Bay of Bengal swell' },
      { src: img('cox-dusk'), caption: 'Dusk reflections on wet tidal sand' },
    ],
    bestSeason: 'Oct – Mar (dry, calm sea)',
    bestMonths: [10, 11, 12, 1, 2, 3],
    stay: '2–3 days',
    daysMin: 2,
    gettingThere: 'Direct domestic flight from Dhaka to Cox’s Bazar (~1 hr) or overnight bus/train to Chattogram + road',
    nearestHub: 'Cox’s Bazar Airport (CXB)',
    signatureFact: 'Often cited as the world’s longest natural unbroken sea beach (~120 km)',
    experiences: [
      'Walk beyond the town bustle to quieter stretches around Himchari and Inani with rocky outcrops',
      'Photograph traditional wooden moon boats hauled up at golden hour',
      'Take a local boat trip along the coast when sea conditions permit',
      'Taste fresh Bay of Bengal seafood — rupchanda pomfret, prawns and dry fish markets',
    ],
    story: [
      'Bangladesh’s coastline faces south into one of the world’s great bays, and at Cox’s Bazar that meeting is gloriously uncomplicated: a broad, gently shelving ribbon of sand running all the way down toward Teknaf. Beach towns cluster near the town centre, but drive twenty minutes south and the crowds thin into fishing villages, casuarina groves and long tidal flats.',
      'Look along the tideline and you will see the ocean’s signature craft: crescent-prowed wooden boats painted in bold yellows, blues and reds, rigged with curved sails and colourful flags. At sunset they sit silhouetted against a horizon that turns copper, then violet, then ink.',
    ],
    tip: 'Check local sea conditions and lifeguard guidance before swimming; currents can strengthen during monsoon months. Choose quieter, cleaner beaches further south.',
    span: 6,
  },
  {
    id: 'saintmartin',
    name: 'Saint Martin’s Island',
    bn: 'সেন্ট মার্টিনের দ্বীপ',
    tagline: 'Coconut palms and coral on the far blue edge',
    summary: 'Bangladesh’s only coral island — a tiny, slow-paced isle locally called Narikel Jinjira (Coconut Island), ringed by clear turquoise water.',
    category: 'coast',
    categoryLabel: 'Coast & islands',
    division: 'Chattogram',
    district: 'Saint Martin’s Island · Cox’s Bazar',
    lat: 20.63,
    lng: 92.32,
    image: img('saintmartin-hero'),
    gallery: [
      { src: img('saintmartin-reflection'), caption: 'Fishing boat reflected in glassy shallow water' },
      { src: img('saintmartin-coral'), caption: 'Fossilised coral boulders along the rocky shore' },
      { src: img('saintmartin-palms'), caption: 'Coconut palms and coastal wildflowers above the sand' },
    ],
    bestSeason: 'Nov – Feb (calm crossings & clear skies)',
    bestMonths: [11, 12, 1, 2],
    stay: '1–2 nights',
    daysMin: 2,
    gettingThere: 'Cox’s Bazar or Teknaf to Saint Martin by seasonal ship/launch (services vary by season & official notices)',
    nearestHub: 'Saint Martin’s jetty',
    signatureFact: 'Bangladesh’s southernmost outpost, roughly 3 km² in winter',
    experiences: [
      'Walk or cycle along sandy paths beneath leaning coconut palms',
      'Explore the tide pools and coral-stone formations at Chera Dwip on the southern tip',
      'Watch the island’s fishing fleet return in vivid wooden sampans',
      'Stargaze on an unlit beach with only waves and wind for company',
    ],
    story: [
      'Nine kilometres south of the mainland tip at Teknaf, the sea changes colour. Saint Martin’s Island — Narikel Jinjira to those who love it — is flat, sandy and fringed with coconut palms, its shores paved in places with fossilised coral. Life moves on foot, bicycle and small cart; there are no highways, only tracks of sand and shade.',
      'The island is extraordinarily fragile. Its coral rock and palm groves protect the shoreline from erosion, and freshwater is precious. Visiting thoughtfully — staying on marked paths, never taking coral or shells, and leaving no litter behind — helps ensure this small blue jewel remains whole.',
    ],
    tip: 'Ferry services to Saint Martin operate subject to weather and seasonal government regulations. Always confirm current sailing schedules and visitor rules before planning.',
    span: 6,
    offset: true,
  },
  {
    id: 'kuakata',
    name: 'Kuakata',
    bn: 'কুয়াকাটা',
    tagline: 'The daughter of the sea — sunrise and sunset on one shore',
    summary: 'On the southern edge of Patuakhali, Kuakata’s broad sandy shore looks straight out into the Bay of Bengal for both dawn and dusk.',
    category: 'coast',
    categoryLabel: 'Coast & islands',
    division: 'Barishal',
    district: 'Kalapara · Patuakhali',
    lat: 21.82,
    lng: 90.12,
    image: img('kuakata-hero'),
    gallery: [
      { src: img('kuakata-crimson'), caption: 'Crimson evening sky over Kuakata Bay waters' },
      { src: img('kuakata-moonboats'), caption: 'Fishing boats resting on wide open sand' },
      { src: img('kuakata-herd'), caption: 'Cattle grazing along the sandy coastal flats' },
    ],
    bestSeason: 'Oct – Feb',
    bestMonths: [10, 11, 12, 1, 2],
    stay: '2 days',
    daysMin: 2,
    gettingThere: 'Dhaka to Patuakhali / Kuakata by bus or launch via Barishal (Padma Bridge route)',
    nearestHub: 'Kuakata town',
    signatureFact: 'Around 18 km long and up to 3 km wide — panoramic east-to-west Bay horizon',
    experiences: [
      'Watch sunrise and sunset over open water from the same sweep of beach',
      'Meet the Rakhine community at nearby villages and see traditional weaving',
      'Visit Kuakata’s mangrove/fatara forest patches and Buddhist temples (khyang)',
      'Photograph traditional moon boats with flags against the rising sun',
    ],
    story: [
      'Locally known as Sagar Kanya — Daughter of the Sea — Kuakata has an orientation rare in Bangladesh: its wide, open beach faces the Bay so squarely that early risers watch the sun climb out of the sea and evening strollers watch it sink back into the same expanse. Fishing boats rock offshore while morning mist drifts across the sand.',
      'Kuakata also carries deep cultural memory. Rakhine families who settled along this coast generations ago maintain distinctive weaving traditions and Buddhist shrines, and local legend links the shore to settlement after Arakanese migration. Pair the beach with quiet village visits for a fuller sense of this southern coast.',
    ],
    tip: 'Kuakata’s shoreline shifts with tides and erosion. Swim only in locally advised areas and support village-run homestays and craft cooperatives.',
    span: 5,
  },
  {
    id: 'bagerhat',
    name: 'Bagerhat & Shat Gombuj',
    bn: 'ষাট গম্বুজ মসজিদ',
    tagline: 'A medieval city of brick domes and water tanks',
    summary: 'Fifteen-century Sultanate architecture rises from green lawns on the edge of the Sundarbans — crowned by a mosque of 77 domes on 60 stone pillars.',
    category: 'heritage',
    categoryLabel: 'Living heritage',
    division: 'Khulna',
    district: 'Bagerhat Sadar · Bagerhat',
    lat: 22.68,
    lng: 89.79,
    image: img('bagerhat-hero'),
    gallery: [
      { src: img('bagerhat-corner'), caption: 'Corner tower and low terracotta domes of Shat Gombuj' },
      { src: img('bagerhat-arches'), caption: 'Hypostyle interior of arches and stone columns' },
      { src: img('bagerhat-dome'), caption: 'Weathered brick dome and rounded bastion' },
    ],
    bestSeason: 'Nov – Feb (golden light, mild air)',
    bestMonths: [11, 12, 1, 2],
    stay: '1 full day',
    daysMin: 1,
    gettingThere: 'Dhaka to Khulna by Padma Bridge highway, train or air to Jashore; Bagerhat is ~45 km south of Khulna',
    nearestHub: 'Bagerhat town / Khulna',
    signatureFact: 'Historic Mosque City of Bagerhat — UNESCO World Heritage since 1985',
    badge: 'UNESCO World Heritage',
    experiences: [
      'Step inside the prayer hall of 77 low domes carried on 60 slender stone columns',
      'Walk the grounds of Nine Dome Mosque and the Tomb of Khan Jahan Ali beside Thakur Dighi tank',
      'Explore the terracotta details of Chunakhola and Ronvijoypur mosques',
      'Learn how the lost city of Khalifatabad was reclaimed from mangrove and jungle',
    ],
    story: [
      'In the middle of the 15th century, the saint-general Khan Jahan Ali founded Khalifatabad on a forested edge of the Bengal Delta, digging great tanks, raising causeways and building dozens of mosques in glowing red brick. Today the Historic Mosque City of Bagerhat preserves that ambition — and despite its name, its most famous building carries seventy-seven squat domes over sixty stone pillars.',
      'Step inside Shat Gombuj and the light changes. Eleven arched doorways filter thin ribbons of sun onto a cool, hushed forest of columns and low vaults. Because Bangladesh has almost no natural building stone, basalt pillars and dressed stone here travelled remarkable distances — making every column a quiet feat of medieval engineering.',
    ],
    tip: 'Shat Gombuj remains an active mosque. Dress modestly, remove shoes where required, and plan visits outside peak Friday congregational prayer times.',
    span: 7,
  },
  {
    id: 'paharpur',
    name: 'Paharpur & Somapura',
    bn: 'সোমপুর মহাবিহার',
    tagline: 'A terracotta mandala from the Pala golden age',
    summary: 'Rising like a brick pyramid from North Bengal rice plains, the 8th-century Somapura Mahavihara is one of South Asia’s great monastic ruins.',
    category: 'heritage',
    categoryLabel: 'Living heritage',
    division: 'Rajshahi',
    district: 'Badalgachhi · Naogaon',
    lat: 25.03,
    lng: 88.98,
    image: img('hero-paharpur'),
    gallery: [
      { src: img('paharpur-mist'), caption: 'Pyramidal stupa rising above dawn mist over the plains' },
      { src: img('paharpur-mandala'), caption: 'Top-down aerial view of the cruciform brick geometry' },
      { src: img('paharpur-relief'), caption: 'Carved terracotta plaques set into the temple plinth' },
    ],
    bestSeason: 'Nov – Feb (crisp mornings & low mist)',
    bestMonths: [11, 12, 1, 2],
    stay: 'Half to full day from Rajshahi or Bogura',
    daysMin: 1,
    gettingThere: 'Train or road from Dhaka/Rajshahi to Joypurhat or Bogura, then local transport to Paharpur village',
    nearestHub: 'Joypurhat / Naogaon',
    signatureFact: 'UNESCO World Heritage since 1985; 177 monks’ cells around a vast courtyard',
    badge: 'UNESCO World Heritage',
    experiences: [
      'Circle the vast square quadrangle lined with 177 monastic cells',
      'Climb the stepped approach to study the cruciform temple’s axial symmetry',
      'Search the terracotta friezes for carvings of daily life, animals and deities from over a thousand years ago',
      'Pair with nearby archaeological sites in the Varendra region (such as Mahasthangarh)',
    ],
    story: [
      'Built at the close of the eighth century under the Pala king Dharmapala, Somapura Mahavihara was both a monastery and a monumental teaching university of Mahayana and Vajrayana Buddhism. From above, its central shrine forms an intricate cruciform geometry — almost a three-dimensional mandala drawn in brick and terracotta on a carpet of green.',
      'The ground floor walls once held thousands of carved terracotta plaques: elephants and horses, dancers, musicians, floral scrolls and scenes of village life. Surviving panels still gleam warm red in late-afternoon light, offering an astonishingly intimate portrait of Bengal a millennium ago.',
    ],
    tip: 'Winter mornings often bring low mist over the central stupa — arrive early, bring a light layer, and give yourself an hour for the small museum.',
    span: 4,
  },
  {
    id: 'bandarban',
    name: 'Bandarban Hill Tracts',
    bn: 'বান্দরবন',
    tagline: 'Green ridges, river gorges and high horizons',
    summary: 'Bangladesh’s most mountainous district: mist-wrapped peaks, Sangu river canyons, waterfalls and living Indigenous cultures.',
    category: 'hills',
    categoryLabel: 'Hills & tea country',
    division: 'Chattogram',
    district: 'Bandarban Sadar · Nilgiri · Thanchi · Ruma',
    lat: 22.15,
    lng: 92.22,
    image: img('bandarban-hero'),
    gallery: [
      { src: img('bandarban-ridges'), caption: 'Layered blue-green hill ridges fading into mist' },
      { src: img('bandarban-remakri'), caption: 'Bamboo basket beside a clear mountain stream in Remakri' },
      { src: img('bandarban-pagoda'), caption: 'Golden Buddha Dhatu Jadi pagoda set on a forested hilltop' },
    ],
    bestSeason: 'Oct – Mar (clear skies & dry trails)',
    bestMonths: [10, 11, 12, 1, 2, 3],
    stay: '3–4 days',
    daysMin: 3,
    gettingThere: 'Dhaka to Chattogram by flight/train/bus, then bus to Bandarban (~2 hrs) and local jeeps onward',
    nearestHub: 'Bandarban town',
    signatureFact: 'Highest elevations in Bangladesh, with peaks exceeding 1,000 m near the Myanmar border',
    experiences: [
      'Watch sunrise over layered misty ridges from Nilgiri or Chimbuk',
      'Ride a long-tail boat along the emerald Sangu (Bandarban’s river lifeline)',
      'Trek toward waterfalls and hill villages around Thanchi and Remakri with licensed local guides',
      'Visit Buddha Dhatu Jadi (Golden Temple) and learn about local Marma, Mru, Bawm and Tripura cultures',
    ],
    story: [
      'Travel east from the delta and the land begins to fold — again and again — into parallel green ridges running toward Myanmar and Mizoram. Bandarban is the country’s high country. Rivers like the Sangu carve stone gorges through these folds, clouds pour over saddles like slow waterfalls, and villages cling to slopes above terraced bamboo.',
      'For travellers who love walking, this is Bangladesh’s great frontier. Trails link hill villages and waterfalls, nights are cool, and views stretch across unbroken forested ranges. It is also a deeply diverse cultural landscape: Marma, Mru, Bawm, Tripura and Khumi communities each carry distinct languages, dress and traditions.',
    ],
    tip: 'Many interior routes and treks require registered local guides and advance permissions (especially for foreign visitors). Check current district administration rules and security advisories.',
    span: 4,
  },
  {
    id: 'dhaka',
    name: 'Old Dhaka & Sonargaon',
    bn: 'পুরান ঢাকা ও সোনারগাঁও',
    tagline: 'Pink palaces, Mughal gardens and river-port thunder',
    summary: 'A living museum of Bengal’s capital cities — Lalbagh’s Mughal ramparts, Ahsan Manzil’s pink dome, Sadarghat’s boat chaos and Panam Nagar’s silent lanes.',
    category: 'heritage',
    categoryLabel: 'Living heritage',
    division: 'Dhaka',
    district: 'Dhaka Sadar & Sonargaon · Narayanganj',
    lat: 23.72,
    lng: 90.39,
    image: img('dhaka-hero'),
    gallery: [
      { src: img('ahsan-manzil'), caption: 'Ahsan Manzil, the pink Nawab’s palace on the Buriganga' },
      { src: img('dhaka-tomb'), caption: 'Tomb and mosque architecture within Lalbagh Fort' },
      { src: img('sadarghat-launch'), caption: 'Colourful passenger launch at Sadarghat river port' },
      { src: img('panam-street'), caption: 'Weathered brick colonial facades of Panam Nagar' },
    ],
    bestSeason: 'Nov – Feb (pleasant walking weather)',
    bestMonths: [11, 12, 1, 2],
    stay: '1–2 packed days',
    daysMin: 1,
    gettingThere: 'Central Dhaka — rickshaw, metro rail to nearest corridor, or private car; Sonargaon is ~45 km east',
    nearestHub: 'Dhaka city',
    signatureFact: 'Layered Mughal, colonial and river-port heritage on the Buriganga',
    experiences: [
      'Stroll Lalbagh Fort’s garden axis past the pink Tomb of Pari Bibi and Mughal gateways',
      'Tour Ahsan Manzil’s grand staircase and river-facing halls, then walk to Shankhari Bazar’s Hindu artisans’ lanes',
      'Take a wooden rowboat at dawn on the Buriganga to watch Sadarghat’s launches and ferries come alive',
      'Wander the ghostly, intricate brick streetscape of Panam Nagar in Sonargaon',
    ],
    story: [
      'Dhaka grew on the banks of the Buriganga, and nowhere does its layered past feel closer than here. Seventeenth-century Mughal princes began Lalbagh Fort; nineteenth-century nawabs built the pink neo-classical palace of Ahsan Manzil; and along the waterfront Sadarghat still roars with launches, ferries and wooden sampans that have carried people and goods for centuries.',
      'Just east of the capital lies Sonargaon, once a capital of medieval Bengal and later a prosperous centre of muslin and trade. Its Panam Nagar is a single haunting street of 19th-century merchant mansions — twisted columns, carved brick arches and crumbling pediments — where history feels suspended mid-breath.',
    ],
    tip: 'Start early to beat traffic and heat. Keep valuables tucked away in busy bazaars and Sadarghat crowds, and check museum closing days (often Fridays/Sundays vary).',
    span: 4,
    offset: true,
  },
]

export interface JourneyDay {
  day: string
  title: string
  detail: string
}

export interface Journey {
  id: string
  label: string
  title: string
  daysCount: string
  pace: string
  season: string
  budget: string
  image: string
  summary: string
  placeIds: string[]
  days: JourneyDay[]
}

export const JOURNEYS: Journey[] = [
  {
    id: 'mangrove-heritage-loop',
    label: 'Route I · Southwest delta',
    title: 'Mangrove & Terracotta Loop',
    daysCount: '6 days',
    pace: 'Slow & boat-led',
    season: 'Nov – Feb',
    budget: 'Indicative BDT 28,000–48,000 per person (shared boat)',
    image: img('hero-sundarbans'),
    summary: 'Pair the wild silence of the Sundarbans with Sultanate brickwork at Bagerhat and an uncrowded Bay sunset at Kuakata.',
    placeIds: ['sundarbans', 'bagerhat', 'kuakata'],
    days: [
      { day: 'Day 1', title: 'Dhaka to Khulna & Bagerhat', detail: 'Cross Padma Bridge (or take the overnight train) to Khulna, continue ~45 km south to Bagerhat. Explore Shat Gombuj Mosque in late afternoon light and walk the Nine Dome Mosque grounds.' },
      { day: 'Day 2', title: 'Khalifatabad ruins & into the forest', detail: 'Visit Khan Jahan Ali’s tomb complex and Thakur Dighi, then continue toward Mongla to board your licensed Sundarbans vessel. Anchor in a quiet forest-edge creek for the night.' },
      { day: 'Day 3', title: 'Deep Sundarbans creeks', detail: 'Full day on the water: dawn watchtower visit, country-boat exploration of narrow mangrove channels, birdwatching along mudflats, and sunset from the upper deck.' },
      { day: 'Day 4', title: 'Final canal safari & east to Barishal', detail: 'Early canal excursion before disembarking near Mongla/Khulna. Travel onward through Patuakhali’s green paddy country to Kuakata on the Bay coast.' },
      { day: 'Day 5', title: 'Kuakata slow shore', detail: 'Sunrise on open sand with the moon boats, afternoon visit to Rakhine village weavers and local Buddhist khyang, and sunset over the Bay.' },
      { day: 'Day 6', title: 'Return via river country', detail: 'Morning beach walk and fresh seafood lunch before returning toward Dhaka via Barishal — or extend overnight on a river launch.' },
    ],
  },
  {
    id: 'tea-cloud-wetland',
    label: 'Route II · Northeast heights',
    title: 'Tea Hills, Haor & Cloud Sea',
    daysCount: '6 days',
    pace: 'Moderate · hill & boat days',
    season: 'Oct – Feb',
    budget: 'Indicative BDT 26,000–44,000 per person',
    image: img('sreemangal-hero'),
    summary: 'From emerald tea terraces and rainforest trails to an inland mirror sea, finishing on a ridge above the clouds in Sajek.',
    placeIds: ['sreemangal', 'ratargul', 'tanguar', 'sajek'],
    days: [
      { day: 'Day 1', title: 'Sylhet to Sreemangal tea estates', detail: 'Travel to Sreemangal by morning train or road. Walk shaded tea-garden paths, visit a working factory if in season, and sample seven-layer tea in a local tea stall.' },
      { day: 'Day 2', title: 'Lawachara rainforest & Ratargul', detail: 'Early guided walk in Lawachara to listen for hoolock gibbons. Afternoon return toward Sylhet and a canoe trip under the flooded canopy of Ratargul.' },
      { day: 'Day 3', title: 'Into Tanguar Haor', detail: 'Drive northeast to Tahirpur and board a traditional wooden houseboat. Spend the afternoon drifting between islands of grass and water; watch sunset melt into reflections.' },
      { day: 'Day 4', title: 'Bird dawn & hill transfer', detail: 'Pre-dawn dinghy ride for migratory waterbirds, breakfast on board, then return to Sylhet/Chattogram side for the hill-country transfer toward Rangamati district.' },
      { day: 'Day 5', title: 'Climb to Sajek', detail: 'Jeep climb along steep ridge roads into Sajek. Afternoon walk to Ruilui or village viewpoints, with sunset across endless folds of green hills.' },
      { day: 'Day 6', title: 'Sea of clouds & descent', detail: 'Wake before dawn for the cloud sea at sunrise. After breakfast and village craft stops, descend by jeep toward Khagrachhari and onward to Chattogram.' },
    ],
  },
  {
    id: 'coral-coast-frontier',
    label: 'Route III · Southern frontier',
    title: 'Coral Coast & Hill Frontier',
    daysCount: '7 days',
    pace: 'Active · island & ridge',
    season: 'Nov – Feb',
    budget: 'Indicative BDT 36,000–62,000 per person',
    image: img('saintmartin-hero'),
    summary: 'Fly south to Bangladesh’s longest beach, sail to its tiny coral island, then climb into the Sangu river canyons of Bandarban.',
    placeIds: ['coxsbazar', 'saintmartin', 'bandarban'],
    days: [
      { day: 'Day 1', title: 'Fly to Cox’s Bazar', detail: 'Short domestic hop from Dhaka to the coast. Settle in and head south past Himchari cliffs to quieter sands and sunset at Inani’s rocky shoreline.' },
      { day: 'Day 2', title: 'Sea to Saint Martin’s Island', detail: 'Board the morning vessel (subject to current sailing permissions and weather) toward Saint Martin’s. Afternoon cycle along coconut-lined sand tracks to the coral-stone shore.' },
      { day: 'Day 3', title: 'Chera Dwip & island rhythms', detail: 'Early walk or boat hop to Chera Dwip at low tide. Watch fishing sampans come home, enjoy grilled local fish, and spend an evening under brilliant island stars.' },
      { day: 'Day 4', title: 'Return coast & north to Bandarban', detail: 'Morning sea breeze and beach stroll, then sail back to the mainland. Continue by road through Chattogram into Bandarban’s forested hills.' },
      { day: 'Day 5', title: 'Nilgiri ridges & Sangu river', detail: 'Early viewpoint stop for mist over endless green ridges. Afternoon on the Sangu River — drift past rocky banks and hill settlements in a local boat.' },
      { day: 'Day 6', title: 'Waterfalls & village trails (guided)', detail: 'Guided excursion toward hill streams and waterfalls in the Thanchi/Remakri direction, or gentler day hikes near Bandarban town depending on fitness and permits.' },
      { day: 'Day 7', title: 'Golden pagoda & return', detail: 'Morning visit to Buddha Dhatu Jadi (Golden Temple) on its green hilltop before driving back to Chattogram for onward flight or train to Dhaka.' },
    ],
  },
]

export interface CultureStory {
  id: string
  title: string
  bn: string
  kicker: string
  image: string
  extraImage?: string
  summary: string
  more: string
}

export const CULTURE_FEATURE = {
  title: 'The crimson geometry of harvest',
  bn: 'লাল মরিচের মাঠ',
  kicker: 'Colour · Earth · Labour',
  image: img('culture-chilies'),
  summary: 'From above, Bangladesh’s red chilli-drying yards become abstract paintings — crimson squares divided by earth paths, with workers in bright saris tending carpets of drying pods.',
  more: [
    'Spice drying is both industry and choreography. Freshly harvested red chillies are spread on vast open grounds and courtyards across chilli-growing regions, turned by hand under the sun so they dry evenly without moulding.',
    'The overhead view reveals something almost musical: strict rectangles of scarlet broken by narrow grey lanes, a single figure moving across the grid like a brushstroke. It is a reminder that Bangladesh’s most beautiful patterns are rarely staged — they are made by work, weather and repetition.',
  ],
}

export const CULTURE_STORIES: CultureStory[] = [
  {
    id: 'boishakh',
    title: 'Pohela Boishakh & paper tigers',
    bn: 'পহেলা বৈশাখ',
    kicker: 'New Year · Festival',
    image: img('culture-boishakh'),
    summary: 'On 14 April the whole country turns out in white-and-red saris and panjabis to welcome the Bengali New Year with song, processions and masks.',
    more: 'Born in the Mughal-era land-tax calendar, Pohela Boishakh has become Bangladesh’s most joyful secular celebration. In Dhaka, Ramna Park and the Faculty of Fine Arts fill with revellers before dawn, while the vibrant masked Mangal Shobhajatra procession — declared UNESCO intangible cultural heritage in 2016 — parades giant owls, tigers, fish and suns through the streets to banish evil and welcome renewal. Street stalls sell panta bhat (fermented rice), fried hilsa, pithas and clay bowls of yoghurt.',
  },
  {
    id: 'jamdani-terracotta',
    title: 'Looms & fired-clay poetry',
    bn: 'জামদানি ও টেরাকোটা',
    kicker: 'Craft · UNESCO heritage',
    image: img('culture-jamdani'),
    extraImage: img('culture-terracotta'),
    summary: 'Supple Jamdani muslin woven on pit looms and terracotta bricks carved with epic stories share the same patient hand-eye grammar.',
    more: 'Jamdani weaving — inscribed on UNESCO’s Representative List of Intangible Cultural Heritage in 2013 — supplements sheer cotton warp threads with supplementary weft motifs so fine the flowers appear to float in air. Far north and west, Bengal’s brick-builders carved temple and mosque facades into terracotta friezes of boats, horsemen, floral medallions and dancers. Both crafts turn humble local material — river-basin cotton and delta clay — into geometry you can read by touch.',
  },
  {
    id: 'hilsa-tea',
    title: 'Hilsa on rice & seven-layer tea',
    bn: 'ইলিশ ভাত ও সাত রঙা চা',
    kicker: 'Table of the delta',
    image: img('culture-ilish'),
    extraImage: img('seven-layer-tea'),
    summary: 'A national fish that migrates between river and sea, and a tea glass poured in seven precise stripes.',
    more: 'Few foods carry national identity like ilish — the oily, silver-bellied hilsa shad of the Padma and coastal estuaries, celebrated during the monsoon catch and New Year feasts. Bhapa ilish (steamed hilsa in mustard paste with green chilli) is the classic plate. Follow it inland to Sreemangal, where tea stalls layer different infusions with milk, spices and sugar into seven distinct bands, sipped slowly while looking out over green hills.',
  },
]

export interface MonthInfo {
  short: string
  full: string
  season: string
  rating: number // 1–4 bars
  headline: string
  weather: string
  note: string
  image: string
  placeIds: string[]
}

export const MONTHS: MonthInfo[] = [
  { short: 'Jan', full: 'January', season: 'Cool winter · Peak clarity', rating: 4, headline: 'Crisp mornings, clear hill horizons and birds on every wetland', weather: '13–25°C · Dry, low humidity, occasional morning fog', note: 'Peak season for Tanguar Haor migratory birds, clear views from Sajek, and golden, crowd-free mornings at archaeological sites.', image: img('hero-tanguar'), placeIds: ['tanguar', 'sajek', 'paharpur', 'sundarbans'] },
  { short: 'Feb', full: 'February', season: 'Late winter · Festival bloom', rating: 4, headline: 'Mild days, blooming flowers and comfortable heritage walks', weather: '16–28°C · Dry and sunny with warm afternoons', note: 'Language Martyrs’ Day (21 February) and spring blossoms colour the cities; ideal for Bagerhat, Old Dhaka and Saint Martin’s.', image: img('bagerhat-hero'), placeIds: ['bagerhat', 'dhaka', 'saintmartin', 'kuakata'] },
  { short: 'Mar', full: 'March', season: 'Early spring · Warm breeze', rating: 3, headline: 'Warm southern coastlines and fresh spring greenery', weather: '20–31°C · Mostly dry, warming inland afternoons', note: 'Good beach weather in Cox’s Bazar and Kuakata before peak heat; tea estates begin preparing for the new flush.', image: img('cox-hero'), placeIds: ['coxsbazar', 'kuakata', 'sreemangal'] },
  { short: 'Apr', full: 'April', season: 'High spring · New Year heat', rating: 3, headline: 'Pohela Boishakh colour and peak tea-season activity', weather: '24–34°C · Hot, humid, occasional Kalbaishakhi thunderstorms', note: 'Pohela Boishakh falls on 14 April — unmatched cultural energy in Dhaka. Tea gardens are in vigorous spring flush; beaches best in early mornings.', image: img('culture-boishakh'), placeIds: ['dhaka', 'sreemangal', 'saintmartin'] },
  { short: 'May', full: 'May', season: 'Pre-monsoon · Mango & storm', rating: 2, headline: 'Mangoes ripen as dramatic pre-monsoon clouds build over the haors', weather: '25–35°C · Hot, humid, heavy afternoon squalls', note: 'Travellers who love mango season enjoy village orchards; sea crossings can be choppy, so keep coastal plans flexible and monitor weather alerts.', image: img('tanguar-net'), placeIds: ['tanguar', 'sreemangal'] },
  { short: 'Jun', full: 'June', season: 'Monsoon onset · Rivers swell', rating: 2, headline: 'First monsoon rains green every hill and fill the swamp forests', weather: '25–32°C · Frequent rain showers & high humidity', note: 'Ratargul begins filling with water and tea hills turn luminous emerald. Pack rain gear and expect slower road transfers.', image: img('ratargul-hero'), placeIds: ['ratargul', 'sreemangal'] },
  { short: 'Jul', full: 'July', season: 'Deep monsoon · Liquid land', rating: 2, headline: 'Hilsa season, full watercourses and waterfalls at their thunderous best', weather: '26–32°C · Heavy, sustained monsoon rainfall', note: 'The true haor experience: Tanguar becomes a vast inland sea. Monsoon hilsa is at its peak on the Padma; boat safety and flexible schedules are essential.', image: img('hero-tanguar'), placeIds: ['tanguar', 'ratargul', 'bandarban'] },
  { short: 'Aug', full: 'August', season: 'Monsoon heart · Saturated green', rating: 2, headline: 'Emerald swamps, mirror waters and dramatic rain-washed skies', weather: '26–32°C · Regular heavy rain with bright dry intervals', note: 'Stunning moody photography in wetlands and hill forests when rain pauses, but river crossings and island ferries can face weather delays.', image: img('ratargul-canopy'), placeIds: ['ratargul', 'tanguar', 'sundarbans'] },
  { short: 'Sep', full: 'September', season: 'Late monsoon · Golden turning', rating: 3, headline: 'Wetlands brim high while skies begin to clear toward month’s end', weather: '25–32°C · Declining rainfall, warm & humid', note: 'Water levels in Tanguar and Ratargul are still high and scenic; rice paddies turn golden-green across the delta.', image: img('tanguar-canoe'), placeIds: ['tanguar', 'ratargul', 'bandarban'] },
  { short: 'Oct', full: 'October', season: 'Post-monsoon · First clarity', rating: 3, headline: 'Washed-clean air, full rivers and Sajek’s cloud season begins', weather: '22–31°C · Pleasant, easing humidity, blue skies returning', note: 'One of the best shoulder months: Sajek’s sea of clouds returns, rivers run full and green, and coastal breezes cool down.', image: img('hero-sajek'), placeIds: ['sajek', 'bandarban', 'sreemangal', 'coxsbazar'] },
  { short: 'Nov', full: 'November', season: 'Early winter · Prime window opens', rating: 4, headline: 'Golden light everywhere from mangrove creeks to coral shores', weather: '18–29°C · Dry, clear, gentle humidity', note: 'Arguably Bangladesh’s best all-round travel month: comfortable walking, calm seas, crisp hill air and opening Sundarbans safari conditions.', image: img('hero-sundarbans'), placeIds: ['sundarbans', 'sajek', 'saintmartin', 'kuakata', 'bagerhat'] },
  { short: 'Dec', full: 'December', season: 'Winter · Peak travel month', rating: 4, headline: 'Glassy mornings, low mist over heritage and clear blue horizons', weather: '14–26°C · Cool, dry and sunny after misty dawns', note: 'Excellent for Sundarbans boat safaris, winter birding in Tanguar Haor, Saint Martin’s sailing windows and misty mornings at Somapura Mahavihara.', image: img('paharpur-mist'), placeIds: ['sundarbans', 'tanguar', 'saintmartin', 'paharpur', 'dhaka'] },
]
