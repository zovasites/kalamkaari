import type { ProductCategoryMeta, SaleProduct } from '../types/catalog';

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: 'material',
    code: 'A',
    name: 'Material Collections',
    shortLabel: 'Materials',
    subtitle: 'Brass, Bronze, Marble, Clay & More',
    description:
      'Explore handcrafted home accents shaped in timeless metals, natural stones, warm clay, and woven bamboo.',
    coverImage: '/images/mat-brass.jpg',
  },
  {
    id: 'wooden',
    code: 'B',
    name: 'Wooden Collections',
    shortLabel: 'Wooden',
    subtitle: 'Teak, Rose Wood, Pine & Crafted Wood',
    description:
      'Richly grained wooden artistry spanning heirloom teak, dark rosewood, smooth pine, and sculpted decor.',
    coverImage: '/images/wood-teak-rosewood.jpg',
  },
  {
    id: 'decorative',
    code: 'C',
    name: 'Decorative Collections',
    shortLabel: 'Decorative',
    subtitle: 'Seer Plates, Wall Art, Clocks & Antiques',
    description:
      'Statement pieces, festive door hangings, tranquil tabletop waterfalls, frames, and vintage treasures.',
    coverImage: '/images/decor-seer-plates.jpg',
  },
  {
    id: 'traditional',
    code: 'D',
    name: 'Traditional & Cultural Collections',
    shortLabel: 'Traditional',
    subtitle: 'Channapatna, Pooja Items & God Statues',
    description:
      'Sacred pooja essentials, reverent deity idols, and vibrant South Indian cultural handicrafts.',
    coverImage: '/images/trad-god-statues.jpg',
  },
];

/**
 * Sale product catalog.
 * IMPORTANT: No prices, stock quantities, availability, or unverified specs are invented.
 * All optional fields (`price`, `inStock`, `stockQuantity`, `specifications`) are left
 * intentionally undefined so they can be populated later through a real admin backend.
 */
