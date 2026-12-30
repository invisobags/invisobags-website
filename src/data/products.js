/*
  PRODUCT DATA
  ------------
  Add, edit or remove a product here and every page updates: menus, category
  pages, product pages, gallery, search and related products.

  specs:  leave a value out and the website shows "Available on request".
          Only enter figures confirmed by the company.
  photos: put image files in  src/assets/products/<slug>/  (01.jpg, 02.jpg ...).
          They are picked up automatically; the first one is the main photo.
*/

const NW = 'Non-woven fabric'
const PRINT = 'Screen, offset or flexo'
const MADE = 'Made to order'

export const products = [
  /* ---------------- Non-woven ---------------- */
  {
    slug: 'standard-non-woven-bags', category: 'non-woven-bags', name: 'Standard Non-Woven Bags', featured: true,
    short: 'The everyday printed carry bag, in the size and colour your business needs.',
    overview: 'A dependable carry bag for shops, showrooms and events. It is made from 100% polypropylene non-woven fabric between 60 and 120 GSM, so the weight can be matched to what the bag has to carry.',
    specs: { material: '100% polypropylene non-woven fabric', gsm: '60–120 GSM', sizesNote: 'Made to order', colours: 'Matched to your brand', printing: PRINT },
    features: ['Washable and reusable', 'Tear-resistant and lightweight', 'Water resistant', 'Three printing methods to choose from'],
    custom: ['Size', 'Colour', 'Logo and artwork printing'],
    uses: ['Retail and shopping', 'Events and promotions', 'Fashion and apparel'],
  },
  {
    slug: 'multicolor-non-woven-bags', category: 'non-woven-bags', name: 'Multicolor Non-Woven Bags',
    short: 'Photos, colours and your full message, printed across the bag.',
    overview: 'Multicolor printing puts your whole story on the bag: product photographs, logos, colour backgrounds and contact details in one design. The photos here show bags printed for home decor, bridal wear, electrical goods, jewellery, mobile phones, farm supplies and festive greetings.',
    specs: { material: NW, printing: 'Multicolor' },
    features: ['Photographs and colour blends in one design', 'Shown with text in English, Marathi and Tamil', 'Printed side panels on selected designs', 'Handles in colours that suit the artwork'],
    custom: ['Artwork and photographs', 'Logo and contact details', 'Bag and handle colour'],
    uses: ['Retail and shopping', 'Jewellery and lifestyle brands', 'Fashion and apparel', 'Events and promotions'],
  },
  {
    slug: 'jewellery-bags', category: 'non-woven-bags', name: 'Jewellery Bags',
    seoTitle: 'Jewellery Bags with Shop Name Printing | Chirag Enterprise',
    short: 'Zip-top non-woven bags for jewellers, printed with your shop name.',
    overview: 'Made for jewellery shops that want customers to carry their name home. These non-woven bags close with a zip and have a clear front panel, with your shop name, address and phone numbers in the design. The photos show bags made for jewellers in Mumbai.',
    specs: { material: `${NW} with clear front panel`, colours: 'Pink, orange and cream shown. Ask us for other colours', printing: 'Custom print' },
    features: ['Zip closure at the top', 'Clear front panel, with a zip pocket on some designs', 'Mesh handles', 'Bound edges, in a matching or contrast colour'],
    custom: ['Shop name, logo and contact details', 'Bag and border colour', 'Shape, with straight or rounded corners'],
    uses: ['Jewellery and lifestyle brands', 'Retail and shopping'],
  },
  {
    slug: 'non-woven-metallic-bags', category: 'non-woven-bags', name: 'Non-Woven Metallic Bags', featured: true,
    short: 'A metallic finish for gifting, festive packaging and premium retail.',
    overview: 'The metallic surface gives a non-woven bag more presence on a counter or in a gift stack. Five sizes run from a compact 9 × 9 inch bag to a 17 × 14 inch carrier.',
    specs: { material: `${NW} with metallic finish`, sizes: [[9, 9, 4], [10, 12, 4], [12, 14, 4], [15, 12, 4], [17, 14, 5]], printing: 'Custom print', moq: '2,000 pieces per size and colour' },
    features: ['Elegant metallic finish', 'Tear-resistant', 'Reusable, recyclable material', 'Vibrant custom print'],
    custom: ['Size', 'Colour', 'Branding'],
    uses: ['Corporate gifting', 'Jewellery and lifestyle brands', 'Retail and shopping'],
  },
  {
    slug: 'non-woven-cake-sweet-bags', category: 'non-woven-bags', name: 'Non-Woven Cake / Sweet Bags', featured: true,
    short: 'Wide-gusset 80 GSM bags that carry cake and sweet boxes level.',
    overview: 'Cake and sweet boxes need a wide, flat base. These 80 GSM bags have a 7.5 inch gusset and come in two sizes for bakeries and sweet shops.',
    specs: { material: 'Food-grade non-woven fabric', gsm: '80 GSM', sizes: [[10, 9.5, 7.5], [14, 9, 7.5]], sizeFormat: 'W × H × G', moq: '5,000 pieces per size' },
    features: ['7.5 inch gusset for boxed cakes and sweets', 'Non-toxic, food-grade fabric', 'Reinforced stitching', 'Reusable and recyclable'],
    custom: ['Colour', 'Shop name and logo printing'],
    uses: ['Bakeries and sweet shops', 'Events and promotions'],
  },
  {
    slug: 'non-woven-sheet-bags', category: 'non-woven-bags', name: 'Non-Woven Sheet Bags',
    short: 'Full-colour printed panels for branding, gifting and everyday use.',
    overview: 'A full-colour printed panel turns the whole front of the bag into your artwork: a product photograph, a pattern or a campaign. Popular with jewellers and showrooms.',
    specs: { material: NW, sizesNote: MADE, printing: 'Full-colour printed panels' },
    features: ['Full-colour printed panel', 'Resists moisture and dust', 'High-strength fabric and stitching', 'Lightweight, with a strong load capacity'],
    custom: ['Size', 'Panel artwork', 'Logo'],
    uses: ['Retail and shopping', 'Jewellery and lifestyle brands', 'Corporate gifting', 'Events and promotions'],
  },
  {
    slug: 'non-woven-sparkle-bags', category: 'non-woven-bags', name: 'Non-Woven Sparkle Bags',
    short: 'A sparkle finish in five sizes and multiple colours.',
    overview: 'For celebrations, festive retail and gifting. Sparkle bags come in five sizes, from a compact 9 × 9 inch bag to a 17 × 14 inch carrier.',
    specs: { material: `${NW} with sparkle finish`, sizes: [[9, 9, 4], [10, 12, 4], [12, 14, 4], [15, 12, 4], [17, 14, 5]], colours: 'Grey, gold, green and purple shown. Multiple colours available', moq: '2,000 pieces per size and colour' },
    features: ['Light-catching sparkle finish', 'Durable and reusable', 'Five sizes'],
    custom: ['Size', 'Colour', 'Branding'],
    uses: ['Corporate gifting', 'Events and promotions', 'Jewellery and lifestyle brands'],
  },
  {
    slug: 'non-woven-thermal-delivery-bags', category: 'non-woven-bags', name: 'Non-Woven Thermal Delivery Bags', featured: true,
    seoTitle: 'Thermal & Cooler Bags with Logo Printing | Chirag Enterprise',
    short: 'Also called cooler bags. Designed for food delivery and temperature retention, in four sizes.',
    overview: 'Thermal bags, also known as cooler bags, are made for orders that need to arrive the way they left the kitchen. Four sizes cover single meals through to larger orders.',
    specs: { material: NW, sizes: [[4.5, 9, 4], [7.5, 9, 4], [9, 10, 6], [10, 12, 7.5]], colours: 'White, pink, sky blue, black, green and lilac shown. Ask us for other colours', moq: '2,000 pieces per size and colour' },
    features: ['Insulated, keeps food hot or cold for longer', 'Fold-over top flap and metallic-look inner lining', 'Reinforced stitching', 'Reusable and recyclable', 'Lightweight with comfortable handles'],
    custom: ['Size', 'Colour', 'Restaurant or brand printing'],
    uses: ['Food delivery', 'Hospitality', 'Bakeries and sweet shops'],
  },

  /* ---------------- Cotton totes ---------------- */
  {
    slug: 'dual-colour-cotton-tote-bags', category: 'cotton-tote-bags', name: 'Dual Colour Cotton Tote Bags', featured: true,
    short: 'Natural cotton with a contrast base and handles, in seven colours.',
    overview: 'Natural cotton with a contrast base and matching handles, in seven colours. The tote has its own character even before your logo goes on.',
    specs: { material: 'Cotton', sizes: [[13, 15]], sizeFormat: 'W × H, may vary by ±0.5 inch', colours: 'Blue, sage green, coral pink, navy blue, maroon, red and yellow' },
    features: ['Two-tone look in seven colours', 'Reusable cotton construction', 'Ample room for daily essentials', 'Ready to carry your logo'],
    custom: ['Colour combination', 'Logo and artwork printing'],
    uses: ['Retail and shopping', 'Corporate gifting', 'Fashion and apparel'],
  },
  {
    slug: 'regular-cotton-tote-bags', category: 'cotton-tote-bags', name: 'Regular Cotton Tote Bags',
    short: 'A classic cotton tote for shopping, gifting, retail and promotions.',
    overview: 'The familiar cotton tote, available in different styles and designs with customised prints. Washable options are available where applicable.',
    specs: { material: 'Cotton', sizes: [[14, 16]], sizeFormat: 'Sample size shown. Other sizes made to order', printing: 'Customised prints' },
    features: ['Biodegradable, reusable cotton', 'Reinforced stitching', 'Soft cotton handles', 'Washable options as applicable'],
    custom: ['Print', 'Style and design'],
    uses: ['Retail and shopping', 'Corporate gifting', 'Events and promotions'],
  },
  {
    slug: 'customized-printed-cotton-tote-bags', category: 'cotton-tote-bags', name: 'Customized Printed Cotton Tote Bags', featured: true,
    short: 'Your artwork on a reusable cotton tote.',
    overview: 'Start with your logo, an illustration or an event theme. We work from your artwork to a printed cotton tote people will want to carry again.',
    specs: { material: 'Cotton', sizes: [[14, 16]], sizeFormat: 'Sample size shown. Other sizes made to order', printing: 'Customised to your artwork' },
    features: ['Your logo or your own design', 'Biodegradable, reusable cotton', 'Reinforced stitching', 'Soft cotton handles'],
    custom: ['Artwork and logo', 'Print colours', 'Style'],
    uses: ['Events and promotions', 'Corporate gifting', 'Conferences and exhibitions'],
  },

  /* ---------------- Jute ---------------- */
  {
    slug: 'customised-jute-printed-bags', category: 'jute-bags', name: 'Customised Jute Printed Bags',
    short: 'Your logo, message or artwork printed on natural jute.',
    overview: 'Start with your own design. Send us a logo, a brand message or finished artwork, and we will discuss how to place it on a jute bag, along with the size and handle that suit it.',
    specs: { material: 'Natural jute', sizesNote: MADE, colours: 'Natural and off-white shown, with plain, pink or tan borders', printing: 'Custom print' },
    features: ['Printed with your own design', 'Single-colour and multicolour logos shown', 'Natural, biodegradable jute', 'Reusable, so your brand is seen again'],
    custom: ['Logo and artwork printing', 'Size', 'Handle style, where available'],
    uses: ['Retail and shopping', 'Corporate gifting', 'Events and promotions'],
  },
  {
    slug: 'promotional-jute-bags', category: 'jute-bags', name: 'Promotional Jute Bags',
    short: 'Jute carry bags printed for campaigns and giveaways.',
    overview: 'A practical giveaway with natural texture. Print a campaign, a logo or an event name on a bag people can reuse.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Natural, biodegradable jute', 'Reusable construction', 'Custom printing'],
    custom: ['Size', 'Print', 'Handle style, where available'],
    uses: ['Events and promotions', 'Retail and shopping'],
  },
  {
    slug: 'premium-jute-bags', category: 'jute-bags', name: 'Premium Jute Bags', featured: true,
    short: 'Refined jute bags for gifting and premium retail.',
    overview: 'For brands that want the packaging to feel like part of the gift. Natural jute with space for a restrained logo or a fuller design.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Natural, biodegradable jute', 'Sturdy, high-capacity build', 'Different handle styles'],
    custom: ['Size', 'Print', 'Handle style, where available'],
    uses: ['Corporate gifting', 'Jewellery and lifestyle brands', 'Hospitality'],
  },
  {
    slug: 'gusset-jute-bags', category: 'jute-bags', name: 'Gusset Jute Bags',
    short: 'A gusseted base that gives the bag more room.',
    overview: 'The side gusset opens out for boxed or bulkier items, which makes this style useful for groceries, hampers and retail purchases.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Gusseted construction', 'Natural, biodegradable jute', 'Reusable'],
    custom: ['Size', 'Print', 'Handle style, where available'],
    uses: ['Retail and shopping', 'Corporate gifting'],
  },
  {
    slug: 'conference-jute-bags', category: 'jute-bags', name: 'Conference Jute Bags',
    short: 'Delegate bags for conferences and exhibitions.',
    overview: 'Hand delegates a bag they will use after the event. Conference bags can carry the event name, dates and sponsor branding.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Suited to delegate kits', 'Natural, biodegradable jute', 'Space for event branding'],
    custom: ['Event and sponsor printing', 'Handle style, where available'],
    uses: ['Conferences and exhibitions', 'Corporate gifting'],
  },
  {
    slug: 'designer-jute-bags', category: 'jute-bags', name: 'Designer Jute Bags',
    short: 'Patterned jute bags with a fashion-led look.',
    overview: 'Pattern and colour bring a different character to natural jute. A good fit for boutiques, lifestyle brands and festive gifting.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Decorative patterns', 'Natural, biodegradable jute', 'Reusable construction'],
    custom: ['Pattern and print', 'Handle style, where available'],
    uses: ['Fashion and apparel', 'Jewellery and lifestyle brands'],
  },
  {
    slug: 'border-jute-bags', category: 'jute-bags', name: 'Border Jute Bags',
    short: 'Natural jute finished with a contrast border.',
    overview: 'A coloured border frames the bag and gives your logo a clean panel to sit on.',
    specs: { material: '100% natural jute', sizesNote: MADE, printing: 'Custom print' },
    features: ['Contrast border', 'Natural, biodegradable jute', 'Sturdy, high-capacity build'],
    custom: ['Size', 'Print', 'Handle style, where available'],
    uses: ['Retail and shopping', 'Corporate gifting', 'Events and promotions'],
  },

  /* ---------------- Drawstring ---------------- */
  {
    slug: 'sport-drawstring-bags', category: 'drawstring-bags', name: 'Sport Drawstring Bags', featured: true,
    short: 'Shoulder-worn drawstring bags for teams, gyms and events.',
    overview: 'The cords close the bag and carry it on the shoulders. A light, brandable bag for sports days, gyms and travel.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Reinforced seams and drawstrings', 'Folds away easily', 'Cords double as straps'],
    custom: ['Team, event or brand printing'],
    uses: ['Events and promotions', 'Corporate gifting'],
  },
  {
    slug: 'cotton-drawstring-pouches', category: 'drawstring-bags', name: 'Cotton Drawstring Pouches',
    short: 'Small cotton pouches for gifting and product packaging.',
    overview: 'A soft cotton pouch that closes with a pull of the cord. Use it for favours, jewellery, samples or small products.',
    specs: { material: 'Cotton', sizesNote: MADE, printing: 'Logo printing' },
    features: ['Lightweight construction', 'Convenient drawstring closure', 'Reusable'],
    custom: ['Logo or message printing'],
    uses: ['Corporate gifting', 'Jewellery and lifestyle brands'],
  },
  {
    slug: 'drawstring-tote-bags', category: 'drawstring-bags', name: 'Drawstring Tote Bags',
    short: 'A tote with handles and a closing drawstring.',
    overview: 'Carry it by the handles and close it with the cord. It keeps contents together better than an open tote.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Handles and drawstring in one bag', 'Lightweight construction', 'Suited to travel and shopping'],
    custom: ['Logo and artwork printing'],
    uses: ['Retail and shopping', 'Events and promotions'],
  },
  {
    slug: 'round-drawstring-bags', category: 'drawstring-bags', name: 'Round Drawstring Bags',
    short: 'A round base that lets the bag stand on its own.',
    overview: 'The round base gives this drawstring style a fuller shape, handy for gifts, toiletries and hampers.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Round base', 'Convenient drawstring closure', 'Lightweight construction'],
    custom: ['Logo or pattern printing'],
    uses: ['Corporate gifting', 'Hospitality'],
  },
  {
    slug: 'drawstring-bags-with-zipper', category: 'drawstring-bags', name: 'Drawstring Bags with Zipper',
    short: 'A drawstring bag with an added zipper.',
    overview: 'A drawstring main compartment with a zipper for the things you want to keep secure and within reach.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Zipper and drawstring', 'Lightweight construction', 'Suited to sports and travel'],
    custom: ['Team, event or brand printing'],
    uses: ['Events and promotions', 'Corporate gifting'],
  },

  /* ---------------- Pouches ---------------- */
  {
    slug: 'personalized-name-pouches', category: 'cotton-jute-pouches', name: 'Personalized Name Pouches', featured: true,
    short: 'Pouches carrying the recipient’s name.',
    overview: 'A name turns a simple pouch into a gift. Popular for weddings, team gifts and celebrations.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Personalised with names', 'Reusable construction', 'Zipper closure where applicable'],
    custom: ['Names', 'Colour and design'],
    uses: ['Corporate gifting', 'Events and promotions'],
  },
  {
    slug: 'makeup-pouches', category: 'cotton-jute-pouches', name: 'Makeup Pouches',
    short: 'Printed pouches for beauty brands and gift sets.',
    overview: 'Sized for everyday beauty essentials and ready for your pattern or logo. Use them as packaging, a gift with purchase or a product in their own right.',
    specs: { sizesNote: MADE, printing: 'Logo printing' },
    features: ['Customised designs', 'Reusable construction', 'Zipper closure where applicable'],
    custom: ['Pattern and print', 'Logo'],
    uses: ['Jewellery and lifestyle brands', 'Corporate gifting'],
  },
  {
    slug: 'jute-pouches', category: 'cotton-jute-pouches', name: 'Jute Pouches',
    short: 'Natural jute pouches for gifting and promotions.',
    overview: 'The jute texture suits earthy, handmade and eco-conscious brands. Add a small logo for favours and promotional gifts.',
    specs: { material: 'Jute', sizesNote: MADE, printing: 'Logo printing' },
    features: ['Jute material', 'Reusable construction', 'Customised designs'],
    custom: ['Logo or design'],
    uses: ['Corporate gifting', 'Events and promotions'],
  },
  {
    slug: 'cotton-cosmetic-pouches', category: 'cotton-jute-pouches', name: 'Cotton Cosmetic Pouches',
    short: 'Soft cotton pouches for cosmetics and travel.',
    overview: 'A cotton pouch for toiletries and cosmetics that works for hotels, beauty brands and travel gifting.',
    specs: { material: 'Cotton', sizesNote: MADE, printing: 'Logo printing' },
    features: ['Cotton material', 'Reusable construction', 'Zipper closure where applicable'],
    custom: ['Logo or design'],
    uses: ['Hospitality', 'Jewellery and lifestyle brands'],
  },

  /* ---------------- Suit covers ---------------- */
  {
    slug: 'side-zip-suit-covers', category: 'suit-covers', name: 'Side Zip Suit Covers',
    short: 'Easy side access, with a handle for carrying.',
    overview: 'The zip runs down the side for easy access, and the cover has a handle for carrying.',
    specs: { material: 'Non-woven or fabric', sizesNote: 'Multiple sizes, made to order', colours: 'Multiple colours', printing: 'Logo printing' },
    features: ['Easy side access', 'Carrying handle', 'Keeps out dust, dirt and moisture'],
    custom: ['Size', 'Colour', 'Custom branding options'],
    uses: ['Fashion and apparel', 'Hospitality'],
  },
  {
    slug: 'top-zip-suit-covers', category: 'suit-covers', name: 'Top Zip Suit Covers',
    short: 'An ID pocket for quick identification and a strong handle.',
    overview: 'The ID pocket shows whose garment is inside, which helps in busy showrooms and at tailoring counters. A strong handle makes it easy to carry.',
    specs: { material: 'Non-woven or fabric', sizesNote: 'Multiple sizes, made to order', colours: 'Multiple colours', printing: 'Logo printing' },
    features: ['ID pocket for quick identification', 'Strong handle', 'Keeps out dust, dirt and moisture'],
    custom: ['Size', 'Colour', 'Custom branding options'],
    uses: ['Fashion and apparel', 'Retail and shopping'],
  },
  {
    slug: 'premium-suit-covers', category: 'suit-covers', name: 'Premium Suit Covers', featured: true,
    short: 'A presentation-quality cover for tailors and fashion labels.',
    overview: 'For garments that deserve a proper handover. A more refined cover that carries your label from the showroom to the wardrobe.',
    specs: { material: 'Non-woven or fabric', sizesNote: 'Multiple sizes, made to order', colours: 'Multiple colours', printing: 'Logo printing' },
    features: ['Elegant design in strong fabric', 'Smooth zips and sturdy stitching', 'Keeps out dust, dirt and moisture'],
    custom: ['Size', 'Colour', 'Custom branding options'],
    uses: ['Fashion and apparel', 'Corporate gifting'],
  },
  {
    slug: 'foldable-suit-covers', category: 'suit-covers', name: 'Foldable Suit Covers',
    short: 'Folds in half for travel and storage.',
    overview: 'Fold the cover over and carry it like a bag. Practical for travel, weddings and outstation events.',
    specs: { material: 'Non-woven or fabric', sizesNote: 'Multiple sizes, made to order', colours: 'Multiple colours', printing: 'Logo printing' },
    features: ['Folds to save space', 'Reinforced handle for travel', 'Keeps out dust, dirt and moisture'],
    custom: ['Size', 'Colour', 'Custom branding options'],
    uses: ['Fashion and apparel', 'Hospitality'],
  },
]

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p]))
export const inCategory = (slug) => products.filter((p) => p.category === slug)
export const productPath = (p) => `/products/${p.category}/${p.slug}`

