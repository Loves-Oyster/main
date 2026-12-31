// ─────────────────────────────────────────────────────────────
// YOUR MENU. The website and the payment step both read this file,
// so a price changed here is the price customers are charged.
//
// Each item:
//   id        short name for its link. Lowercase and hyphens. Never reuse one.
//   photo     'images/cookies.jpg', or '' to show the drawing named in `art`
//   art       cookie, sandwich, roll, loaf, muffin, brownie, pretzel, box
//   sizes     at least one, each with a price in dollars
//   choices   optional: pick-one lists. `add` is the extra cost
//   ask       optional: a question the customer answers in words
//   soldOut   true to stop orders without removing the item
// ─────────────────────────────────────────────────────────────
export const categories = ['Cookies and brownies', 'Rolls and loaves', 'Dipped treats', 'Party boxes'];

export const menu = [
  {
    id: 'chocolate-chip-cookies', name: 'Chocolate chip cookies', category: 'Cookies and brownies', featured: true,
    photo: '', art: 'cookie', tint: 'butter',
    text: 'Crisp edges, soft middles and dark chocolate in every bite.',
    contains: 'Wheat, milk, egg, soy',
    sizes: [{ id: 'half', name: 'Half dozen', price: 14 }, { id: 'dozen', name: 'Dozen', price: 26 }],
    choices: [{ id: 'finish', name: 'Finish', options: [{ id: 'plain', name: 'Plain' }, { id: 'salt', name: 'Flaky sea salt' }] }],
  },
  {
    id: 'cinnamon-rolls', name: 'Cinnamon rolls', category: 'Rolls and loaves', featured: true,
    photo: '', art: 'roll', tint: 'sky',
    text: 'Soft, tall rolls with brown sugar filling and vanilla glaze.',
    contains: 'Wheat, milk, egg',
    sizes: [{ id: 'four', name: 'Pan of 4', price: 18 }, { id: 'twelve', name: 'Pan of 12', price: 46 }],
    choices: [{ id: 'glaze', name: 'Glaze', options: [{ id: 'on', name: 'Glazed' }, { id: 'side', name: 'Glaze on the side' }] }],
  },
  {
    id: 'oatmeal-sandwich-cookies', name: 'Oatmeal sandwich cookies', category: 'Cookies and brownies', featured: true,
    photo: '', art: 'sandwich', tint: 'rose',
    text: 'Two chewy oatmeal cookies with vanilla filling between them.',
    contains: 'Wheat, milk, egg',
    sizes: [{ id: 'half', name: 'Half dozen', price: 24 }, { id: 'dozen', name: 'Dozen', price: 44 }],
  },
  {
    id: 'dipped-pretzel-rods', name: 'Dipped pretzel rods', category: 'Dipped treats', featured: true,
    photo: '', art: 'pretzel', tint: 'sky',
    text: 'Pretzel rods dipped in chocolate and decorated in your colors.',
    contains: 'Wheat, milk, soy',
    sizes: [{ id: 'dozen', name: 'Dozen', price: 22 }, { id: 'two', name: 'Two dozen', price: 40 }],
    choices: [{ id: 'style', name: 'Decoration', options: [
      { id: 'drizzle', name: 'Classic drizzle' },
      { id: 'sprinkles', name: 'Drizzle and sprinkles', add: 6 },
      { id: 'theme', name: 'Matched to your theme', add: 15 },
    ] }],
    ask: { id: 'colors', label: 'What colors would you like?', required: true },
  },
  {
    id: 'banana-bread', name: 'Banana bread', category: 'Rolls and loaves',
    photo: '', art: 'loaf', tint: 'butter',
    text: 'A full loaf made with very ripe bananas and brown butter.',
    contains: 'Wheat, milk, egg; tree nuts if chosen',
    sizes: [{ id: 'loaf', name: 'One loaf', price: 14 }],
    choices: [{ id: 'nuts', name: 'Nuts', options: [{ id: 'no', name: 'No nuts' }, { id: 'walnut', name: 'Walnuts', add: 2 }] }],
  },
  {
    id: 'blueberry-muffins', name: 'Blueberry muffins', category: 'Rolls and loaves',
    photo: '', art: 'muffin', tint: 'rose',
    text: 'Bakery-style muffins with a crunchy sugar top.',
    contains: 'Wheat, milk, egg',
    sizes: [{ id: 'half', name: 'Half dozen', price: 18 }, { id: 'dozen', name: 'Dozen', price: 34 }],
  },
  {
    id: 'fudge-brownies', name: 'Fudge brownies', category: 'Cookies and brownies',
    photo: '', art: 'brownie', tint: 'sky',
    text: 'Dense, dark brownies with a crackly top.',
    contains: 'Wheat, milk, egg, soy',
    sizes: [{ id: 'nine', name: 'Box of 9', price: 24 }],
  },
  {
    id: 'party-box', name: 'Party box', category: 'Party boxes',
    photo: '', art: 'box', tint: 'butter',
    text: 'Two dozen cookies, a dozen dipped pretzel rods and nine brownies, boxed to share.',
    contains: 'Wheat, milk, egg, soy',
    sizes: [{ id: 'box', name: 'Serves about 20', price: 88 }],
    ask: { id: 'occasion', label: 'What is the occasion, and what colors?', required: true },
  },
];

// What is out on the porch this weekend. Update it as often as you like.
export const porchMenu = [
  { name: 'Chocolate chip cookie', price: 3 },
  { name: 'Oatmeal sandwich cookie', price: 5 },
  { name: 'Cinnamon roll', price: 5 },
  { name: 'Blueberry muffin', price: 4 },
  { name: 'Banana bread, mini loaf', price: 7 },
  { name: 'Fudge brownie', price: 3.5, soldOut: true },
];