export const SALE_PRODUCTS: SaleProduct[] = [
  // A. Material Collections
  {
    id: 'mat-clay',
    slug: 'clay-products',
    name: 'Clay Products',
    category: 'material',
    shortDescription:
      'Earthy handcrafted clay decor pieces that add organic warmth and rustic Indian charm to living spaces.',
    imageUrl: '/images/mat-clay-bamboo.jpg',
    imageAlt: 'Handcrafted Indian clay and terracotta decorative home decor pieces',
    featured: true,
    tags: ['clay', 'terracotta', 'earthy', 'handmade'],
  },
  {
    id: 'mat-clay-decorative-owls',
    slug: 'clay-decorative-owls',
    name: 'Clay Decorative Owls',
    category: 'material',
    shortDescription:
      'Whimsical hand-painted clay owl couple figurines dressed in cheerful folk attire—perfect for bookshelves, study desks, and gifting.',
    longDescription:
      'Add warmth and playful personality to living room shelves, reading corners, and kids’ spaces with our Clay Decorative Owls pair. Hand-painted in charming rustic colors with expressive eyes, dungarees, scarves, and a miniature pot accent, each set makes a delightful housewarming or return gift.',
    imageUrl: '/images/mat-clay-decorative-owls.jpg',
    imageAlt: 'Kalamkaari Home Decor pair of whimsical hand-painted clay decorative owl figurines',
    featured: true,
    tags: ['clay decorative owls', 'clay', 'owls', 'owl', 'terracotta', 'figurines', 'showpiece', 'gift'],
  },
  {
    id: 'mat-clay-decorative-buddhas',
    slug: 'clay-decorative-buddhas',
    name: 'Clay Decorative Buddhas',
    category: 'material',
    shortDescription:
      'Charming set of three glossy teal floral-robed baby Buddha monk figurines symbolizing see no evil, hear no evil, and speak no evil.',
    longDescription:
      'Bring lighthearted wisdom and cheerful charm to shelves, coffee tables, office desks, and gifting hampers with our Clay Decorative Buddhas trio. Glazed in deep teal-green with delicate coral-orange blossoms and joyful expressions, this playful monk set makes an endearing housewarming or return gift.',
    imageUrl: '/images/mat-clay-decorative-buddhas.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of glossy teal floral-robed clay baby Buddha monk figurines',
    featured: true,
    tags: ['clay decorative buddhas', 'clay', 'buddha', 'baby buddha', 'monk', 'set of 3', 'showpiece', 'gift'],
  },
  {
    id: 'mat-clay-decorative-hand',
    slug: 'clay-decorative-hand',
    name: 'Clay Decorative Hand',
    category: 'material',
    shortDescription:
      'Sculptural stone-gray cupped clay hand bowl—ideal for floating candles, potpourri, succulents, keys, or minimalist console styling.',
    longDescription:
      'Bring artistic calm and contemporary character to coffee tables, entryways, and sideboards with this Clay Decorative Hand bowl. Sculpted in a serene matte stone-gray finish with realistic cupped palms, it serves gracefully as a trinket dish, tealight holder, succulent planter, or thoughtful housewarming gift.',
    imageUrl: '/images/mat-clay-decorative-hand.jpg',
    imageAlt: 'Kalamkaari Home Decor sculptural stone-gray cupped clay decorative hand bowl',
    featured: true,
    tags: ['clay decorative hand', 'clay', 'hand bowl', 'cupped hands', 'planter', 'trinket dish', 'minimalist', 'gift'],
  },
  {
    id: 'mat-clay-decorative-toys',
    slug: 'clay-decorative-toys',
    name: 'Clay Decorative Toys',
    category: 'material',
    shortDescription:
      'Playful hand-painted clay animal and bird pairs alongside intricately etched terracotta pots, miniature vases, musical accents, and folk vessels.',
    longDescription:
      'Brighten desks, shelves, consoles, and return-gift hampers with our Clay Decorative Toys & Terracotta collection. Choose from cheerful hand-painted owl, kitten, and red bird figurine pairs or black-and-terracotta etched decorative pots, miniature vases, painted lotus vessels, and wooden folk accents.',
    imageUrl: '/images/mat-clay-decorative-toys.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted clay decorative toy pairs including owls, white kittens, and red bird figurines',
    galleryImages: [
      {
        url: '/images/mat-clay-decorative-toys.jpg',
        alt: 'Kalamkaari Home Decor hand-painted clay decorative toy pairs including owls, white kittens, and red bird figurines',
        label: 'Hand-Painted Animal & Bird Pairs',
      },
      {
        url: '/images/mat-clay-decorative-toys-2.jpg',
        alt: 'Kalamkaari Home Decor etched black-and-terracotta clay pots, vases, lotus vessel, and miniature musical instruments',
        label: 'Etched Terracotta Pots & Vases',
      },
    ],
    featured: true,
    tags: ['clay decorative toys', 'clay', 'terracotta', 'pots', 'vases', 'toys', 'owls', 'cats', 'kittens', 'birds', 'return gift', 'gift'],
  },
  {
    id: 'mat-clay-decorative-items',
    slug: 'clay-decorative-items',
    name: 'Clay Decorative Items',
    category: 'material',
    shortDescription:
      'Extensive showroom display of colorful clay planters, donut vases, Buddha-head pots, scalloped terracotta dishes, painted masks, and earthen decor.',
    longDescription:
      'Explore our full showroom assortment of Clay Decorative Items curated for modern homes, balconies, and traditional corners. Shelves include glossy elephant and Buddha-head planters, minimalist ceramic donut vases, terracotta serving bowls, Kathakali wall masks, hand-painted earthen pots, and charming tabletop bird figurines.',
    imageUrl: '/images/mat-clay-decorative-items.jpg',
    imageAlt: 'Kalamkaari Home Decor showroom shelves stocked with clay planters, vases, Buddha-head pots, terracotta dishes, and folk decor',
    imageFit: 'contain',
    galleryImages: [
      {
        url: '/images/mat-clay-decorative-items.jpg',
        alt: 'Kalamkaari Home Decor showroom shelves stocked with clay planters, vases, Buddha-head pots, terracotta dishes, and folk decor',
        label: 'Showroom Clay & Ceramic Shelves',
      },
      {
        url: '/images/mat-clay-decorative-items-2.jpg',
        alt: 'Kalamkaari Home Decor carved terracotta clay flower vase, scalloped bowl, elephant figurine, and pierced lattice candle lantern',
        label: 'Carved Terracotta Decor Ensemble',
      },
    ],
    featured: true,
    tags: ['clay decorative items', 'clay', 'terracotta', 'carved vase', 'lantern', 'scalloped bowl', 'planters', 'vases', 'donut vase', 'kathakali', 'pots', 'showroom', 'gift'],
  },
  {
    id: 'mat-clay-decorative-hundis',
    slug: 'clay-decorative-hundis',
    name: 'Clay Decorative Hundis',
    category: 'material',
    shortDescription:
      'Vibrant glazed clay lotus-shaped hundis (money boxes) paired with colorful pierced clay tealight globes and floral incense domes.',
    longDescription:
      'Blend festive color with everyday charm in our Clay Decorative Hundis collection. Featuring glossy pink and lime-green lotus coin banks (undiyal / hundi) alongside perforated clay tealight lamps and floral incense burners in cobalt blue, mint, lavender, peach, and warm ivory tones.',
    imageUrl: '/images/mat-clay-decorative-hundis.jpg',
    imageAlt: 'Kalamkaari Home Decor colorful clay lotus hundis, money boxes, and pierced clay tealight globes',
    featured: true,
    tags: ['clay decorative hundis', 'hundi', 'undiyal', 'money box', 'clay', 'lotus', 'tealight', 'incense', 'gift'],
  },
  {
    id: 'mat-clay-decorative-statues',
    slug: 'clay-decorative-statues',
    name: 'Clay Decorative Statues',
    category: 'material',
    shortDescription:
      'Hand-painted traditional clay Kamadhenu (sacred cow and calf) statue adorned with a crimson-and-gold scrollwork blanket and turquoise border.',
    longDescription:
      'Celebrate warmth, abundance, and South Indian folk artistry with our Clay Decorative Statues collection. This glossy hand-painted Kamadhenu cow and calf sculpture features delicate gold filigree motifs over a royal red saddle blanket, painted brow jewelry, and vibrant green base accents—ideal for golu displays, living rooms, and housewarming gifts.',
    imageUrl: '/images/mat-clay-decorative-statues.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted clay Kamadhenu cow and calf decorative statue',
    featured: true,
    tags: ['clay decorative statues', 'clay', 'kamadhenu', 'cow and calf', 'statue', 'golu', 'traditional', 'gift'],
  },
  {
    id: 'mat-clay-elephant-statue',
    slug: 'clay-elephant-statue',
    name: 'Clay Elephant Statue',
    category: 'material',
    shortDescription:
      'Handcrafted terracotta clay elephant statues available in antique-finish bell-garlanded styles and classic natural red terracotta raised-trunk pairs.',
    longDescription:
      'Bring warmth, prosperity, and timeless South Indian craft to entryways, consoles, and living rooms with our Clay Elephant Statue collection. Choose from earthy antique-finish elephants with sculpted olive-green headpieces and bell harnesses, or natural red terracotta raised-trunk pairs with intricate relief carvings—ideal as focal decor or auspicious gifts.',
    imageUrl: '/images/mat-clay-elephant-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of antique-finish handcrafted terracotta clay elephant statues with olive green and gold accents',
    imageFit: 'contain',
    galleryImages: [
      {
        url: '/images/mat-clay-elephant-statue.jpg',
        alt: 'Kalamkaari Home Decor trio of antique-finish handcrafted terracotta clay elephant statues with olive green and gold accents',
        label: 'Antique-Finish Clay Elephants',
      },
      {
        url: '/images/mat-clay-elephant-statue-2.jpg',
        alt: 'Kalamkaari Home Decor pair of natural red terracotta carved clay elephant statues with raised trunks',
        label: 'Natural Terracotta Raised-Trunk Pair',
      },
    ],
    featured: true,
    tags: ['clay elephant statue', 'clay elephant', 'elephant', 'terracotta', 'clay', 'statue', 'antique finish', 'raised trunk', 'home decor', 'gift'],
  },
  {
    id: 'mat-clay-horse-statue',
    slug: 'clay-horse-statue',
    name: 'Clay Horse Statue',
    category: 'material',
    shortDescription:
      'Traditional South Indian handcrafted terracotta clay horse statues (Ayyanar kuthirai pair) with intricate relief harnesses, sculpted bells, and curled tails.',
    longDescription:
      'Celebrate authentic Tamil Nadu folk craft with our Clay Horse Statue collection. Hand-sculpted in rich natural red terracotta with raised floral saddle reliefs, braided neck harnesses, and ornamental bell bands, this traditional Ayyanar horse pair adds unmistakable heritage warmth to courtyards, entryways, verandas, and ethnic living spaces.',
    imageUrl: '/images/mat-clay-horse-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor pair of traditional South Indian handcrafted terracotta clay horse statues with carved harnesses and bells',
    imageFit: 'contain',
    featured: true,
    tags: ['clay horse statue', 'clay horse', 'horse', 'ayyanar horse', 'kuthirai', 'terracotta', 'clay', 'statue', 'folk art', 'traditional', 'gift'],
  },
  {
    id: 'mat-clay-water-jugs',
    slug: 'clay-water-jugs',
    name: 'Clay Water Jugs',
    category: 'material',
    shortDescription:
      'Handcrafted terracotta clay water jugs with lids, natural cork-stoppered clay water bottles, and hand-painted artistic earthen bottles.',
    longDescription:
      'Embrace natural, earthy living with our Clay Water Jugs collection. Featuring a classic spouted terracotta pitcher with fitted lid, minimalist unglazed clay water bottles with cork stoppers, and a hand-painted sunset silhouette bottle, these eco-friendly earthen vessels bring timeless charm to dining tables and kitchens.',
    imageUrl: '/images/mat-clay-water-jugs.jpg',
    imageAlt: 'Kalamkaari Home Decor terracotta clay spouted water jug with lid, cork-stoppered clay bottles, and hand-painted sunset bottle',
    imageFit: 'contain',
    featured: true,
    tags: ['clay water jugs', 'clay water jug', 'clay bottle', 'terracotta bottle', 'terracotta', 'clay', 'kitchenware', 'eco-friendly', 'water jug'],
  },
  {
    id: 'mat-ceramic-jars',
    slug: 'ceramic-jars',
    name: 'Ceramic Jars',
    category: 'material',
    shortDescription:
      'Colorful hand-painted glazed ceramic jars (barnis) with fitted lids in floral, striped, and classic brown pickle-jar styles.',
    longDescription:
      'Brighten kitchen shelves, dining tables, and gifting hampers with our hand-painted Ceramic Jars collection. Spanning ribbed lime-green floral jars, bright yellow and orange lidded canisters, bold black-and-white prints, classic brown glazed pickle barnis, and rose-painted jars, each piece blends everyday utility with cheerful artisanal color.',
    imageUrl: '/images/mat-ceramic-jars.jpg',
    imageAlt: 'Kalamkaari Home Decor shelves of colorful hand-painted glazed ceramic jars and lidded barnis',
    featured: true,
    tags: ['ceramic jars', 'ceramic', 'barni', 'pickle jar', 'kitchenware', 'storage', 'handmade', 'gift'],
  },
  {
    id: 'mat-ceramic-tea-cups',
    slug: 'ceramic-tea-cups',
    name: 'Ceramic Tea Cups',
    category: 'material',
    shortDescription:
      'Assorted glazed ceramic tea cups and coffee mugs featuring fluted olive, red floral dimpled, geometric, birthday message, and 3D succulent designs.',
    longDescription:
      'Make everyday chai, coffee, and gifting feel special with our Ceramic Tea Cups collection. Explore fluted olive-green stoneware mugs, white dimpled red-floral cups, geometric wave cups, cheerful birthday mugs with bright orange interiors, and cream ceramic cups adorned with sculpted 3D botanical accents.',
    imageUrl: '/images/mat-ceramic-tea-cups.jpg',
    imageAlt: 'Kalamkaari Home Decor assortment of five glazed ceramic tea cups and coffee mugs in floral, fluted, geometric, and sculpted styles',
    featured: true,
    tags: ['ceramic tea cups', 'ceramic cups', 'tea cup', 'coffee mug', 'mug', 'ceramic', 'kitchenware', 'birthday gift', 'gift'],
  },
  {
    id: 'mat-ceramic-decorative-urlis',
    slug: 'ceramic-decorative-urlis',
    name: "Ceramic Decorative Urli's",
    category: 'material',
    shortDescription:
      'Hand-painted pedestal ceramic decorative urlis featuring vibrant floral, pink-and-black, and ivory geometric borders adorned with hanging miniature bells.',
    longDescription:
      'Elevate entry consoles, pooja spaces, and festive centerpieces with our hand-painted Ceramic Decorative Urlis. Offered in vibrant black, magenta, and purple floral bowls or serene ivory-white geometric designs, each pedestal urli features charming hanging bells and beaded accents—ready for floating flowers, petals, or tealights.',
    imageUrl: '/images/mat-ceramic-decorative-urlis.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of hand-painted pedestal ceramic decorative urlis with hanging miniature bells and floral borders',
    imageFit: 'contain',
    featured: true,
    tags: ['ceramic decorative urlis', 'ceramic urli', 'urli', 'urli bowl', 'pedestal urli', 'hanging bells', 'ceramic', 'floating flowers', 'festive', 'gift'],
  },
  {
    id: 'mat-poly-resin',
    slug: 'poly-resin',
    name: 'Poly Resin',
    category: 'material',
    shortDescription:
      'Finely sculpted poly resin decor figurines and showpieces blending intricate detailing with contemporary finishes.',
    imageUrl: '/images/about-showroom.jpg',
    imageAlt: 'Sculpted poly resin decorative figurines and traditional accents',
    tags: ['poly resin', 'showpiece', 'contemporary'],
  },
  {
    id: 'mat-polyresin-horse-statue',
    slug: 'polyresin-horse-statue',
    name: 'Polyresin Horse Statue',
    category: 'material',
    shortDescription:
      'Dynamic rearing polyresin horse showpieces in metallic gold and royal white-and-gold finishes mounted on sleek black display pedestals.',
    longDescription:
      'Symbolizing energy, momentum, and success, our Polyresin Horse Statue collection brings refined sculptural flair to living rooms, reception counters, and executive desks. Available in shimmering antique gold and pearl-white with ornate red-and-gold saddle accents, each piece rests on a contrasting matte-black base.',
    imageUrl: '/images/mat-polyresin-horse-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor rearing golden and white-and-gold polyresin horse statues on black pedestals',
    featured: true,
    tags: ['polyresin horse statue', 'poly resin', 'horse', 'statue', 'vastu', 'showpiece', 'gift'],
  },
  {
    id: 'mat-polyresin-decorative-statue',
    slug: 'polyresin-decorative-statue',
    name: 'Polyresin Decorative Statue',
    category: 'material',
    shortDescription:
      'Ornate pearl-white and gold polyresin bullock cart centerpiece with colorful floral accents and four golden-lid serving jars on a festive base.',
    longDescription:
      'Make festive serving and gifting truly memorable with this Polyresin Decorative Statue. Featuring twin hand-painted white-and-gold bullocks drawing a floral-bejeweled golden cart carrying four glass dry-fruit or condiment jars, it doubles as a joyful dining centerpiece and luxury wedding or housewarming gift.',
    imageUrl: '/images/mat-polyresin-decorative-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor pearl-white and gold polyresin bullock cart dry-fruit jar serving showpiece',
    featured: true,
    tags: ['polyresin decorative statue', 'poly resin', 'bullock cart', 'dry fruit', 'jars', 'serving', 'wedding', 'gift'],
  },
  {
    id: 'mat-polyresin-adiyogi-shiva',
    slug: 'polyresin-adiyogi-shiva-statue',
    name: 'Polyresin Adiyogi Shiva Statue',
    category: 'material',
    shortDescription:
      'Serene matte-black polyresin Adiyogi Shiva bust featuring the crescent moon, golden earrings, sacred serpent, and rudraksha mala detailing.',
    longDescription:
      'Bring calm spiritual presence to living rooms, meditation corners, car dashboards, and office desks with this Polyresin Adiyogi Shiva Statue. Finished in satin obsidian black with contrasting ivory crescent moon, antique-gold ear ornaments, sculpted serpent, and textured rudraksha garland.',
    imageUrl: '/images/mat-polyresin-adiyogi-shiva.jpg',
    imageAlt: 'Kalamkaari Home Decor matte-black polyresin Adiyogi Shiva statue with crescent moon, serpent, and rudraksha mala',
    featured: true,
    tags: ['polyresin adiyogi shiva statue', 'adiyogi', 'shiva', 'poly resin', 'statue', 'idol', 'pooja', 'meditation', 'gift'],
  },
  {
    id: 'mat-polyresin-shiva-statue',
    slug: 'polyresin-shiva-statue',
    name: 'Polyresin Shiva Statue',
    category: 'material',
    shortDescription:
      'Hand-painted polyresin meditating Lord Shiva statues available in sky-blue Trishul and glossy ivory Ganga-flow styles.',
    longDescription:
      'Invite stillness, strength, and sacred serenity into your home altar or meditation room with our Polyresin Shiva Statue collection. Choose between the serene sky-blue Shiva with trishul and damaru or the glossy ivory meditating Shiva featuring flowing Ganga, twin serpents, rudraksha malas, and sculpted tiger-skin pedestal.',
    imageUrl: '/images/mat-polyresin-shiva-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted polyresin meditating Lord Shiva statue with trishul and rudraksha malas',
    galleryImages: [
      {
        url: '/images/mat-polyresin-shiva-statue.jpg',
        alt: 'Kalamkaari Home Decor hand-painted polyresin meditating Lord Shiva statue with trishul and rudraksha malas',
        label: 'Sky-Blue Shiva with Trishul',
      },
      {
        url: '/images/mat-polyresin-shiva-statue-2.jpg',
        alt: 'Kalamkaari Home Decor glossy ivory polyresin meditating Lord Shiva statue with flowing Ganga and twin serpents',
        label: 'Ivory Shiva with Ganga Flow',
      },
      {
        url: '/images/mat-polyresin-shiva-statue-3.jpg',
        alt: 'Kalamkaari Home Decor matte-black polyresin Shivalingam with Om symbol, garland, and rose-pink lotus pedestal',
        label: 'Shivalingam with Lotus Base',
      },
      {
        url: '/images/mat-polyresin-shiva-statue-4.jpg',
        alt: 'Kalamkaari Home Decor hand-painted polyresin Shiva Parivar family statue with Parvati, Ganesha, Muruga, and Shivalingam',
        label: 'Shiva Parivar Family Idol',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin shiva statue', 'shiva', 'shiva parivar', 'parvati', 'shivalingam', 'lingam', 'mahadev', 'ganga', 'trishul', 'poly resin', 'statue', 'idol', 'pooja', 'meditation', 'gift'],
  },
  {
    id: 'mat-polyresin-buddha-statue',
    slug: 'polyresin-buddha-statue',
    name: 'Polyresin Buddha Statue',
    category: 'material',
    shortDescription:
      'Serene meditating polyresin Buddha statues in pure ivory-white and warm sandstone-and-cream draped-robe finishes.',
    longDescription:
      'Invite peace, balance, and quiet elegance to living rooms, entryways, yoga studios, and meditation corners with our Polyresin Buddha Statue collection. Choose between pure satin ivory-white or warm antique sandstone with flowing cream robes and finely sculpted curls.',
    imageUrl: '/images/mat-polyresin-buddha-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor serene white polyresin meditating Buddha statue with flowing robes',
    galleryImages: [
      {
        url: '/images/mat-polyresin-buddha-statue.jpg',
        alt: 'Kalamkaari Home Decor serene white polyresin meditating Buddha statue with flowing robes',
        label: 'Satin Ivory-White Buddha',
      },
      {
        url: '/images/mat-polyresin-buddha-statue-2.jpg',
        alt: 'Kalamkaari Home Decor warm sandstone and cream-robed polyresin meditating Buddha statue',
        label: 'Sandstone & Cream-Robe Buddha',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin buddha statue', 'buddha', 'white buddha', 'sandstone buddha', 'poly resin', 'statue', 'meditation', 'peace', 'gift'],
  },
  {
    id: 'mat-polyresin-laughing-buddha',
    slug: 'polyresin-laughing-buddha-statue',
    name: 'Polyresin Laughing Buddha Statue',
    category: 'material',
    shortDescription:
      'Gleaming golden polyresin Laughing Buddha statue holding a coin garland and prosperity staff, standing atop a wealth bag on a matte-black base.',
    longDescription:
      'Welcome joy, abundance, and warm positivity into homes, shops, and offices with this Polyresin Laughing Buddha Statue. Finished in lustrous metallic gold accented with crimson and royal-blue robe details, traditional coin garland, and smooth black pedestal, it makes a popular housewarming, inauguration, and festive gift.',
    imageUrl: '/images/mat-polyresin-laughing-buddha.jpg',
    imageAlt: 'Kalamkaari Home Decor gleaming golden polyresin Laughing Buddha statue with coin garland on a black pedestal',
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin laughing buddha statue', 'laughing buddha', 'buddha', 'poly resin', 'prosperity', 'vastu', 'statue', 'gift'],
  },
  {
    id: 'mat-polyresin-radha-krishna',
    slug: 'polyresin-radha-krishna-statue',
    name: 'Polyresin Radha Krishna Statue',
    category: 'material',
    shortDescription:
      'Hand-painted polyresin Radha Krishna statue dressed in vivid silk-toned attire with floral hem detailing and a peacock companion on a warm base.',
    longDescription:
      'Celebrate devotion, love, and colorful Indian craftsmanship with this Polyresin Radha Krishna Statue. Hand-painted in yellow, crimson, green, and gold accents with delicate floral borders, golden crowns, and a graceful peacock resting beside the figures on a textured oval base—ideal for pooja rooms, living spaces, and wedding gifts.',
    imageUrl: '/images/mat-polyresin-radha-krishna.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted polyresin Radha Krishna statue with peacock on an oval base',
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin radha krishna statue', 'radha krishna', 'krishna', 'radha', 'poly resin', 'peacock', 'statue', 'wedding', 'gift'],
  },
  {
    id: 'mat-polyresin-krishna-statue',
    slug: 'polyresin-krishna-statue',
    name: 'Polyresin Krishna Statue',
    category: 'material',
    shortDescription:
      'Golden-finish polyresin Lord Krishna idol standing on a carved lotus pedestal with peacock-feather crown and jewel-toned accents.',
    longDescription:
      'Welcome divine serenity and joyful charm into pooja rooms, living spaces, and gifting occasions with this Polyresin Krishna Statue. Finished in luminous antique gold highlighted with subtle blue and coral-red jewelry accents, delicate flute, and expressive eyes on a tiered lotus base.',
    imageUrl: '/images/mat-polyresin-krishna-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor golden-finish polyresin Lord Krishna statue standing on a lotus pedestal',
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin krishna statue', 'krishna', 'bal krishna', 'poly resin', 'statue', 'idol', 'pooja', 'lotus', 'gift'],
  },
  {
    id: 'mat-polyresin-vinayaga-statue',
    slug: 'polyresin-vinayaga-statue',
    name: 'Polyresin Vinayaga Statue',
    category: 'material',
    shortDescription:
      'Glossy ivory-white and crimson polyresin Lord Vinayaga (Ganesha) idol with antique-gold crown, emerald stole, and Mushika on a carved pedestal.',
    longDescription:
      'Welcome warmth, prosperity, and auspicious beauty into your home altar or entrance foyer with this Polyresin Vinayaga Statue. Finished in glossy pearl ivory paired with royal red dhoti, green accents, antique-gold crown with blue gem detailing, Om tilak, and loyal Mushika on a carved pedestal.',
    imageUrl: '/images/mat-polyresin-vinayaga-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor glossy ivory and crimson polyresin Lord Vinayaga Ganesha statue on a carved pedestal',
    imageFit: 'contain',
    featured: true,
    tags: [
      'polyresin vinayaga statue',
      'vinayaga',
      'vinayagar',
      'ganesha',
      'ganesh',
      'pillaiyar',
      'poly resin',
      'statue',
      'idol',
      'pooja',
      'gift',
    ],
  },
  {
    id: 'mat-polyresin-muruga-statue',
    slug: 'polyresin-muruga-statue',
    name: 'Polyresin Muruga Statue',
    category: 'material',
    shortDescription:
      'Radiant golden-finish polyresin Lord Muruga (Murugan) idol holding the sacred Vel, adorned with layered floral garlands and temple jewelry.',
    longDescription:
      'Bring divine radiance and South Indian devotional elegance to pooja rooms, living spaces, and gifting occasions with this Polyresin Muruga Statue. Gleaming in luminous gold with finely sculpted crown, sacred Vel, lush temple garland, and sturdy rectangular pedestal, it makes an auspicious centerpiece for any home.',
    imageUrl: '/images/mat-polyresin-muruga-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor radiant golden polyresin Lord Muruga statue holding the sacred Vel',
    imageFit: 'contain',
    featured: true,
    tags: [
      'polyresin muruga statue',
      'muruga',
      'murugan',
      'murugar',
      'muraga',
      'vel',
      'poly resin',
      'statue',
      'idol',
      'pooja',
      'traditional',
      'gift',
    ],
  },
  {
    id: 'mat-polyresin-venkateshwara',
    slug: 'polyresin-venkateshwara-statue',
    name: 'Polyresin Venkateshwara Statue',
    category: 'material',
    shortDescription:
      'Regal Tirupati-style polyresin Lord Venkateshwara (Balaji) idol with golden prabhavali arch, Shankh, Chakra, and black-and-gold temple finish.',
    longDescription:
      'Bring sacred Tirupati temple elegance into your home altar with this Polyresin Venkateshwara Statue. Featuring glossy dark deity finishing framed by intricately sculpted golden garlands, Shankh and Chakra emblems, peacock-accented prabhavali arch, and a lotus pedestal on a carved rectangular base.',
    imageUrl: '/images/mat-polyresin-venkateshwara.jpg',
    imageAlt: 'Kalamkaari Home Decor Tirupati-style black and gold polyresin Lord Venkateshwara Balaji statue under carved arch',
    imageFit: 'contain',
    featured: true,
    tags: [
      'polyresin venkateshwara statue',
      'venkateshwara',
      'venkateswara',
      'balaji',
      'perumal',
      'tirupati',
      'poly resin',
      'statue',
      'idol',
      'pooja',
      'traditional',
      'gift',
    ],
  },
  {
    id: 'mat-polyresin-nandhi-statue',
    slug: 'polyresin-nandhi-statue',
    name: 'Polyresin Nandhi Statue',
    category: 'material',
    shortDescription:
      'Matte-black polyresin sacred Nandhi statue embellished with antique-gold bell garlands and a rose-pink carved lotus pedestal border.',
    longDescription:
      'A classic companion for Shiva altars and serene pooja rooms, this Polyresin Nandhi Statue showcases smooth matte-black craftsmanship highlighted with antique-gold garlands, delicate tilak accents, and a carved pink-tinted lotus base. Thoughtfully proportioned for home shrines, golu displays, and auspicious gifting.',
    imageUrl: '/images/mat-polyresin-nandhi-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor matte-black polyresin sacred Nandhi statue with antique-gold bells and pink lotus pedestal',
    featured: true,
    tags: ['polyresin nandhi statue', 'nandhi', 'nandi', 'shiva', 'poly resin', 'statue', 'idol', 'pooja', 'traditional', 'gift'],
  },
  {
    id: 'mat-polyresin-saraswathi-statue',
    slug: 'polyresin-saraswathi-statue',
    name: 'Polyresin Saraswathi Statue',
    category: 'material',
    shortDescription:
      'Hand-painted polyresin goddess idol seated gracefully on a blooming pink lotus holding lotus buds in vibrant crimson-and-gold attire.',
    longDescription:
      'Add auspicious warmth and vibrant color to pooja rooms, Navaratri golu displays, and gifting occasions with this hand-painted Polyresin Saraswathi Statue. Dressed in crimson silk tones accented with green and gold jewelry, she sits serenely on a sculpted pink lotus atop a warm brown base.',
    imageUrl: '/images/mat-polyresin-saraswathi-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted polyresin goddess statue seated on a blooming pink lotus pedestal',
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin saraswathi statue', 'saraswathi', 'saraswati', 'lakshmi', 'lotus', 'poly resin', 'statue', 'idol', 'pooja', 'golu', 'gift'],
  },
  {
    id: 'mat-polyresin-sai-baba',
    slug: 'polyresin-shirdi-sai-baba-statue',
    name: 'Polyresin Shirdi Sai Baba Statue',
    category: 'material',
    shortDescription:
      'Serene glossy ivory-white polyresin Shirdi Sai Baba statue accented with delicate gold trim, seated gracefully in blessing posture.',
    longDescription:
      'Bring quiet faith, peace, and blessings to pooja rooms, living spaces, and office altars with this Polyresin Shirdi Sai Baba Statue. Finished in luminous pearl ivory with subtle golden robe borders, expressive features, and classic seated pose.',
    imageUrl: '/images/mat-polyresin-sai-baba.jpg',
    imageAlt: 'Kalamkaari Home Decor glossy ivory-white polyresin Shirdi Sai Baba statue with gold trim in blessing posture',
    imageFit: 'contain',
    featured: true,
    tags: ['polyresin shirdi sai baba statue', 'shirdi', 'shridi', 'sai baba', 'poly resin', 'statue', 'idol', 'pooja', 'gift'],
  },
  {
    id: 'mat-marble-dust',
    slug: 'marble-dust',
    name: 'Marble Dust',
    category: 'material',
    shortDescription:
      'Smooth marble dust decorative idols and sculptures—including serene meditating Lord Shiva seated on a carved tiger-skin pedestal—offering refined poise for altars and tabletops.',
    imageUrl: '/images/mat-marble-dust.jpg',
    imageAlt: 'Kalamkaari Home Decor white marble dust meditating Lord Shiva statue seated on a carved tiger-skin pedestal',
    imageFit: 'contain',
    featured: true,
    tags: ['marble dust', 'marble', 'shiva', 'adiyogi', 'idol', 'sculpture', 'pooja', 'gift'],
  },
  {
    id: 'mat-original-marble',
    slug: 'original-marble',
    name: 'Original Marble',
    category: 'material',
    shortDescription:
      'Timeless original white marble sculptures—including serene meditating Buddha seated on a carved double-lotus pedestal—bringing calm luxury to your home interior.',
    imageUrl: '/images/mat-original-marble.jpg',
    imageAlt: 'Kalamkaari Home Decor original white marble meditating Buddha statue seated on a carved lotus pedestal',
    imageFit: 'contain',
    featured: true,
    tags: ['original marble', 'marble', 'buddha', 'white marble', 'stone', 'luxury', 'gift'],
  },
  {
    id: 'mat-black-stone-mortar-pestle',
    slug: 'black-stone-mortar-and-pestle-set',
    name: 'Black Stone Mortar and Pestle Set',
    category: 'material',
    shortDescription:
      'Heavy carved natural black stone and white marble-style mortar and pestle (okhli/idikal) sets in classic countertop sizes.',
    longDescription:
      'Bring authentic heirloom utility into your kitchen with our Black Stone Mortar and Pestle Set. Crafted in polished black stone with textured grinding interiors—and paired alongside white stone options in multiple handy sizes—each sturdy set excels at crushing spices, herbs, and garlic while looking timeless on open kitchen counters.',
    imageUrl: '/images/mat-black-stone-mortar-pestle.jpg',
    imageAlt: 'Kalamkaari Home Decor black stone and white stone mortar and pestle sets in two sizes',
    featured: true,
    tags: [
      'black stone mortar and pestle set',
      'mortar',
      'pestle',
      'pastel',
      'idikal',
      'okhli',
      'stone',
      'kitchenware',
      'traditional',
    ],
  },
  {
    id: 'mat-brass',
    slug: 'brass',
    name: 'Brass',
    category: 'material',
    shortDescription:
      'Classic South Indian brass lamps, urli bowls, bells, and heirloom accents prized for their golden lustre.',
    imageUrl: '/images/mat-brass.jpg',
    imageAlt: 'Handcrafted antique brass urli bowl, lamp, and bell collection',
    featured: true,
    tags: ['brass', 'vilakku', 'urli', 'traditional'],
  },
  {
    id: 'mat-brass-peacock',
    slug: 'brass-peacock',
    name: 'Brass Peacock',
    category: 'material',
    shortDescription:
      'Graceful handcrafted brass peacock sculptures embellished with vibrant blue and emerald-green mosaic inlay plumage.',
    longDescription:
      'Echoing the signature peacock heritage of Kalamkaari Home Decor, these sculpted Brass Peacock pieces feature finely engraved antique-gold bodies paired with vivid cobalt-blue and turquoise-green mosaic-style feather detailing. Styled on flowing perches and carved bases, they make unforgettable foyer centerpieces or luxury gifts.',
    imageUrl: '/images/mat-brass-peacock.jpg',
    imageAlt: 'Kalamkaari Home Decor handcrafted brass peacock sculptures with blue and green mosaic inlay feathers',
    featured: true,
    tags: ['brass peacock', 'peacock', 'brass', 'mosaic', 'sculpture', 'showpiece', 'traditional', 'gift'],
  },
  {
    id: 'mat-brass-item-collections',
    slug: 'brass-item-collections',
    name: 'Brass Item Collections',
    category: 'material',
    shortDescription:
      'Extensive showroom range of traditional brass kalash pots, abhishekam stands, glass-chimney lamps, bowls, diyas, and decorative plates.',
    longDescription:
      'Explore our full in-store assortment of Brass Item Collections curated for daily pooja, weddings, housewarmings, and return gifting. Shelves span gleaming kalash pots, spouted abhishekam stands, glass-enclosed deepam lanterns, small ritual bowls, diyas, urli trays, and ornamental floral plates.',
    imageUrl: '/images/mat-brass-item-collections.jpg',
    imageAlt: 'Kalamkaari Home Decor showroom shelves stocked with brass kalash pots, lamps, abhishekam stands, bowls, and plates',
    imageFit: 'contain',
    featured: true,
    tags: ['brass item collections', 'brass', 'kalash', 'deepam', 'diya', 'bowls', 'plates', 'pooja', 'showroom'],
  },
  {
    id: 'mat-brass-tree',
    slug: 'brass-tree',
    name: 'Brass Tree',
    category: 'material',
    shortDescription:
      'Sculptural antique-finish brass banyan and Tree of Life showpieces adorned with botanical canopies and perched bird accents.',
    longDescription:
      'Inspired by timeless Indian tree motifs symbolizing growth and harmony, our Brass Tree collection features both the lush banyan tree with hanging aerial roots and a carved Tree of Life with perched birds mounted on a warm wooden pedestal. Serene statement pieces for living room consoles, entryways, and auspicious gifting.',
    imageUrl: '/images/mat-brass-tree.jpg',
    imageAlt: 'Kalamkaari Home Decor sculpted antique brass banyan tree showpiece with leaf canopy, hanging roots, and bird base',
    galleryImages: [
      {
        url: '/images/mat-brass-tree.jpg',
        alt: 'Kalamkaari Home Decor sculpted antique brass banyan tree showpiece with leaf canopy, hanging roots, and bird base',
        label: 'Brass Banyan Tree',
      },
      {
        url: '/images/mat-brass-tree-2.jpg',
        alt: 'Kalamkaari Home Decor antique brass Tree of Life with perched birds on a round wooden pedestal',
        label: 'Tree of Life (Wooden Base)',
      },
    ],
    featured: true,
    tags: ['brass tree', 'banyan tree', 'tree of life', 'tree', 'birds', 'brass', 'sculpture', 'showpiece', 'traditional', 'gift'],
  },
  {
    id: 'mat-brass-urli-bowl',
    slug: 'brass-decorative-urli-bowl',
    name: 'Brass Decorative Urli Bowl',
    category: 'material',
    shortDescription:
      'Classic smooth-finished South Indian brass urli bowl with traditional side handles—ideal for floating flowers, petals, and festive diyas.',
    longDescription:
      'Bring serene hospitality and timeless South Indian tradition to entryways, living room tables, and celebrations with this Brass Decorative Urli Bowl. Featuring a luminous golden spun finish and sculpted side handles, it looks effortlessly graceful styled with water, floating jasmine or marigold blossoms, and tealights.',
    imageUrl: '/images/mat-brass-urli-bowl.jpg',
    imageAlt: 'Kalamkaari Home Decor classic golden brass decorative urli bowl with curved traditional side handles',
    featured: true,
    tags: ['brass decorative urli bowl', 'urli', 'urli bowl', 'brass', 'floating flowers', 'pooja', 'traditional', 'wedding'],
  },
  {
    id: 'mat-brass-decorative-bowl',
    slug: 'brass-decorative-bowl',
    name: 'Brass Decorative Bowl',
    category: 'material',
    shortDescription:
      'Ornate embossed brass decorative bowls featuring fluted gleaming interiors, sculpted floral relief sides, ring handles, and arched carry handle accents.',
    longDescription:
      'Add heirloom richness to dining consoles, entryways, and festive displays with these intricately embossed Brass Decorative Bowls. Showcasing fluted golden interiors, raised antique-finished floral bands, traditional ring-and-handle accents, and poised feet, they pair effortlessly with fresh petals, potpourri, or dry-fruit gifting.',
    imageUrl: '/images/mat-brass-decorative-bowl.jpg',
    imageAlt: 'Kalamkaari Home Decor embossed brass decorative bowls with fluted interiors and ornate relief sides',
    featured: true,
    tags: ['brass decorative bowl', 'brass bowl', 'bowl', 'brass', 'embossed', 'traditional', 'pooja', 'gift'],
  },
  {
    id: 'mat-brass-flower-vase',
    slug: 'brass-handcrafted-flower-vase',
    name: 'Brass Handcrafted Flower Vase',
    category: 'material',
    shortDescription:
      'Tall hand-engraved black-and-gold antique brass flower vases featuring flared and scalloped rims with intricate all-over floral motifs.',
    longDescription:
      'Elevate living room corners, console tables, and foyer alcoves with these statement Brass Handcrafted Flower Vases. Richly etched with delicate floral and geometric heritage patterns in an antique oxidized gold-and-black finish, both wide-flared and ruffled-rim silhouettes look striking styled solo or with dried botanicals.',
    imageUrl: '/images/mat-brass-flower-vase.jpg',
    imageAlt: 'Kalamkaari Home Decor pair of tall hand-engraved black-and-gold antique brass flower vases',
    imageFit: 'contain',
    featured: true,
    tags: ['brass handcrafted flower vase', 'flower vase', 'vase', 'brass', 'engraved', 'antique', 'showpiece', 'gift'],
  },
  {
    id: 'mat-brass-statues',
    slug: 'brass-statues',
    name: 'Brass Statues',
    category: 'material',
    shortDescription:
      'Regal antique-finish brass decorative statues including ornate ceremonial elephants and nostalgic rural bullock cart sculptures.',
    longDescription:
      'Add timeless South Indian grandeur to entry consoles, living rooms, and executive offices with our Brass Statues collection. Choose between richly ornamented ceremonial elephants on oval carved pedestals and nostalgic village bullock cart (Maattu Vandi) sculptures crafted with warm antique brass finishes.',
    imageUrl: '/images/mat-brass-statues.jpg',
    imageAlt: 'Kalamkaari Home Decor ornate antique brass ceremonial elephant statue on an oval carved pedestal',
    galleryImages: [
      {
        url: '/images/mat-brass-statues.jpg',
        alt: 'Kalamkaari Home Decor ornate antique brass ceremonial elephant statue on an oval carved pedestal',
        label: 'Ceremonial Brass Elephant',
      },
      {
        url: '/images/mat-brass-statues-2.jpg',
        alt: 'Kalamkaari Home Decor antique brass South Indian bullock cart (Maattu Vandi) sculpture on a wooden console',
        label: 'Traditional Bullock Cart',
      },
      {
        url: '/images/mat-brass-statues-3.jpg',
        alt: 'Kalamkaari Home Decor antique brass Kamadhenu sacred cow and calf statue on a carved oval lotus pedestal',
        label: 'Sacred Kamadhenu (Cow & Calf)',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'brass statues',
      'brass statue',
      'elephant',
      'royal elephant',
      'bullock cart',
      'maattu vandi',
      'kamadhenu',
      'cow and calf',
      'brass',
      'sculpture',
      'showpiece',
      'traditional',
      'gift',
    ],
  },
  {
    id: 'mat-brass-kitchen-utensils',
    slug: 'brass-kitchen-utensils',
    name: 'Brass Kitchen Utensils',
    category: 'material',
    shortDescription:
      'Heirloom South Indian brass kitchenware including engraved masala dabba spice boxes, tumblers, katori bowls, kalash vessels, and serving stands.',
    longDescription:
      'Celebrate timeless Indian culinary tradition with our Brass Kitchen Utensils collection. Featuring intricately etched and glass-lid masala dabba spice boxes (anjaraipetti), carved tumblers, multi-cup katori serving sets, classic sombu/kalash vessels, and fluted pedestal bowls—ideal for heritage kitchens, weddings, and housewarming gifts.',
    imageUrl: '/images/mat-brass-kitchen-utensils.jpg',
    imageAlt: 'Kalamkaari Home Decor traditional brass kitchen utensils including masala dabba spice boxes, tumbler, bowls, and vessels',
    featured: true,
    tags: ['brass kitchen utensils', 'kitchenware', 'masala dabba', 'anjaraipetti', 'tumbler', 'bowls', 'brass', 'traditional', 'gift'],
  },
  {
    id: 'mat-german-silver',
    slug: 'german-silver',
    name: 'German Silver',
    category: 'material',
    shortDescription:
      'Ornate embossed German silver vessels, trays, and gifting pieces crafted for festivals and auspicious occasions.',
    imageUrl: '/images/mat-german-silver.jpg',
    imageAlt: 'Embossed German silver decorative tray and traditional lamp',
    featured: true,
    tags: ['german silver', 'gift', 'festive', 'pooja'],
  },
  {
    id: 'mat-coated-metal-lanterns',
    slug: 'coated-metal-lanterns',
    name: 'Coated Metal Lanterns',
    category: 'material',
    shortDescription:
      'Antique-gold coated metal candle lanterns featuring perforated lattice panels, clear glass walls, and curved carrying handles.',
    longDescription:
      'Cast a warm, inviting glow across balconies, entryways, living room corners, and festive setups with our Coated Metal Lanterns collection. Available in ornate perforated-door silhouettes, minimalist tapered glass frames, and tall pyramid-roof designs finished in rich brushed antique gold.',
    imageUrl: '/images/mat-coated-metal-lanterns.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of antique-gold coated metal lanterns with perforated lattice and clear glass panels',
    featured: true,
    tags: ['coated metal lanterns', 'lantherns', 'lantern', 'metal', 'candle holder', 'festive', 'decor', 'gift'],
  },

  // B. Wooden Collections
  {
    id: 'wood-products',
    slug: 'wooden-products',
    name: 'Wooden Products',
    category: 'wooden',
    shortDescription:
      'Handcrafted wooden decorative items spanning trays, figurines, accents, and everyday heritage styling.',
    imageUrl: '/images/wood-craft-collection.jpg',
    imageAlt: 'Assorted handcrafted Indian wooden decorative boxes and bowls',
    tags: ['wooden', 'handicraft', 'natural'],
  },
  {
    id: 'wood-teak',
    slug: 'teak-wood',
    name: 'Teak Wood',
    category: 'wooden',
    shortDescription:
      'Fine teak wood home decor celebrating rich natural grain, traditional carving, and lasting craftsmanship.',
    imageUrl: '/images/wood-teak-rosewood.jpg',
    imageAlt: 'Hand-carved teak wood traditional decorative pieces',
    featured: true,
    tags: ['teak wood', 'carved', 'heritage'],
  },
  {
    id: 'wood-brass-sheet-stools',
    slug: 'brass-sheet-wooden-stools',
    name: 'Brass Sheet Wooden Stools',
    category: 'wooden',
    shortDescription:
      'Traditional low wooden chowki stools clad in intricately embossed golden brass sheets in square, octagonal, and round silhouettes.',
    longDescription:
      'Add regal heritage elevation to pooja altars, brass idols, lamps, and living room vignettes with our Brass Sheet Wooden Stools. Crafted from rich dark-finished wood topped with finely embossed floral brass cladding, they are available in classic square, octagonal, and round low-pedestal forms.',
    imageUrl: '/images/wood-brass-sheet-stools.jpg',
    imageAlt: 'Kalamkaari Home Decor square, octagonal, and round embossed brass sheet wooden chowki stools',
    featured: true,
    tags: ['brass sheet wooden stools', 'chowki', 'brass', 'wooden', 'stool', 'pooja', 'traditional', 'gift'],
  },
  {
    id: 'wood-fiber-coated-stools',
    slug: 'fiber-coated-wooden-stools',
    name: 'Fiber Coated Wooden Stools',
    category: 'wooden',
    shortDescription:
      'Decorative fiber-coated wooden pooja chowki stools available in hand-painted Meenakari peacock, embossed silver-tone, and brushed gold finishes.',
    longDescription:
      'Elevate home altars, idols, kalash pots, and wedding rituals with our Fiber Coated Wooden Stools. Featuring vivid Meenakari-inspired red, green, and gold peacock artwork on carved curved legs alongside embossed silver-toned and sleek golden rectangular chowkis—crafted for durability, easy care, and festive grace.',
    imageUrl: '/images/wood-fiber-coated-stools.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of fiber coated wooden pooja chowkis in Meenakari peacock, embossed silver-tone, and brushed gold finishes',
    featured: true,
    tags: ['fiber coated wooden stools', 'fiber stool', 'meenakari', 'chowki', 'wooden', 'stool', 'pooja', 'traditional', 'gift'],
  },
  {
    id: 'wood-decorative-teakwood-chariot',
    slug: 'decorative-teakwood-chariot',
    name: 'Decorative Teakwood Chariot',
    category: 'wooden',
    shortDescription:
      'Handcrafted decorative teakwood temple chariot (ther) topped with a colorful elephant-and-peacock printed canopy, ruffled trim, hanging bells, and wooden wheels.',
    longDescription:
      'Bring South Indian temple grandeur to pooja rooms, living halls, Navaratri golu setups, and festive displays with our Decorative Teakwood Chariot. Built with turned wooden pillars, tiered carved base adorned with hanging brass-toned bells, sturdy wooden wheels, and a bright saffron-yellow printed canopy featuring traditional elephant and peacock motifs.',
    imageUrl: '/images/wood-decorative-teakwood-chariot.png',
    imageAlt: 'Kalamkaari Home Decor handcrafted decorative teakwood temple chariot with colorful printed canopy, hanging bells, and wooden wheels',
    imageFit: 'contain',
    featured: true,
    tags: ['decorative teakwood chariot', 'teakwood charriot', 'chariot', 'ther', 'wooden chariot', 'teakwood', 'temple chariot', 'pooja', 'golu', 'traditional', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-plates',
    slug: 'decorative-wooden-plates',
    name: 'Decorative Wooden Plates',
    category: 'wooden',
    shortDescription:
      'Hand-painted folk art wooden serving trays and carved dark-wood plates featuring pierced borders and brass-toned floral inlay motifs.',
    longDescription:
      'Serve guests or style coffee tables and gifting hampers with our Decorative Wooden Plates collection. Choose from vibrant hand-painted wooden trays showcasing floral geometric art, royal elephant processions, and mandala prints, or classic carved wooden trays with openwork rims and shimmering brass-toned inlay patterns.',
    imageUrl: '/images/wood-decorative-wooden-plates-1.png',
    imageAlt: 'Kalamkaari Home Decor hand-painted wooden decorative serving trays with floral, royal elephant, and green mandala motifs',
    galleryImages: [
      {
        url: '/images/wood-decorative-wooden-plates-1.png',
        alt: 'Kalamkaari Home Decor hand-painted wooden decorative serving trays with floral, royal elephant, and green mandala motifs',
        label: 'Hand-Painted Folk Wooden Trays',
      },
      {
        url: '/images/wood-decorative-wooden-plates-2.png',
        alt: 'Kalamkaari Home Decor carved dark wooden decorative serving trays with pierced rims and brass-toned floral inlay',
        label: 'Carved Wood Inlay Trays',
      },
    ],
    featured: true,
    tags: ['decorative wooden plates', 'wooden plates', 'wooden tray', 'serving tray', 'hand-painted tray', 'carved tray', 'brass inlay', 'wooden', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-horse',
    slug: 'decorative-wooden-horse',
    name: 'Decorative Wooden Horse',
    category: 'wooden',
    shortDescription:
      'Glossy hand-finished mahogany-crimson decorative wooden horse figurines with dark saddle harnesses and brass-toned stud accents.',
    longDescription:
      'Add bold sculptural elegance and classic heritage charm to consoles, entryways, offices, and living rooms with our Decorative Wooden Horse collection. Finished in rich deep mahogany-red lacquer with black leather-style saddle straps and brass-toned rivet accents, these assorted horse figures make striking focal accents or memorable gifts.',
    imageUrl: '/images/wood-decorative-wooden-horse.png',
    imageAlt: 'Kalamkaari Home Decor pair of glossy mahogany-crimson decorative wooden horse figurines with black harness straps and brass accents',
    featured: true,
    tags: ['decorative wooden horse', 'wooden horse', 'horse statue', 'horse', 'wooden', 'showpiece', 'home decor', 'gift'],
  },
  {
    id: 'wood-decorative-baby-cradle-toys',
    slug: 'decorative-wooden-baby-cradle-toys',
    name: 'Decorative Wooden Baby Cradle Toys',
    category: 'wooden',
    shortDescription:
      'Miniature handcrafted wooden swing cradles (palna / thottil) with turned pillars and hanging chains—ideal for Baby Krishna idols, golu displays, and gifting.',
    longDescription:
      'Celebrate traditional charm and devotion with our Decorative Wooden Baby Cradle Toys collection. Explore carved warm-wood hanging cradles lined with festive red felt and brass-toned chains (styled with crawling Baby Krishna) as well as dark polished turned-wood miniature jhulas with hanging decorative tassels—perfect for Janmashtami, pooja rooms, golu setups, and baby shower gifts.',
    imageUrl: '/images/wood-decorative-baby-cradle-1.png',
    imageAlt: 'Kalamkaari Home Decor carved wooden miniature baby cradle swing with red base and brass-toned chains holding a Baby Krishna idol',
    galleryImages: [
      {
        url: '/images/wood-decorative-baby-cradle-1.png',
        alt: 'Kalamkaari Home Decor carved wooden miniature baby cradle swing with red base and brass-toned chains holding a Baby Krishna idol',
        label: 'Carved Wooden Palna with Baby Krishna',
      },
      {
        url: '/images/wood-decorative-baby-cradle-2.png',
        alt: 'Kalamkaari Home Decor dark polished turned-wood miniature hanging cradle jhula with metal chains',
        label: 'Dark Turned-Wood Miniature Cradle',
      },
    ],
    featured: true,
    tags: ['decorative wooden baby cradle toys', 'wooden cradle', 'palna', 'jhula', 'thottil', 'laddu gopal', 'krishna', 'janmashtami', 'wooden toy', 'golu', 'gift'],
  },
  {
    id: 'wood-wooden-kitchen-set',
    slug: 'wooden-kitchen-set',
    name: 'Wooden Kitchen Set',
    category: 'wooden',
    shortDescription:
      'Handcrafted wooden kitchenware featuring striped and floral hand-painted round lidded roti boxes paired with a 9-compartment glass-top spice box.',
    longDescription:
      'Bring warm artisanal charm to dining tables and kitchens with our Wooden Kitchen Set collection. Featuring a two-tone striped round wooden roti box with lid, a glossy crimson hand-painted floral wooden casserole box, and a classic 9-slot wooden masala spice box with a clear viewing lid and brass-toned clasp—ideal for everyday serving and housewarming gifts.',
    imageUrl: '/images/wood-wooden-kitchen-set.jpg',
    imageAlt: 'Kalamkaari Home Decor wooden kitchen set with striped round roti box, floral red lidded wooden box, and 9-compartment glass-top spice box',
    featured: true,
    tags: ['wooden kitchen set', 'wooden kitchenware', 'roti box', 'spice box', 'masala dabba', 'wooden box', 'kitchen', 'storage', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-boxes',
    slug: 'decorative-wooden-boxes',
    name: 'Decorative Wooden Boxes',
    category: 'wooden',
    shortDescription:
      'Ornate embossed gold- and silver-clad wooden keepsake boxes alongside brass-studded heirloom chests and elephant-inlay wooden jewelry boxes.',
    longDescription:
      'Store jewelry, keepsakes, dry fruits, and wedding gifts in regal style with our Decorative Wooden Boxes collection. Choose between intricately embossed antique gold and silver-clad metallic boxes or natural dark-wood heirloom chests finished with brass grid studs, elephant inlay motifs, carved lids, and vintage clasps.',
    imageUrl: '/images/wood-decorative-wooden-boxes.jpg',
    imageAlt: 'Kalamkaari Home Decor collection of ornate embossed gold and antique silver-clad decorative wooden jewelry and keepsake boxes',
    galleryImages: [
      {
        url: '/images/wood-decorative-wooden-boxes.jpg',
        alt: 'Kalamkaari Home Decor collection of ornate embossed gold and antique silver-clad decorative wooden jewelry and keepsake boxes',
        label: 'Embossed Gold & Silver-Clad Boxes',
      },
      {
        url: '/images/wood-decorative-wooden-boxes-2.png',
        alt: 'Kalamkaari Home Decor brass-studded wooden heirloom chest, octagonal elephant-inlay wooden box, and carved keepsake boxes',
        label: 'Brass-Studded Chest & Inlay Boxes',
      },
    ],
    featured: true,
    tags: ['decorative wooden boxes', 'wooden boxes', 'jewelry box', 'keepsake box', 'wooden chest', 'brass inlay', 'embossed box', 'gold box', 'silver box', 'wooden', 'wedding gift', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-toys',
    slug: 'decorative-wooden-toys',
    name: 'Decorative Wooden Toys',
    category: 'wooden',
    shortDescription:
      'Vibrant hand-painted traditional wooden toys including folk musician bands, vintage vehicles, bullock carts, mini musical instrument sets, and animal figurines.',
    longDescription:
      'Bring nostalgic South Indian craft and cheerful color to shelves, golu displays, kids’ rooms, and gifting with our Decorative Wooden Toys collection. Explore hand-painted folk musician sets on curved bases, classic wooden cars, trucks, buses, and tractors, traditional bullock carts and royal processions, rocking horses, miniature tabla-and-keyboard ensembles, and carved peacock, duck, and soldier figurines.',
    imageUrl: '/images/wood-decorative-toys-1.png',
    imageAlt: 'Kalamkaari Home Decor colorful hand-painted wooden folk musician band figurines seated on curved stands',
    galleryImages: [
      {
        url: '/images/wood-decorative-toys-1.png',
        alt: 'Kalamkaari Home Decor colorful hand-painted wooden folk musician band figurines seated on curved stands',
        label: 'Hand-Painted Folk Musicians Band',
      },
      {
        url: '/images/wood-decorative-toys-2.png',
        alt: 'Kalamkaari Home Decor assortment of handcrafted wooden toy vehicles including vintage car, race car, bus, painted truck, and tractor',
        label: 'Wooden Vehicles & Bullock Carts',
      },
      {
        url: '/images/wood-decorative-toys-3.png',
        alt: 'Kalamkaari Home Decor traditional painted wooden royal procession set and loaded bullock cart toy',
        label: 'Royal Procession & Bullock Cart',
      },
      {
        url: '/images/wood-decorative-toys-4.png',
        alt: 'Kalamkaari Home Decor wooden rocking horse, miniature musical instruments display set, and painted maracas',
        label: 'Rocking Horse & Musical Instrument Sets',
      },
      {
        url: '/images/wood-decorative-toys-5.png',
        alt: 'Kalamkaari Home Decor handcrafted wooden peacock, ducks, miniature motorbike, and painted soldier figurines',
        label: 'Peacock, Ducks & Soldier Figurines',
      },
    ],
    featured: true,
    tags: ['decorative wooden toys', 'wooden toys', 'traditional toys', 'folk musicians', 'bullock cart', 'wooden vehicles', 'rocking horse', 'golu', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-fruit-basket',
    slug: 'decorative-wooden-fruit-basket',
    name: 'Decorative Wooden Fruit Basket',
    category: 'wooden',
    shortDescription:
      'Handcrafted collapsible spiral-cut wooden fruit baskets with arched carry handles, scalloped rims, and warm natural wood grain.',
    longDescription:
      'Combine clever artisanal design with everyday dining utility through our Decorative Wooden Fruit Basket collection. Crafted from richly grained wood into sculptural slatted spiral bowls with smooth arched handles and carved scalloped edges, these foldable baskets double as table centerpieces and thoughtful housewarming gifts.',
    imageUrl: '/images/wood-decorative-fruit-basket.png',
    imageAlt: 'Kalamkaari Home Decor pair of handcrafted collapsible spiral-cut decorative wooden fruit baskets with arched handles',
    featured: true,
    tags: ['decorative wooden fruit basket', 'wooden fruit basket', 'fruit basket', 'collapsible basket', 'folding basket', 'wooden', 'kitchen', 'dining', 'gift'],
  },
  {
    id: 'wood-decorative-wooden-hundis',
    slug: 'decorative-wooden-hundis',
    name: "Decorative Wooden Hundi's",
    category: 'wooden',
    shortDescription:
      'Handcrafted wooden coin banks and hundis in vintage post-box, bottle, rectangular BANK box, and carved drum styles with brass-toned slots and latches.',
    longDescription:
      'Make saving a cherished family tradition with our Decorative Wooden Hundi’s collection. Shaped from richly grained wood into classic post-box cylinders with tiny locks, sleek bottle banks, square brass-inlaid coin boxes, and carved beaded drum hundis, these timeless pieces make charming desk accents and thoughtful gifts for all ages.',
    imageUrl: '/images/wood-decorative-wooden-hundis.png',
    imageAlt: 'Kalamkaari Home Decor assortment of handcrafted wooden hundis and coin banks in post-box, bottle, BANK box, and carved drum designs',
    featured: true,
    tags: ['decorative wooden hundis', 'wooden hundi', 'hundi', 'piggy bank', 'coin bank', 'wooden bank', 'wooden', 'gift'],
  },

  // C. Decorative Collections
  {
    id: 'dec-fancy',
    slug: 'fancy-items',
    name: 'Fancy Items',
    category: 'decorative',
    shortDescription:
      'Distinctive fancy decor accents—spanning porcelain floral vases, antique-style mantel clocks, decorative glass decanters, and brass-rimmed keepsake pieces—curated for gifting and home styling.',
    imageUrl: '/images/decor-fancy-items-1.jpg',
    imageAlt: 'Kalamkaari Home Decor vintage-style vases, antique brass and marble mantel clocks, and candlesticks on a wooden console',
    galleryImages: [
      {
        url: '/images/decor-fancy-items-1.jpg',
        alt: 'Kalamkaari Home Decor vintage-style vases, antique brass and marble mantel clocks, and candlesticks on a wooden console',
        label: 'Vintage Vases & Mantel Clocks',
      },
      {
        url: '/images/decor-fancy-items-2.jpg',
        alt: 'Kalamkaari Home Decor decorative glass decanters, antique brass-rimmed dome dish, and vintage apothecary bottles',
        label: 'Decorative Glass & Antique Accents',
      },
    ],
    featured: true,
    tags: ['fancy', 'fancy items', 'vases', 'decanter', 'clock', 'candlesticks', 'gift', 'celebration'],
  },
  {
    id: 'dec-gift-items',
    slug: 'gift-items',
    name: 'Gift Items',
    category: 'decorative',
    shortDescription:
      'Extensive in-store range of return gifts, showpiece figurines, couple statues, floral hamper boxes, golden cages, wooden trays, and mini collectibles.',
    longDescription:
      'Find thoughtful gifts for birthdays, weddings, housewarmings, anniversaries, and festive celebrations inside our Gift Items wing. Explore charming mini figurines, baby Buddha accents, owls, romantic couple statues, decorative floral gift boxes, golden wire hamper cages, wooden trays, seven-horse wall art, folk dolls, and miniature metal cycles.',
    imageUrl: '/images/decor-gift-items-1.jpg',
    imageAlt: 'Kalamkaari Home Decor showroom shelves stocked with mini figurines, dolls, owls, and return gift items',
    galleryImages: [
      {
        url: '/images/decor-gift-items-1.jpg',
        alt: 'Kalamkaari Home Decor shelves of cute mini figurines, sitting dolls, owls, baby Buddha, and boxed return gifts',
        label: 'Mini Figurines & Return Gifts',
      },
      {
        url: '/images/decor-gift-items-2.jpg',
        alt: 'Kalamkaari Home Decor golden wire hamper cages, wooden serving trays, bottles, and decorative floral gift boxes',
        label: 'Hamper Cages, Trays & Gift Boxes',
      },
      {
        url: '/images/decor-gift-items-3.jpg',
        alt: 'Kalamkaari Home Decor seven-horse wall art, folk dolls, couple showpieces, pandas, mini cycles, and beaded hangings',
        label: 'Wall Art, Dolls & Showpieces',
      },
      {
        url: '/images/decor-gift-items-4.jpg',
        alt: 'Kalamkaari Home Decor romantic couple figurines, folk musicians, pandas, golden fish, and miniature metal bicycles and bikes',
        label: 'Couple Statues & Mini Vehicles',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'gift items',
      'gifts',
      'return gifts',
      'hamper boxes',
      'couple statues',
      'showpieces',
      'figurines',
      'trays',
      'mini cycles',
      'celebration',
    ],
  },
  {
    id: 'dec-fiber-plates',
    slug: 'decorative-fiber-plates',
    name: 'Decorative Fiber Plates',
    category: 'decorative',
    shortDescription:
      'Lightweight golden-finish filigree fiber plates, basket-weave bowls, and rectangular trays styled for festive serving, hampers, and return gifting.',
    longDescription:
      'Combine golden festive elegance with practical everyday lightness in our Decorative Fiber Plates collection. Featuring intricate lattice openwork rims, scalloped edges, nested round bowls, and flat rectangular trays—ideal for wedding thamboolam, fruit arrangements, dry-fruit hampers, and return gifts.',
    imageUrl: '/images/decor-fiber-plates.jpg',
    imageAlt: 'Kalamkaari Home Decor golden filigree decorative fiber plates, lattice bowls, and rectangular serving tray',
    featured: true,
    tags: ['decorative fiber plates', 'fiber plates', 'plate decor', 'golden plates', 'thamboolam', 'hamper', 'return gift', 'wedding'],
  },
  {
    id: 'dec-seer-plate',
    slug: 'marriage-seer-plate-decor',
    name: 'Marriage Seer Plate Decor',
    category: 'decorative',
    shortDescription:
      'Elegantly adorned marriage seer plates crafted for cherished South Indian wedding traditions and gifting.',
    imageUrl: '/images/decor-seer-plates.jpg',
    imageAlt: 'Ornate South Indian marriage seer varisai decorative plates',
    featured: true,
    tags: ['seer plate', 'marriage', 'wedding', 'thamboolam'],
  },
  {
    id: 'dec-brass-seer-plate',
    slug: 'brass-seer-plate',
    name: 'Brass Seer Plate',
    category: 'decorative',
    shortDescription:
      'Intricately embossed nested brass seer plates featuring scalloped floral rims, elephant motifs, and sculpted heritage feet.',
    longDescription:
      'Elevate traditional South Indian weddings, engagements, and festive presentations with our ornate Brass Seer Plate collection. Crafted in nested scalloped bowls with deep embossed lotus petals, auspicious elephant motifs, and delicate footed bases, these heirloom plates add unmistakable grandeur to seer varisai and gifting.',
    imageUrl: '/images/decor-brass-seer-plate.jpg',
    imageAlt: 'Kalamkaari Home Decor nested embossed brass seer plates with scalloped floral and elephant motifs',
    featured: true,
    tags: ['brass seer plate', 'seer plate', 'brass', 'wedding', 'marriage', 'thamboolam', 'traditional', 'gift'],
  },
  {
    id: 'dec-german-silver-seer-plate',
    slug: 'german-silver-seer-plate',
    name: 'German Silver Seer Plate',
    category: 'decorative',
    shortDescription:
      'Ornate nested German silver seer plates embossed with delicate floral-arch borders, beaded rims, and shimmering lotus interiors.',
    longDescription:
      'Graceful and auspicious for South Indian weddings, engagements, and festive presentations, our German Silver Seer Plate set features intricately embossed silver-toned bowls with floral medallions inside and arched heritage patterns along the outer rim—ideal for seer varisai displays and ceremonial gifting.',
    imageUrl: '/images/decor-german-silver-seer-plate.jpg',
    imageAlt: 'Kalamkaari Home Decor nested embossed German silver seer plates with floral arches and beaded rims',
    featured: true,
    tags: ['german silver seer plate', 'german silver', 'seer plate', 'wedding', 'marriage', 'thamboolam', 'traditional', 'gift'],
  },
  {
    id: 'dec-waterfalls',
    slug: 'waterfalls',
    name: 'Waterfalls',
    category: 'decorative',
    shortDescription:
      'Serene indoor decorative waterfalls and water fountains designed to bring soothing ambience and a graceful focal point indoors.',
    longDescription:
      'Create a tranquil centerpiece in living rooms, foyers, and reception spaces with our indoor Waterfalls & Water Fountain collection. Featuring cascading golden pouring bowls, hammered antique-gold vessels, greenery accents, and calming pebble basins that elevate modern and traditional interiors alike.',
    imageUrl: '/images/decor-waterfalls-kalamkaari.jpg',
    imageAlt: 'Kalamkaari Home Decor tiered golden water fountain with hammered pot, pouring bowls, greenery, and blue pebble basin',
    galleryImages: [
      {
        url: '/images/decor-waterfalls-kalamkaari.jpg',
        alt: 'Kalamkaari Home Decor tiered golden water fountain with hammered pot, pouring bowls, greenery, and blue pebble basin',
        label: 'Tiered Golden Bowl Fountain',
      },
      {
        url: '/images/decor-waterfalls.jpg',
        alt: 'Luxury indoor tabletop cascading waterfall fountain with warm light',
        label: 'Tabletop Lotus Waterfall',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['waterfalls', 'water fountain', 'fountain', 'calm', 'indoor', 'vastu', 'decor'],
  },
  {
    id: 'dec-wall-hangings',
    slug: 'wall-hangings',
    name: 'Decorative Wall Hangings',
    category: 'decorative',
    shortDescription:
      'Statement wall hangings spanning hand-painted masks, embossed shields, carved wooden elephant mounts, peacock metal art, Ganesha plaques, folk musicians, Nettipattam, and 3D relief canvas.',
    longDescription:
      'Transform feature walls, foyers, living rooms, and pooja spaces with our Decorative Wall Hangings collection. Explore vibrant hand-painted cow and bull wall masks, royal embossed shield-and-sword plaques, carved wooden elephant wall shelves and head trios, golden peacock ring wall art, framed folk musician panels, antique-gold Sun and Om Ganesha plaques, traditional Kerala Nettipattam hangings, and 3D temple elephant procession artwork.',
    imageUrl: '/images/decor-wall-hangings-1.jpg',
    imageAlt: 'Kalamkaari Home Decor colorful hand-painted wooden cow and bull head wall masks in blue, black-gold, green, and red',
    galleryImages: [
      {
        url: '/images/decor-wall-hangings-1.jpg',
        alt: 'Kalamkaari Home Decor colorful hand-painted cow and bull head wall masks in blue, black-gold, green, and red',
        label: 'Hand-Painted Kamadhenu Wall Masks',
      },
      {
        url: '/images/decor-wall-hangings-2.jpg',
        alt: 'Kalamkaari Home Decor trio of embossed crimson-and-gold royal decorative shields with crossed swords',
        label: 'Royal Embossed Shield & Sword Trio',
      },
      {
        url: '/images/decor-wall-hangings-3.jpg',
        alt: 'Kalamkaari Home Decor carved wooden elephant head wall bracket shelf supporting brass Nataraja and diya',
        label: 'Carved Wooden Elephant Wall Shelf',
      },
      {
        url: '/images/decor-wall-hangings-4.jpg',
        alt: 'Kalamkaari Home Decor set of three dark hand-carved wooden elephant head wall mounts with ivory-toned tusks',
        label: 'Carved Wooden Elephant Head Trio',
      },
      {
        url: '/images/decor-wall-hangings-5.jpg',
        alt: 'Kalamkaari Home Decor golden circular metal wall art featuring twin peacocks, floral accents, and a tree base',
        label: 'Golden Peacock Ring Wall Art',
      },
      {
        url: '/images/decor-wall-hangings-6.jpg',
        alt: 'Kalamkaari Home Decor three-tier vertical framed metal folk musicians wall hanging in vibrant traditional colors',
        label: 'Framed Folk Musicians Trio',
      },
      {
        url: '/images/decor-wall-hangings-7.jpg',
        alt: 'Kalamkaari Home Decor antique-gold sunburst Ganesha metal wall plaque flanked by twin elephant heads',
        label: 'Sun Ganesha & Twin Elephants Plaque',
      },
      {
        url: '/images/decor-wall-hangings-8.jpg',
        alt: 'Kalamkaari Home Decor golden Om Ganesha metal wall hanging crowned with a green-leaf Bodhi tree ring',
        label: 'Tree-Crowned Om Ganesha Wall Art',
      },
      {
        url: '/images/decor-wall-hangings-9.jpg',
        alt: 'Kalamkaari Home Decor traditional Kerala golden Nettipattam caparison wall hanging with red, yellow, and green tassels',
        label: 'Traditional Kerala Nettipattam',
      },
      {
        url: '/images/decor-wall-hangings-10.jpg',
        alt: 'Kalamkaari Home Decor 3D relief canvas wall art depicting a caparisoned temple elephant procession with dancers and musicians',
        label: 'Temple Elephant Procession Relief Art',
      },
      {
        url: '/images/decor-wall-hangings-11.jpg',
        alt: 'Kalamkaari Home Decor showroom wall display of Ganesha masks, painted folk wall clocks, carved mirrors, and bull head mask',
        label: 'Showroom Wall Decor Display',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'decorative wall hangings',
      'wall hanging',
      'wall art',
      'nettipattam',
      'elephant wall mount',
      'ganesha wall art',
      'peacock wall art',
      'shield and sword',
      'folk musicians',
      'kamadhenu mask',
      'interiors',
      'gift',
    ],
  },
  {
    id: 'dec-brass-wall-hangings',
    slug: 'brass-decorative-wall-hangings',
    name: 'Brass Decorative Wall Hangings',
    category: 'decorative',
    shortDescription:
      'Traditional antique-brass wall hangings including tree-and-deer relief panels, hanging temple bells, Ganesha bell masks, and chained diyas.',
    longDescription:
      'Transform feature walls, pooja rooms, and grand entryways with our Brass Decorative Wall Hangings collection. Spanning intricately sculpted Bodhi tree and deer wall plaques (with Buddha and temple arch accents), chained hanging brass bells, deepam lamps with miniature bells, and ornate Ganesha bell hangings.',
    imageUrl: '/images/decor-brass-wall-hangings.jpg',
    imageAlt: 'Kalamkaari Home Decor brass decorative wall hangings with hanging temple bells, chained lamps, tree-and-deer relief panels, and Ganesha bell hanging',
    featured: true,
    tags: [
      'brass decorative wall hangings',
      'brass wall hanging',
      'wall hanging',
      'brass',
      'hanging bell',
      'hanging lamp',
      'ganesha',
      'buddha',
      'tree',
      'pooja',
    ],
  },
  {
    id: 'dec-roof-hangings',
    slug: 'decorative-roof-hangings',
    name: 'Decorative Roof Hangings',
    category: 'decorative',
    shortDescription:
      'Handcrafted roof hangings and wind chimes spanning painted cascading bells, copper tubular chimes, natural bamboo chimes, mirror-work domes, and pierced terracotta globes.',
    longDescription:
      'Add rhythmic sound, color, and artisanal character to balconies, verandas, doorways, and living rooms with our Decorative Roof Hangings collection. Explore multi-strand hand-painted bell chimes, carved terracotta hanging bells, metallic tubular wind chimes, hanging tree-of-life accents, natural bamboo chimes, yellow mirror-work dome bells, and chained pierced clay lantern globes.',
    imageUrl: '/images/decor-roof-hangings-1.jpg',
    imageAlt: 'Kalamkaari Home Decor row of hand-painted colorful hanging bell chimes and a carved terracotta wind chime',
    galleryImages: [
      {
        url: '/images/decor-roof-hangings-1.jpg',
        alt: 'Kalamkaari Home Decor row of hand-painted colorful hanging bell chimes and a carved terracotta wind chime',
        label: 'Hand-Painted & Terracotta Bell Chimes',
      },
      {
        url: '/images/decor-roof-hangings-2.jpg',
        alt: 'Kalamkaari Home Decor assortment of colorful multi-tier hanging bell chimes and a copper-toned tubular wind chime',
        label: 'Assorted Bell & Tubular Wind Chimes',
      },
      {
        url: '/images/decor-roof-hangings-3.jpg',
        alt: 'Kalamkaari Home Decor hanging floral metal tree-of-life ornament paired with red and green cascading bell chimes',
        label: 'Floral Tree & Cascading Bell Chimes',
      },
      {
        url: '/images/decor-roof-hangings-4.jpg',
        alt: 'Kalamkaari Home Decor natural bamboo wind chime hanging beside a bright floral hand-painted bell chime',
        label: 'Bamboo Wind Chime & Painted Bell',
      },
      {
        url: '/images/decor-roof-hangings-5.jpg',
        alt: 'Kalamkaari Home Decor bright yellow hand-painted mirror-work dome hanging bell on a wooden beaded strand',
        label: 'Yellow Mirror-Work Dome Bell',
      },
      {
        url: '/images/decor-roof-hangings-6.jpg',
        alt: 'Kalamkaari Home Decor pair of pierced and carved terracotta clay hanging lantern globes on metal chains',
        label: 'Pierced Terracotta Hanging Globes',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'decorative roof hangings',
      'roof hanging',
      'wind chime',
      'bell chime',
      'bamboo wind chime',
      'terracotta hanging',
      'hanging bells',
      'balcony decor',
      'gift',
    ],
  },
  {
    id: 'dec-vintage-showpieces',
    slug: 'vintage-style-decorative-showpieces',
    name: 'Vintage-Style Decorative Showpieces',
    category: 'decorative',
    shortDescription:
      'Nostalgic heritage showpieces featuring a classic wooden spinning wheel, antique brass armillary sphere, and vintage tabletop clocks.',
    longDescription:
      'Bring timeless old-world character to consoles, bookshelves, and study desks with our curated Vintage-Style Decorative Showpieces. Highlighting warm dark-wood craftsmanship alongside antique-finished brass globes and vintage-inspired tabletop clocks, each piece makes a distinctive focal point or thoughtful gift.',
    imageUrl: '/images/decor-vintage-showpieces.jpg',
    imageAlt: 'Kalamkaari Home Decor vintage-style decorative showpieces with wooden spinning wheel, antique brass armillary sphere, and vintage clocks',
    featured: true,
    tags: ['vintage', 'showpiece', 'spinning wheel', 'charkha', 'brass globe', 'clock', 'antique'],
  },
  {
    id: 'dec-brass-wood-cannon',
    slug: 'decorative-brass-and-wood-cannon-showpiece',
    name: 'Decorative Brass-and-Wood Cannon Showpiece',
    category: 'decorative',
    shortDescription:
      'Handcrafted antique-style brass and wood cannon showpiece paired with miniature turned wooden accents for heritage display shelves.',
    longDescription:
      'A bold conversation piece celebrating classic metal and wood craftsmanship. Styled with gleaming brass-rimmed wheels, dark finished timber details, and coordinating turned wooden miniature cannons, this decorative showpiece elevates living room consoles, office desks, and collector cabinets.',
    imageUrl: '/images/decor-brass-wood-cannon.jpg',
    imageAlt: 'Kalamkaari Home Decor decorative brass-and-wood cannon showpiece flanked by two miniature wooden cannons',
    tags: ['cannon', 'brass', 'wooden', 'showpiece', 'antique', 'vintage', 'collector'],
  },
  {
    id: 'dec-vintage-gramophone',
    slug: 'vintage-gramophone',
    name: 'Vintage Gramophone',
    category: 'decorative',
    shortDescription:
      'Classic embossed brass-horn vintage gramophone set on a rich dark polished wooden base for timeless nostalgia and statement decor.',
    longDescription:
      'Celebrate old-world elegance with this ornate Vintage Gramophone showpiece featuring an intricately embossed golden brass floral horn, classic side crank, vinyl-style turntable accent, and dark polished wooden cabinet. A graceful centerpiece for living rooms, heritage cafes, studies, and collector gifting.',
    imageUrl: '/images/decor-vintage-gramophone.jpg',
    imageAlt: 'Kalamkaari Home Decor vintage gramophone with embossed golden brass horn and dark polished wooden base',
    featured: true,
    tags: ['gramophone', 'vintage', 'brass', 'wooden', 'antique', 'showpiece', 'collector'],
  },
  {
    id: 'dec-metal-cars',
    slug: 'metal-cars',
    name: 'Metal Cars',
    category: 'decorative',
    shortDescription:
      'Handcrafted antique-finish metal miniature vehicle showpieces featuring vintage jeep, locomotive, and classic carriage designs.',
    longDescription:
      'Add distinctive industrial-vintage charm to study desks, living room shelves, and display cabinets with our handcrafted Metal Cars collection. Finished in burnished metallic and bronze tones with intricate welded detailing, these collectible accents make standout gifts for enthusiasts and decor lovers alike.',
    imageUrl: '/images/decor-metal-cars.jpg',
    imageAlt: 'Kalamkaari Home Decor handcrafted antique-finish metal cars and miniature vehicle showpieces',
    tags: ['metal cars', 'metal', 'miniature', 'vintage', 'showpiece', 'gift', 'collector'],
  },
  {
    id: 'dec-vintage-music-instruments',
    slug: 'vintage-music-instruments',
    name: 'Vintage Music Instruments',
    category: 'decorative',
    shortDescription:
      'Handcrafted miniature musical decor sets featuring carved wooden veena, kalimba, and painted tabla, tanpura, and harmonium pieces.',
    longDescription:
      'Celebrate Indian musical heritage and artisanal craftsmanship with our Vintage Music Instruments collection. Available in warm polished wood designs (miniature veena on a display stand and thumb piano kalimba) as well as hand-painted classical maroon-and-ivory sets featuring a tabla pair, tanpura, and harmonium—ideal for living rooms, music corners, and thoughtful gifting.',
    imageUrl: '/images/decor-vintage-music-instruments.jpg',
    imageAlt: 'Kalamkaari Home Decor vintage music instruments featuring a wooden kalimba and carved miniature veena on a stand',
    galleryImages: [
      {
        url: '/images/decor-vintage-music-instruments.jpg',
        alt: 'Kalamkaari Home Decor wooden kalimba and carved miniature veena on a stand',
        label: 'Wooden Kalimba & Carved Veena',
      },
      {
        url: '/images/decor-vintage-music-instruments-2.jpg',
        alt: 'Kalamkaari Home Decor hand-painted maroon and white miniature tabla, tanpura, and harmonium set on a wooden tray',
        label: 'Tabla, Tanpura & Harmonium Set',
      },
    ],
    tags: [
      'vintage music instruments',
      'veena',
      'kalimba',
      'tabla',
      'tanpura',
      'harmonium',
      'wooden',
      'musical',
      'traditional',
      'gift',
    ],
  },
  {
    id: 'dec-vintage-standing-clock',
    slug: 'vintage-standing-clock',
    name: 'Vintage Standing Clock',
    category: 'decorative',
    shortDescription:
      'Classic round wooden-cased vintage clock mounted on a brass-accented wooden tripod stand with an antique-style dial.',
    longDescription:
      'Make a distinguished statement in living rooms, offices, and reading corners with this Vintage Standing Clock. Combining a turned warm-brown wooden clock housing, ivory vintage numeral dial, decorative top finial, and sturdy brass-fitted wooden tripod legs, it delivers timeless character without overwhelming your space.',
    imageUrl: '/images/decor-vintage-standing-clock.jpg',
    imageAlt: 'Kalamkaari Home Decor vintage standing clock on a brass-accented wooden tripod stand',
    featured: true,
    tags: ['vintage standing clock', 'clock', 'tripod', 'wooden', 'brass', 'vintage', 'antique'],
  },
  {
    id: 'dec-vintage-telescope',
    slug: 'vintage-telescope',
    name: 'Vintage Telescope',
    category: 'decorative',
    shortDescription:
      'Antique-finish brass extendable spyglass telescope paired with classic hinged vintage binoculars for collector shelves and study desks.',
    longDescription:
      'Evoke maritime exploration and old-world curiosity with this antique-finished Vintage Telescope set. Styled with engraved bronze-brass patina detailing alongside folding vintage-inspired binoculars, it brings classic collector charm to home libraries, executive desks, and curated display cabinets.',
    imageUrl: '/images/decor-vintage-telescope.jpg',
    imageAlt: 'Kalamkaari Home Decor antique brass vintage telescope and folding binoculars showpiece',
    tags: ['vintage telescope', 'telescope', 'binoculars', 'brass', 'antique', 'nautical', 'collector', 'gift'],
  },
  {
    id: 'dec-toy-guns',
    slug: 'toy-guns',
    name: 'Toy Guns',
    category: 'decorative',
    shortDescription:
      'Ornamental vintage-style wooden and metallic toy replica display pieces available in stand-mounted and classic wood-stock styles.',
    longDescription:
      'Designed purely as decorative heritage accents, these vintage-style Toy Guns showcase polished wood finishes paired with engraved or matte-black metallic detailing. Available in both classic engraved replica sets on a tabletop stand and glossy wood-grain twin-barrel styles, they suit themed interiors, collector shelves, and nostalgic gifting.',
    imageUrl: '/images/decor-toy-guns.jpg',
    imageAlt: 'Kalamkaari Home Decor ornamental wooden and engraved-metal vintage-style toy guns on a display stand',
    galleryImages: [
      {
        url: '/images/decor-toy-guns.jpg',
        alt: 'Kalamkaari Home Decor engraved wooden and metal replica display pieces on a stand',
        label: 'Engraved Display Stand Set',
      },
      {
        url: '/images/decor-toy-guns-2.jpg',
        alt: 'Kalamkaari Home Decor glossy wood-grain and matte-black twin-barrel decorative toy guns',
        label: 'Wood-Grain Twin-Barrel Style',
      },
    ],
    tags: ['toy guns', 'decorative', 'vintage', 'wooden', 'replica', 'showpiece', 'collector'],
  },
  {
    id: 'dec-vintage-telephone',
    slug: 'vintage-telephone',
    name: 'Vintage Telephone',
    category: 'decorative',
    shortDescription:
      'Classic antique-style rotary dial telephones crafted in candlestick black, wooden twin-bell, and embossed brass cradle finishes.',
    longDescription:
      'Add unmistakable heirloom charm to reception desks, living room consoles, and study tables with our Vintage Telephone collection. Available in timeless candlestick silhouettes, dark-wood rotary desk styles with twin brass bells, and intricately engraved golden brass cradle designs.',
    imageUrl: '/images/decor-vintage-telephone.jpg',
    imageAlt: 'Kalamkaari Home Decor trio of vintage rotary telephones in black candlestick, wooden brass, and embossed brass finishes',
    featured: true,
    tags: ['vintage telephone', 'telephone', 'rotary', 'brass', 'wooden', 'antique', 'showpiece', 'gift'],
  },
  {
    id: 'dec-wall-axe',
    slug: 'wall-axe',
    name: 'Wall Axe',
    category: 'decorative',
    shortDescription:
      'Bold decorative wall plaque featuring twin sculpted metallic axes and an ornate emblem mounted on a matte-black wooden shield.',
    longDescription:
      'Create a dramatic focal point for lounges, entertainment rooms, or themed interiors with this ornamental Wall Axe display plaque. Mounted on a contoured matte-black shield board, the twin brushed-metal decorative axes and sculpted centerpiece crest make a striking wall-art accent.',
    imageUrl: '/images/decor-wall-axe.jpg',
    imageAlt: 'Kalamkaari Home Decor ornamental twin metallic wall axe plaque mounted on a black shield board',
    tags: ['wall axe', 'wall decor', 'plaque', 'metal', 'decorative', 'showpiece', 'collector'],
  },
  {
    id: 'dec-vintage-wall-clock',
    slug: 'vintage-wall-clock',
    name: 'Vintage Wall Clock',
    category: 'decorative',
    shortDescription:
      'Station-style wooden hanging wall clock with a carved mounting bracket, turned finial, Roman numerals, and ornate vintage hands.',
    longDescription:
      'Bring timeless European railway-station elegance to hallways, living rooms, and foyers with this Vintage Wall Clock. Crafted with a warm dark-wood circular frame, sculpted wooden wall bracket with finial accent, cream Roman numeral dial, and delicate filigree hands, it elevates corners and corridors with classic warmth.',
    imageUrl: '/images/decor-vintage-wall-clock.jpg',
    imageAlt: 'Kalamkaari Home Decor station-style wooden vintage wall clock hanging from a carved wooden bracket with Roman numerals',
    featured: true,
    tags: ['vintage wall clock', 'wall clock', 'clock', 'wooden', 'station clock', 'roman numerals', 'vintage'],
  },
  {
    id: 'dec-handmade-wooden-wall-clock',
    slug: 'handmade-wooden-wall-clock',
    name: 'Handmade Wooden Wall Clock',
    category: 'decorative',
    shortDescription:
      'Distinctive oversized wristwatch-shaped wall clock handcrafted in warm natural wood grain with articulated strap links and classic dial.',
    longDescription:
      'Turn an everyday wall into a playful heritage conversation piece with our Handmade Wooden Wall Clock. Sculpted in the silhouette of a classic wristwatch—complete with carved wooden buckle, jointed strap links, warm natural grain, and crisp white dial with vintage numerals—it brings artisan charm to living rooms, studies, and cafes.',
    imageUrl: '/images/decor-handmade-wooden-wall-clock.jpg',
    imageAlt: 'Kalamkaari Home Decor handmade oversized wristwatch-shaped wooden wall clock',
    imageFit: 'contain',
    featured: true,
    tags: ['handmade wooden wall clock', 'wooden', 'wall clock', 'clock', 'wristwatch', 'handmade', 'gift'],
  },

  // D. Traditional & Cultural Collections
  {
    id: 'trad-channapatna',
    slug: 'channapatna-items-mysore',
    name: 'Channapatna Items (Mysore)',
    category: 'traditional',
    shortDescription:
      'Iconic lacquered wooden crafts from Mysore celebrated for their timeless gloss, vibrant heritage shades, and artistry.',
    imageUrl: '/images/trad-channapatna.jpg',
    imageAlt: 'Authentic glossy lacquered Channapatna decorative dolls from Mysore',
    featured: true,
    tags: ['channapatna', 'mysore', 'lacquer', 'cultural'],
  },
  {
    id: 'trad-clay-pooja-items',
    slug: 'clay-pooja-items',
    name: 'Clay Pooja Items',
    category: 'traditional',
    shortDescription:
      'Eco-friendly terracotta agal vilakku diyas, mini clay kalash pots, incense holders, vented domes, and colorful painted festive lamps.',
    longDescription:
      'Bring earthy authenticity to Karthigai Deepam, Diwali, Navaratri, and daily home devotion with our Clay Pooja Items collection. Stocked across traditional plain terracotta agal lamps, lotus and pedestal diyas, small earthen kalash pots, slotted lamp covers, agarbatti holders, and vibrant glazed festive diyas.',
    imageUrl: '/images/trad-clay-pooja-items.jpg',
    imageAlt: 'Kalamkaari Home Decor assortment of terracotta clay agal diyas, mini kalash pots, incense holders, and colorful painted lamps',
    featured: true,
    tags: ['clay pooja items', 'clay', 'terracotta', 'agal vilakku', 'diya', 'kalash', 'karthigai', 'diwali', 'pooja', 'traditional'],
  },
  {
    id: 'trad-clay-tulsi-maadam',
    slug: 'clay-tulsi-maadam',
    name: 'Clay Tulsi Maadam',
    category: 'traditional',
    shortDescription:
      'Handcrafted antique-painted terracotta Tulsi Maadam planters featuring scalloped lotus rims, carved temple borders, and built-in diya niches.',
    longDescription:
      'Honor sacred South Indian courtyard and balcony tradition with our Clay Tulsi Maadam (Vrindavan) collection. Crafted in warm ochre terracotta and muted forest-green accents across single-tier and tall stepped designs, each planter features etched motifs, scalloped lotus tops, and triangular niches for evening oil lamps.',
    imageUrl: '/images/trad-clay-tulsi-maadam.jpg',
    imageAlt: 'Kalamkaari Home Decor handcrafted antique-painted terracotta clay Tulsi Maadam planters with lamp niches',
    featured: true,
    tags: ['clay tulsi maadam', 'tulsi maadam', 'vrindavan', 'tulsi pot', 'clay', 'terracotta', 'planter', 'pooja', 'traditional'],
  },
  {
    id: 'trad-clay-lamps',
    slug: 'clay-lamps',
    name: 'Clay Lamps',
    category: 'traditional',
    shortDescription:
      'Hand-thrown terracotta cutout tealight lantern lamps and multi-wick tiered earthen deepam stands for Karthigai, Diwali, and daily devotion.',
    longDescription:
      'Create an enchanting golden glow for balconies, living room corners, Karthigai Deepam, and Diwali evenings with our Clay Lamps collection. Choose from graceful teardrop-cut terracotta tealight lanterns or traditional multi-wick tiered earthen deepam stands with carved central finials.',
    imageUrl: '/images/trad-clay-lamps.jpg',
    imageAlt: 'Kalamkaari Home Decor glowing hand-thrown terracotta clay cutout tealight lantern lamps',
    galleryImages: [
      {
        url: '/images/trad-clay-lamps.jpg',
        alt: 'Kalamkaari Home Decor glowing hand-thrown terracotta clay cutout tealight lantern lamps',
        label: 'Cutout Tealight Lanterns',
      },
      {
        url: '/images/trad-clay-lamps-2.jpg',
        alt: 'Kalamkaari Home Decor pair of multi-wick tiered terracotta clay deepam stands with carved finials',
        label: 'Multi-Wick Tiered Clay Deepams',
      },
      {
        url: '/images/trad-clay-lamps-3.jpg',
        alt: 'Kalamkaari Home Decor lit traditional terracotta agal vilakku clay diyas styled on a wooden jute tray with brass bells',
        label: 'Traditional Agal Vilakku Trio',
      },
      {
        url: '/images/trad-clay-lamps-4.jpg',
        alt: 'Kalamkaari Home Decor lit hand-painted floral terracotta clay diyas in vibrant orange, magenta, and teal tones',
        label: 'Hand-Painted Floral Clay Diyas',
      },
      {
        url: '/images/trad-clay-lamps-5.jpg',
        alt: 'Kalamkaari Home Decor set of lit glossy glazed leaf-shaped clay diyas with beaded gold rims in assorted jewel colors',
        label: 'Glazed Beaded Jewel-Tone Diyas',
      },
    ],
    featured: true,
    tags: ['clay lamps', 'clay lamp', 'agal vilakku', 'hand-painted diya', 'glazed diya', 'terracotta lamp', 'terracotta', 'multi-wick', 'tealight holder', 'lantern', 'diwali', 'karthigai', 'pooja', 'gift'],
  },
  {
    id: 'trad-sea-shell',
    slug: 'sea-shell',
    name: 'Sea Shell',
    category: 'traditional',
    shortDescription:
      'Natural ivory spiral sea shells and sacred conch shells (shankh/sangu) curated for pooja rituals, urli styling, and serene decor.',
    longDescription:
      'Symbolizing purity, auspicious beginnings, and coastal calm, our Sea Shell collection features smooth ivory spiral conches (Sangu / Shankh) across assorted sizes. Ideal for traditional South Indian pooja rooms, ceremonial displays, decorative bowls, and gifting.',
    imageUrl: '/images/trad-sea-shell.jpg',
    imageAlt: 'Kalamkaari Home Decor collection of natural ivory spiral sea shells and conch shells',
    featured: true,
    tags: ['sea shell', 'shells', 'conch', 'shankh', 'sangu', 'pooja', 'traditional', 'natural', 'decor'],
  },
  {
    id: 'trad-god-statues',
    slug: 'god-statues',
    name: 'God Statues',
    category: 'traditional',
    shortDescription:
      'Reverent, finely detailed deity statues suited for home altars, gifting, and sacred architectural spaces.',
    imageUrl: '/images/trad-god-statues.jpg',
    imageAlt: 'Finely detailed antique brass Indian deity statue on carved wooden pedestal',
    featured: true,
    tags: ['god statue', 'idol', 'brass', 'altar'],
  },
  {
    id: 'trad-brass-abhisekam-stands',
    slug: 'brass-abhisekam-stands',
    name: 'Brass Abhisekam Stands',
    category: 'traditional',
    shortDescription:
      'Traditional carved-rim brass abhisekam stands and spouted pedestal basins crafted for sacred home rituals and temples.',
    longDescription:
      'Designed for serene daily abhishekam and festive pooja ceremonies, our Brass Abhisekam Stands feature intricately patterned rims, graceful draining spouts, elevated pedestal bases, and deep bowl variations. Available across multiple traditional profiles to complement home altars and sacred spaces.',
    imageUrl: '/images/trad-brass-abhisekam-stands.jpg',
    imageAlt: 'Kalamkaari Home Decor traditional carved brass abhisekam stands and pedestal basins',
    featured: true,
    tags: ['brass abhisekam stands', 'abhishekam', 'brass', 'pooja', 'traditional', 'temple', 'ritual'],
  },
  {
    id: 'trad-brass-pooja-chowkis',
    slug: 'brass-pooja-chowkis',
    name: 'Brass Pooja Chowkis',
    category: 'traditional',
    shortDescription:
      'Ornate embossed brass pooja chowkis and pedestal offering stands featuring sculpted curved legs and etched lotus medallion tops.',
    longDescription:
      'Elevate idols, kalash pots, lamps, and festive offerings with our curated Brass Pooja Chowkis collection. Available in embossed flat-top round chowkis with carved legs, raised-rim pooja tray stands, and spun-finish pedestal thali bases suited for daily devotion, weddings, and housewarming gifts.',
    imageUrl: '/images/trad-brass-pooja-chowkis.jpg',
    imageAlt: 'Kalamkaari Home Decor collection of embossed brass pooja chowkis and pedestal offering stands',
    featured: true,
    tags: ['brass pooja chowkis', 'chowki', 'chowkis', 'pooja stand', 'pedestal', 'brass', 'pooja', 'traditional', 'gift'],
  },
  {
    id: 'trad-brass-pooja-bells',
    slug: 'brass-pooja-bells',
    name: 'Brass Pooja Bells',
    category: 'traditional',
    shortDescription:
      'Classic polished South Indian brass hand bells (ghanti) featuring ribbed handles and sculpted Nandi finials for sacred daily rituals.',
    longDescription:
      'Complete your pooja room altar with these gleaming Brass Pooja Bells (Nandi Ghanti). Crafted with turned ring-textured handles, flared traditional bell rims, and finely sculpted Nandi motifs crowning each handle—suited for daily aarti, temple ceremonies, and auspicious return gifting.',
    imageUrl: '/images/trad-brass-pooja-bells.jpg',
    imageAlt: 'Kalamkaari Home Decor row of traditional polished brass pooja hand bells with Nandi finials',
    featured: true,
    tags: ['brass pooja bells', 'pooja bell', 'nandi bell', 'ghanti', 'bell', 'brass', 'pooja', 'aarti', 'traditional'],
  },
  {
    id: 'trad-brass-buddha-statue',
    slug: 'brass-buddha-statue',
    name: 'Brass Buddha Statue',
    category: 'traditional',
    shortDescription:
      'Serene seated brass Buddha sculptures available in mosaic-inlaid robe and Bodhi tree pebble-tray centerpiece styles.',
    longDescription:
      'Bring calm presence and timeless artistry to living rooms, entry consoles, and meditation corners with our Brass Buddha Statue collection. Choose between intricately engraved brass idols with jewel-toned mosaic robe accents and serene seated Buddha centerpieces beneath a golden-and-green Bodhi tree with decorative pebble tray.',
    imageUrl: '/images/trad-brass-buddha-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor seated brass Buddha statue with engraved details and colorful mosaic robe inlay',
    galleryImages: [
      {
        url: '/images/trad-brass-buddha-statue.jpg',
        alt: 'Kalamkaari Home Decor seated brass Buddha statue with colorful mosaic inlay detailing on the robe',
        label: 'Mosaic-Inlaid Brass Buddha',
      },
      {
        url: '/images/trad-brass-buddha-statue-2.jpg',
        alt: 'Kalamkaari Home Decor seated Buddha beneath a golden-and-green Bodhi tree with floral accents and pebble tray',
        label: 'Buddha Under Bodhi Tree',
      },
      {
        url: '/images/trad-brass-buddha-statue-3.jpg',
        alt: 'Kalamkaari Home Decor golden brass meditating Buddha statues seated in front of sculpted Bodhi trees',
        label: 'Golden Bodhi-Tree Buddha Set',
      },
    ],
    featured: true,
    tags: [
      'brass buddha statue',
      'buddha',
      'budda',
      'bodhi tree',
      'brass',
      'statue',
      'idol',
      'traditional',
      'meditation',
      'gift',
    ],
  },
  {
    id: 'trad-brass-murugar-statue',
    slug: 'brass-murugar-statue',
    name: 'Brass Murugar Statue',
    category: 'traditional',
    shortDescription:
      'Regal South Indian brass Lord Murugar idols with the sacred Vel, carved prabhavali arch, and optional peacock companion on stepped pedestals.',
    longDescription:
      'Bring divine grace and South Indian temple artistry into your pooja room with our Brass Murugar Statue collection. Finely crafted with traditional temple detailing, choose between the standing Lord Murugar idol with Vel under a Yali-crowned prabhavali arch or the four-armed deity accompanied by an ornate brass peacock (Mayil) on a stepped lotus pedestal.',
    imageUrl: '/images/trad-brass-murugar-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor brass Lord Murugar statue holding the vel under an ornate carved prabhavali arch',
    galleryImages: [
      {
        url: '/images/trad-brass-murugar-statue.jpg',
        alt: 'Kalamkaari Home Decor brass Lord Murugar statue holding the vel under an ornate carved prabhavali arch',
        label: 'Standing Vel & Arch Idol',
      },
      {
        url: '/images/trad-brass-murugar-statue-2.jpg',
        alt: 'Kalamkaari Home Decor four-armed brass Lord Murugar idol with Vel, ornate peacock, and carved prabhavali arch',
        label: 'Murugar with Peacock (Mayil)',
      },
      {
        url: '/images/trad-brass-murugar-statue-3.jpg',
        alt: 'Kalamkaari Home Decor brass Bala Murugar idol seated atop a fanned-tail peacock holding Vel and lotus',
        label: 'Bala Murugar on Peacock',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['brass murugar statue', 'murugar', 'murugan', 'muruga', 'bala murugar', 'peacock', 'mayil', 'brass', 'vel', 'statue', 'idol', 'pooja', 'temple', 'traditional'],
  },
  {
    id: 'trad-brass-lamps',
    slug: 'brass-lamps',
    name: 'Brass Lamps',
    category: 'traditional',
    shortDescription:
      'Traditional South Indian brass lamps (vilakku) in Perumal, Vel, Saravana Bhava, dancing Ganesha, elephant, and peacock bell designs.',
    longDescription:
      'Illuminate daily prayers, festivals, and auspicious home occasions with our curated collection of Brass Lamps (Vilakku). Featuring Shankh-Chakra-Nama bowls, Tirupati Perumal arches, Vel emblems, Om Saravana Bhava star lamps, dancing Ganesha multi-wick diyas, elephant-borne Pavai lamps, and peacock lamps with hanging brass bells.',
    imageUrl: '/images/trad-brass-lamps.jpg',
    imageAlt: 'Kalamkaari Home Decor collection of traditional South Indian brass lamps with Perumal, Vel, Shankh-Chakra, and star motifs',
    galleryImages: [
      {
        url: '/images/trad-brass-lamps.jpg',
        alt: 'Kalamkaari Home Decor brass Shankh-Chakra, Perumal, Vel, and Saravana Bhava star lamps',
        label: 'Perumal, Vel & Star Lamps',
      },
      {
        url: '/images/trad-brass-lamps-2.jpg',
        alt: 'Kalamkaari Home Decor brass dancing Ganesha multi-wick lamp, elephant lamp, and peacock hanging-bell lamps',
        label: 'Ganesha, Elephant & Peacock Bell Lamps',
      },
      {
        url: '/images/trad-brass-lamps-3.jpg',
        alt: 'Kalamkaari Home Decor traditional brass Annam multi-wick lamps on carved lotus pedestals',
        label: 'Annam Multi-Wick Vilakku',
      },
      {
        url: '/images/trad-brass-lamps-4.jpg',
        alt: 'Kalamkaari Home Decor pair of stepped five-tier brass diya stands (padi vilakku)',
        label: '5-Step Brass Padi Vilakku',
      },
      {
        url: '/images/trad-brass-lamps-5.jpg',
        alt: 'Kalamkaari Home Decor brass akhand diya lamps with clear glass chimneys and star-cut brass dome lids',
        label: 'Glass-Dome Akhand Diyas',
      },
      {
        url: '/images/trad-brass-lamps-6.jpg',
        alt: 'Kalamkaari Home Decor pair of antique brass lotus-pedestal peacock annam diyas',
        label: 'Peacock Lotus-Pedestal Pair',
      },
      {
        url: '/images/trad-brass-lamps-7.jpg',
        alt: 'Kalamkaari Home Decor lit glass-dome brass akhand diya with vented brass cap',
        label: 'Lit Glass-Bell Akhand Diya',
      },
      {
        url: '/images/trad-brass-lamps-8.jpg',
        alt: 'Kalamkaari Home Decor lit cylindrical glass-chimney brass akhand diya with traditional vented dome lid',
        label: 'Festive Glass-Chimney Akhand Diya',
      },
    ],
    featured: true,
    tags: [
      'brass lamps',
      'vilakku',
      'diya',
      'deepam',
      'brass',
      'pooja',
      'traditional',
      'gift',
      'saravana bhava',
      'ganesha',
      'peacock',
      'annam',
      'padi vilakku',
      'step lamp',
      'akhand diya',
      'glass lamp',
      'lantern',
    ],
  },
  {
    id: 'trad-brass-kuthu-vilakku',
    slug: 'brass-kuthu-vilakku',
    name: 'Brass Kuthu Vilakku',
    category: 'traditional',
    shortDescription:
      'Tall ceremonial South Indian brass standing oil lamps (kuthu vilakku) featuring sculpted Ganesha or Annam peacock finials and fluted stems.',
    longDescription:
      'A timeless centerpiece for South Indian weddings, housewarmings, inaugurations, and grand pooja rooms. Choose between our tall Ganesha-crowned kuthu vilakku with a carved lotus-fluted stem or matched pairs featuring graceful Annam peacock finials and engraved circular drip trays.',
    imageUrl: '/images/trad-brass-kuthu-vilakku.jpg',
    imageAlt: 'Kalamkaari Home Decor tall traditional brass kuthu vilakku standing lamp with sculpted Ganesha finial',
    galleryImages: [
      {
        url: '/images/trad-brass-kuthu-vilakku.jpg',
        alt: 'Kalamkaari Home Decor tall traditional brass kuthu vilakku standing lamp with sculpted Ganesha finial',
        label: 'Ganesha-Finial Kuthu Vilakku',
      },
      {
        url: '/images/trad-brass-kuthu-vilakku-2.jpg',
        alt: 'Kalamkaari Home Decor matched pair of polished brass Annam peacock kuthu vilakku lamps with engraved bases',
        label: 'Annam Peacock Kuthu Vilakku Pair',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'brass kuthu vilakku',
      'kuthu vilakku',
      'standing lamp',
      'vilakku',
      'ganesha',
      'annam',
      'peacock',
      'brass',
      'pooja',
      'wedding',
      'housewarming',
      'traditional',
    ],
  },
  {
    id: 'trad-brass-god-statues',
    slug: 'brass-god-statues',
    name: 'Brass God Statues',
    category: 'traditional',
    shortDescription:
      'Finely detailed antique-finish brass deity statues including Saraswati, Lakshmi, temple idols, and Dashavataram wooden-arch sets.',
    longDescription:
      'Enrich your home altar, Navaratri golu display, and festive gifting with our curated Brass God Statues collection. Featuring Goddess Saraswati seated on lotus pedestals holding the veena, Lakshmi blessings idols, standing temple deities, and complete Dashavataram brass idol sets mounted inside carved wooden temple arches with hanging bells.',
    imageUrl: '/images/trad-brass-god-statues.jpg',
    imageAlt: 'Kalamkaari Home Decor collection of traditional brass deity statues including Saraswati with veena and temple idols',
    galleryImages: [
      {
        url: '/images/trad-brass-god-statues.jpg',
        alt: 'Kalamkaari Home Decor collection of brass Saraswati, Lakshmi, and temple deity statues',
        label: 'Saraswati, Lakshmi & Temple Idols',
      },
      {
        url: '/images/trad-brass-god-statues-2.jpg',
        alt: 'Kalamkaari Home Decor brass Dashavataram idol set arranged inside a carved dark-wood temple arch with brass bell',
        label: 'Dashavataram Wooden-Arch Set',
      },
      {
        url: '/images/trad-brass-god-statues-3.jpg',
        alt: 'Kalamkaari Home Decor showroom shelves of brass Lakshmi, Saraswati, Ganesha, and arched temple deity statues',
        label: 'Deity Gallery & Arched Idols',
      },
      {
        url: '/images/trad-brass-god-statues-4.jpg',
        alt: 'Kalamkaari Home Decor brass Kamadhenu with calf, Lord Hanuman, serpent-hood goddess, Vishnu arch idol, and etched vases',
        label: 'Kamadhenu, Hanuman & Temple Set',
      },
      {
        url: '/images/trad-brass-god-statues-5.jpg',
        alt: 'Kalamkaari Home Decor antique brass Radha Krishna statue standing on a lotus pedestal',
        label: 'Radha Krishna Lotus-Base Idol',
      },
      {
        url: '/images/trad-brass-god-statues-6.jpg',
        alt: 'Kalamkaari Home Decor antique brass Lord Krishna idol playing flute on a carved pedestal',
        label: 'Brass Krishna Idol',
      },
      {
        url: '/images/trad-brass-god-statues-7.jpg',
        alt: 'Kalamkaari Home Decor matched pair of antique brass Lakshmi and Ganesha idols seated on lotus pedestals',
        label: 'Lakshmi & Ganesha Pair',
      },
    ],
    featured: true,
    tags: [
      'brass god statues',
      'saraswati',
      'lakshmi',
      'ganesha',
      'dashavataram',
      'vishnu',
      'kamadhenu',
      'hanuman',
      'radha krishna',
      'krishna',
      'brass',
      'god statue',
      'idol',
      'pooja',
      'golu',
      'traditional',
    ],
  },
  {
    id: 'trad-brass-venkateshwara-statue',
    slug: 'brass-venkateshwara-statue',
    name: 'Brass Venkateshwara Statue',
    category: 'traditional',
    shortDescription:
      'Regal South Indian brass Lord Venkateshwara (Balaji) idols available standing on a lotus pedestal or framed inside a carved wooden mandapam.',
    longDescription:
      'Invite timeless serenity and temple grandeur into your home altar with our Brass Venkateshwara Statue collection. Choose between the standalone standing Lord Balaji idol on a carved lotus pedestal or the grand carved wooden Lakshmi mandapam arrangement featuring hanging brass bells, ornate prabhavali arch, twin lamps, and stepped brass platform.',
    imageUrl: '/images/trad-brass-venkateshwara-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor standing brass Lord Venkateshwara Balaji statue on a carved lotus pedestal',
    galleryImages: [
      {
        url: '/images/trad-brass-venkateshwara-statue.jpg',
        alt: 'Kalamkaari Home Decor standing brass Lord Venkateshwara Balaji statue on a carved lotus pedestal',
        label: 'Standing Lotus-Pedestal Idol',
      },
      {
        url: '/images/trad-brass-venkateshwara-statue-2.jpg',
        alt: 'Kalamkaari Home Decor brass Lord Venkateshwara idol inside a carved wooden mandapam with hanging bells and brass lamps',
        label: 'Carved Wooden Mandapam Set',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'brass venkateshwara statue',
      'venkateshwara',
      'venkateswara',
      'balaji',
      'perumal',
      'mandapam',
      'brass',
      'statue',
      'idol',
      'pooja',
      'temple',
      'traditional',
    ],
  },
  {
    id: 'trad-brass-vinayaga-statue',
    slug: 'brass-vinayaga-statue',
    name: 'Brass Vinayaga Statue',
    category: 'traditional',
    shortDescription:
      'Auspicious seated brass Lord Vinayaga (Ganesha) idols on carved pedestals or elevated lotus arches with Mushika and sacred offerings.',
    longDescription:
      'Welcome blessings, wisdom, and prosperity into your home with our finely sculpted Brass Vinayaga Statue collection. Choose between the regal square-pedestal idol with offering bowl or the serene lotus-seated Ganesha framed by sweeping arches with blooming lotus, modak bowl, and Mushika below.',
    imageUrl: '/images/trad-brass-vinayaga-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor seated brass Lord Vinayaga Ganesha statue with Mushika and offering bowl on carved pedestal',
    galleryImages: [
      {
        url: '/images/trad-brass-vinayaga-statue.jpg',
        alt: 'Kalamkaari Home Decor seated brass Lord Vinayaga Ganesha statue with Mushika and offering bowl on carved pedestal',
        label: 'Carved Pedestal Vinayaga',
      },
      {
        url: '/images/trad-brass-vinayaga-statue-2.jpg',
        alt: 'Kalamkaari Home Decor antique brass Lord Vinayaga seated on a lotus arch with blooming lotus, modak bowl, and Mushika',
        label: 'Lotus-Arch Vinayaga with Mushika',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: [
      'brass vinayaga statue',
      'vinayaga',
      'vinayagar',
      'ganesha',
      'ganesh',
      'pillaiyar',
      'brass',
      'statue',
      'idol',
      'pooja',
      'traditional',
      'gift',
    ],
  },
  {
    id: 'trad-maakal-stone-vinayaga',
    slug: 'maakal-stone-vinayaga-statue',
    name: 'Maakal Stone Vinayaga Statue',
    category: 'traditional',
    shortDescription:
      'Authentic hand-carved black maakal stone Lord Vinayaga (Ganesha) idol featuring traditional white-etched folk ornamentation.',
    longDescription:
      'Rooted in classic South Indian stone-carving heritage, this Maakal Stone Vinayaga Statue is hand-carved in dark natural stone with delicate white-lined geometric and vibhuti motifs across the crown, trunk, garments, and lotus base. Ideal for serene pooja rooms, outdoor niches, garden sanctuaries, and housewarming gifts.',
    imageUrl: '/images/trad-maakal-stone-vinayaga.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-carved black maakal stone Lord Vinayaga Ganesha statue with white-etched patterns',
    imageFit: 'contain',
    featured: true,
    tags: [
      'maakal stone vinayaga statue',
      'maakal',
      'makkal',
      'stone',
      'vinayaga',
      'vinayagar',
      'ganesha',
      'pillaiyar',
      'statue',
      'idol',
      'pooja',
      'traditional',
    ],
  },
  {
    id: 'trad-granite-vinayaga-statue',
    slug: 'handcrafted-granite-vinayaga-statue',
    name: 'Handcrafted Granite Vinayaga Statue',
    category: 'traditional',
    shortDescription:
      'Authentic hand-carved gray granite Lord Vinayaga (Ganesha) idol sculpted with traditional temple halo, sacred attributes, and solid stone finish.',
    longDescription:
      'Celebrating enduring South Indian stone craftsmanship, this Handcrafted Granite Vinayaga Statue is chiseled in natural gray granite with a carved prabhavali halo, classic seated posture, sacred attributes, and subtle etched accents. Built for serene home altars, main-door niches, courtyards, and garden sanctuaries.',
    imageUrl: '/images/trad-granite-vinayaga-statue.jpg',
    imageAlt: 'Kalamkaari Home Decor handcrafted gray granite Lord Vinayaga Ganesha statue',
    imageFit: 'contain',
    featured: true,
    tags: [
      'handcrafted granite vinayaga statue',
      'granite',
      'stone',
      'vinayaga',
      'vinayagar',
      'ganesha',
      'pillaiyar',
      'statue',
      'idol',
      'pooja',
      'outdoor',
      'traditional',
    ],
  },
  {
    id: 'trad-rajasthani-statues',
    slug: 'traditional-rajasthani-statues',
    name: 'Traditional Rajasthani Statues',
    category: 'traditional',
    shortDescription:
      'Vibrant hand-painted Rajasthani metal folk figurines, pot-bearer tealight statues, and peacock candle holders with pierced detailing.',
    longDescription:
      'Bring joyful folk vibrancy and Rajasthani artistry to living rooms, foyers, and side tables with our Traditional Rajasthani Statues. Choose from hand-painted folk musicians with peacock tealight stands or full ensembles of turbaned Rajasthani men and graceful pot-bearing women with pierced golden candle holders.',
    imageUrl: '/images/trad-rajasthani-statues.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted traditional Rajasthani metal folk musician statue and peacock tealight holder',
    galleryImages: [
      {
        url: '/images/trad-rajasthani-statues.jpg',
        alt: 'Kalamkaari Home Decor hand-painted traditional Rajasthani metal folk musician statue and peacock tealight holder',
        label: 'Folk Musician & Peacock Stand',
      },
      {
        url: '/images/trad-rajasthani-statues-2.jpg',
        alt: 'Kalamkaari Home Decor set of five hand-painted Rajasthani metal folk figures and pierced-pot tealight holders',
        label: 'Rajasthani Folk Ensemble (5 Pieces)',
      },
      {
        url: '/images/trad-rajasthani-statues-3.jpg',
        alt: 'Kalamkaari Home Decor hand-painted Rajasthani peacock horn planter vase paired with a pierced golden metal lantern',
        label: 'Peacock Vase & Pierced Lantern',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['traditional rajasthani statues', 'rajasthani', 'folk doll', 'pot bearer', 'metal', 'peacock', 'tealight', 'traditional', 'gift'],
  },
  {
    id: 'trad-thanjavur-dancing-doll',
    slug: 'thanjavur-dancing-doll',
    name: 'Thanjavur Dancing Doll',
    category: 'traditional',
    shortDescription:
      'Iconic hand-painted Thanjavur dancing dolls (Thalayatti Bommai) available in assorted sizes and vibrant colorways with antique gold jewelry.',
    longDescription:
      'Celebrate the timeless heritage of Tamil Nadu with our traditional Thanjavur Dancing Doll (Thalayatti Bommai) collection. Hand-painted in emerald green, crimson, coral-orange, royal blue, and navy with intricate antique gold crown, necklaces, and waist belt detailing, these classic South Indian bobblehead dancers come in multiple sizes—ideal for living rooms, Navaratri golu displays, and gifting.',
    imageUrl: '/images/trad-thanjavur-dancing-doll.jpg',
    imageAlt: 'Kalamkaari Home Decor hand-painted Thanjavur dancing doll (Thalayatti Bommai) in green, red, and gold attire',
    galleryImages: [
      {
        url: '/images/trad-thanjavur-dancing-doll.jpg',
        alt: 'Kalamkaari Home Decor hand-painted Thanjavur dancing doll (Thalayatti Bommai) in green, red, and gold attire',
        label: 'Emerald & Crimson Dancer',
      },
      {
        url: '/images/trad-thanjavur-dancing-doll-2.jpg',
        alt: 'Kalamkaari Home Decor trio of Thanjavur dancing dolls in tall coral-blue and smaller green-red and navy-gold styles',
        label: 'Assorted Sizes & Colorways Trio',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['thanjavur dancing doll', 'thanjavur doll', 'thalayatti bommai', 'dancing doll', 'golu', 'navaratri', 'south indian', 'traditional', 'tamil nadu', 'gift'],
  },
  {
    id: 'trad-tanjore-paintings',
    slug: 'tanjore-paintings',
    name: 'Tanjore Paintings',
    category: 'traditional',
    shortDescription:
      'Ornate framed Tanjore paintings featuring Saraswathi, Baby Krishna, Gajalakshmi, and Lord Ganesha with embossed golden arches and rich traditional detail.',
    longDescription:
      'Bring sacred South Indian artistry and heirloom elegance to pooja rooms, living halls, and wedding gifting with our Tanjore Paintings collection. Available in finely framed Saraswathi with veena, Baby Krishna with attendants, Gajalakshmi flanked by elephants, and seated Lord Ganesha artworks adorned with radiant embossed gold-toned relief detailing.',
    imageUrl: '/images/trad-tanjore-paintings-1.jpg',
    imageAlt: 'Kalamkaari Home Decor framed Tanjore painting of Goddess Saraswathi playing the veena seated on a lotus',
    galleryImages: [
      {
        url: '/images/trad-tanjore-paintings-1.jpg',
        alt: 'Kalamkaari Home Decor framed Tanjore painting of Goddess Saraswathi playing the veena seated on a lotus',
        label: 'Saraswathi with Veena',
      },
      {
        url: '/images/trad-tanjore-paintings-2.jpg',
        alt: 'Kalamkaari Home Decor framed Tanjore painting of Baby Krishna with attendants under an embossed golden arch',
        label: 'Baby Krishna with Attendants',
      },
      {
        url: '/images/trad-tanjore-paintings-3.jpg',
        alt: 'Kalamkaari Home Decor beaded-frame Tanjore painting of Goddess Gajalakshmi flanked by elephants under a golden arch',
        label: 'Gajalakshmi',
      },
      {
        url: '/images/trad-tanjore-paintings-4.jpg',
        alt: 'Kalamkaari Home Decor beaded-frame Tanjore painting of Lord Ganesha seated on a golden throne with offerings',
        label: 'Lord Ganesha',
      },
    ],
    imageFit: 'contain',
    featured: true,
    tags: ['tanjore paintings', 'tanjore painting', 'thanjavur painting', 'saraswathi', 'krishna', 'gajalakshmi', 'lakshmi', 'ganesha', 'vinayagar', 'wall art', 'framed art', 'pooja', 'traditional', 'gift'],
  },
];