export const sizeText = (s) => `${s.join('\u00a0×\u00a0')}\u00a0in`

// Sectors shown on the homepage, each with the products we suggest first.
export const sectors = [
  { name: 'Retail and Shopping', text: 'Carry bags that keep your shop name in view after the sale.', picks: ['standard-non-woven-bags', 'gusset-jute-bags'] },
  { name: 'Corporate Gifting', text: 'Presentation that suits the gift and the company giving it.', picks: ['premium-jute-bags', 'non-woven-metallic-bags'] },
  { name: 'Events and Promotions', text: 'Useful giveaways that carry the campaign with them.', picks: ['customized-printed-cotton-tote-bags', 'sport-drawstring-bags'] },
  { name: 'Bakeries and Sweet Shops', text: 'A wide base so boxes stay level on the way home.', picks: ['non-woven-cake-sweet-bags'] },
  { name: 'Fashion and Apparel', text: 'Covers and totes that look after the garment and the label.', picks: ['premium-suit-covers', 'dual-colour-cotton-tote-bags'] },
  { name: 'Jewellery and Lifestyle Brands', text: 'Pouches and finishes for smaller, special purchases.', picks: ['cotton-drawstring-pouches', 'non-woven-sparkle-bags'] },
  { name: 'Food Delivery', text: 'Bags designed for temperature retention on the road.', picks: ['non-woven-thermal-delivery-bags'] },
  { name: 'Hospitality', text: 'Guest pouches, garment covers and welcome bags.', picks: ['cotton-cosmetic-pouches', 'side-zip-suit-covers'] },
  { name: 'Conferences and Exhibitions', text: 'Delegate bags with room for the event branding.', picks: ['conference-jute-bags', 'regular-cotton-tote-bags'] },
]

// Catalogue table shown on the products page.
export const orderGuide = [
  ['Metallic', '9×9×4, 10×12×4, 12×14×4, 15×12×4, 17×14×5', '2,000 per size and colour'],
  ['Sparkle', '9×9×4, 10×12×4, 12×14×4, 15×12×4, 17×14×5', '2,000 per size and colour'],
  ['Cake and sweet, 80 GSM', '10×9.5×7.5, 14×9×7.5', '5,000 per size'],
  ['Thermal delivery (cooler bags)', '4.5×9×4, 7.5×9×4, 9×10×6, 10×12×7.5', '2,000 per size and colour'],
  ['Cotton tote', '14×16, other sizes made to order', 'Ask us'],
  ['Dual colour cotton tote', '13×15 (±0.5)', 'Ask us'],
  ['Standard non-woven, 60 to 120 GSM', 'Made to order', 'Ask us'],
  ['Multicolor, jewellery, sheet, jute, drawstring, pouches, suit covers', 'Made to order', 'Ask us'],
]
