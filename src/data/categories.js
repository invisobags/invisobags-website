// The six product categories, in menu order. `cover` is the slug of the product shown on the card.
export const categories = [
  {
    slug: 'non-woven-bags', name: 'Non-Woven Bags', cover: 'standard-non-woven-bags',
    short: 'Printed and multicolor carry bags, jewellery bags, metallic and sparkle finishes, cake bags and thermal (cooler) bags.',
    intro: 'Our widest range. Non-woven bags suit everyday retail as well as specialised jobs: carrying a cake level, keeping a delivery warm, or giving a festive gift a metallic finish.',
    benefits: [
      ['Eight distinct styles', 'From standard carry bags to thermal delivery bags, chosen by what they need to carry.'],
      ['Made for printing', 'Standard bags take screen, offset and flexo printing.'],
      ['Reusable', 'Bags your customers can keep using, with your brand on them.'],
    ],
    custom: 'Choose the size, colour and print. Minimum order quantities are listed on each product where they apply.',
    seoTitle: 'Non-Woven Bag Supplier in Mumbai | Chirag Enterprise',
    seoDescription: 'Custom printed non-woven bags in 60–120 GSM: standard, multicolor, jewellery, metallic, sparkle, cake and sweet bags, sheet and thermal delivery bags. Enquire now.',
  },
  {
    slug: 'cotton-tote-bags', name: 'Cotton Tote Bags', cover: 'dual-colour-cotton-tote-bags',
    short: 'Reusable cotton totes in dual colours, regular styles and customised prints.',
    intro: 'A cotton tote keeps working long after the purchase. Pick a two-colour design, a regular tote, or start from your own artwork.',
    benefits: [
      ['Reusable cotton', 'A practical bag for shopping, gifting, retail and promotions.'],
      ['Room for your artwork', 'A flat panel that suits logos, illustrations and messages.'],
      ['Colour combinations', 'Dual colour totes come in seven contrast shades.'],
    ],
    custom: 'Share your logo or artwork and the style you prefer. We will discuss the print and colours that suit it.',
    seoTitle: 'Customized Cotton Tote Bags in Mumbai | Chirag Enterprise',
    seoDescription: 'Reusable cotton tote bags with custom printing: dual colour, regular and fully customised designs for retail, corporate gifting, events and promotions.',
  },
  {
    slug: 'jute-bags', name: 'Jute Bags', cover: 'designer-jute-bags',
    short: 'Natural jute for promotions, conferences, gifting and premium retail.',
    intro: 'The texture of natural jute says a good deal before anyone reads the logo. The range runs from promotional carry bags to designer and bordered styles.',
    benefits: [
      ['Natural jute material', 'A recognisable texture that suits eco-conscious brands.'],
      ['Different handle styles', 'Handle options vary with the style of bag.'],
      ['Custom printing', 'Add a logo, event name or design for branding and promotions.'],
    ],
    custom: 'Tell us the occasion, the size you have in mind and the handle you prefer. Options vary by style.',
    seoTitle: 'Custom Printed Jute Bags in Mumbai | Chirag Enterprise',
    seoDescription: 'Customised jute printed bags with your logo: promotional, premium, gusset, conference, designer and border styles for branding, gifting and events.',
  },
  {
    slug: 'drawstring-bags', name: 'Drawstring Bags', cover: 'cotton-drawstring-pouches',
    short: 'Lightweight bags and pouches for sports, travel, promotions and gifting.',
    intro: 'Light to carry and quick to close. Choose from shoulder-worn sport bags, small cotton pouches, totes and round-base styles.',
    benefits: [
      ['Lightweight construction', 'Easy to carry, pack and hand out.'],
      ['Convenient closure', 'One pull on the cord closes the bag.'],
      ['Many uses', 'Suited to sports, travel, promotions and gifting.'],
    ],
    custom: 'Add your team, event or brand artwork. Ask us about sizes and colours for the style you choose.',
    seoTitle: 'Custom Drawstring Bags in Mumbai | Chirag Enterprise',
    seoDescription: 'Drawstring bags with custom branding: sport bags, cotton pouches, drawstring totes, round bags and zipper styles for travel, promotions and gifting.',
  },
  {
    slug: 'cotton-jute-pouches', name: 'Cotton & Jute Pouches', cover: 'personalized-name-pouches',
    short: 'Personalised, makeup, jute and cosmetic pouches for gifting and brands.',
    intro: 'Small pouches make thoughtful gifts and practical product packaging. Personalise them with a name, a pattern or your logo.',
    benefits: [
      ['Customised designs', 'Names, logos and patterns to suit the occasion.'],
      ['Zipper closures', 'Available where the style calls for one.'],
      ['Reusable', 'Useful well beyond the gift or purchase they came with.'],
    ],
    custom: 'Send us the names, artwork or theme you have in mind and the number of pouches you need.',
    seoTitle: 'Custom Cotton & Jute Pouches in Mumbai | Chirag Enterprise',
    seoDescription: 'Customized pouches in cotton and jute: personalised name pouches, makeup pouches, jute pouches and cosmetic pouches for gifting and promotions.',
  },
  {
    slug: 'suit-covers', name: 'Suit Covers', cover: 'premium-suit-covers',
    short: 'Side zip, top zip, premium and foldable covers for garments.',
    intro: 'Covers that protect garments from dust and moisture in the wardrobe, in the showroom and on the way home, with your logo printed on the front.',
    benefits: [
      ['Garment protection', 'Helps keep dust and moisture away from clothing.'],
      ['Convenient storage', 'Hangs with the garment, with foldable styles for travel.'],
      ['Branding space', 'A large surface for a tailor, boutique or fashion label.'],
    ],
    custom: 'Different sizes and colours are offered, with custom branding options. Tell us the garments you need to cover.',
    seoTitle: 'Custom Suit Covers in Mumbai | Chirag Enterprise',
    seoDescription: 'Suit covers with custom branding: side zip, top zip, premium and foldable garment covers in different sizes and colours for tailors and fashion brands.',
  },
]
export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))
