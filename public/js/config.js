// ─────────────────────────────────────────────────────────────
// YOUR BAKERY'S DETAILS. Change the values, save, and push.
// ─────────────────────────────────────────────────────────────
export default {
  name: "Love's Oyster",
  kind: 'Porch bakery in Celina, Texas',   // small line under the name
  tagline: 'Fresh from our kitchen to the front porch.',
  intro: 'Fruit-filled danishes, lemon cupcakes, strawberry crunch cakes and banana bread. Order ahead for pickup, or stop by the porch on the weekend.',

  // true shows a "sample content" bar across the top. Set to false at launch.
  preview: true,

  // 'off'    = customers copy their order and text it to you, and pay at pickup.
  // 'square' = customers pay online. Finish the Square steps in README.md first.
  payments: 'off',

  // Your Cash App BUSINESS $Cashtag, such as '$YourBakery'. '' turns it off.
  // Used at checkout while payments is 'off', and on the porch section always.
  cashApp: '',

  phone: '(555) 010-0142',
  email: 'hello@example.com',
  instagram: '',          // full link, or '' to hide
  facebook: '',           // full link, or '' to hide
  newsletter: '',         // link to a hosted sign-up form, or '' to hide

  // City only. Do NOT put your street address in this file: anyone can read it.
  // It goes in the PICKUP_ADDRESS setting in Cloudflare (see README.md).
  city: 'Celina, Texas',
  timezone: 'America/Chicago',

  // Sales tax percent on orders. 0 shows no tax line. Texas does not tax bakery
  // items sold without plates or utensils. Ask the Comptroller about candy.
 
  taxPercent: 0,
  // Smallest order in dollars, after deals and before tax. 0 means no minimum.
  minOrder: 10,
  allowTips: true,

  // The self-serve porch. Days: 0 = Sunday … 6 = Saturday.
  porch: {
    days: [6, 0],
    open: '09:30',
    close: '17:30',
    findUs: 'Text us for the porch address.',
    payNote: 'Take what you like, then pay by phone or drop cash in the box.',
    payLink: '',          // a payment link for the porch, or '' to hide the button
  },

  // Pickup for orders placed online.
  pickup: {
    minDays: 7,                                // ready no sooner than this many days after ordering
    maxDays: 10,                               // and no later than this many
    perDay: 5,                                 // most orders per pickup day. 0 means no limit
    days: [0, 1, 2, 3, 4, 5, 6],               // pickup weekdays. 0 = Sunday
    times: ['09:00', '11:00', '13:00', '16:00'], // the first one is the default
    closed: [],                                // dates off, such as ['2027-02-14']
  },

  // Texas requires this wording on every label, and on the website before payment.
  homeKitchen: 'THIS PRODUCT WAS PRODUCED IN A PRIVATE RESIDENCE THAT IS NOT SUBJECT TO GOVERNMENTAL LICENSING OR INSPECTION.',

  about: {
    heading: 'Meet Ashley',
    lead: "The baker behind Love's Oyster.",
    text: [
      "Hi, I'm Ashley! I'm the eldest grandchild in my family, and some of my favorite memories are of being in the kitchen with my great-grandmother in Illinois.",
      'Today I bake in my own home kitchen in Celina, Texas. Every order is made just for you, then boxed with your name on it for pickup.',
      'Thank you for supporting my small business.',
    ],
    signoff: ['With love,', 'Ashley'],
    photo: 'images/ashley.jpg',
    photoAlt: "Ashley, the baker behind Love's Oyster",
  },

  // Real customer reviews only. The section stays hidden until you add one.
  // Example: { quote: '…', name: 'First name' }
  reviews: [],

  faq: [
    ['How far ahead should I order?', 'We bake to order, and orders are ready in 7 to 10 days. You will see your date before you pay.'],
    ['Is there a minimum order?', 'Yes, online orders start at $10. That is any 3 danishes, or mix and match.'],
    ['Where do I pick up?', 'At our home in Celina, Texas. We send the full address after you place your order.'],
    ['Can I change or cancel an order?', 'Text us at least 48 hours before pickup and we will change it or refund it.'],
    ['Do you handle allergens?', 'Yes. Our kitchen uses wheat, milk, eggs, soy, peanuts, tree nuts and sesame, so we cannot promise any item is free of them.'],
    ['Do you ship?', 'No. Orders are for porch pickup only.'],
  ],
};
