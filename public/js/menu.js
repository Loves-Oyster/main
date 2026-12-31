// ─────────────────────────────────────────────────────────────
// YOUR MENU. The website and the payment step both read this file,
// so a price changed here is the price customers are charged.
//
// Each item:
//   id        short name for its link. Lowercase and hyphens. Never reuse one.
//   photo     'images/cookies.jpg', or '' to show the drawing named in `art`
//   art       danish-strawberry, danish-sweet-potato, danish-peach, danish-blueberry,
//             danish-banana, danish-cherry, danish-apple, cupcake, crunch-cake, bread,
//             cookie, sandwich, roll, muffin, brownie, pretzel, box
//   contains  allergens from YOUR recipe: wheat, milk, egg, soy, peanuts, tree nuts,
//             sesame. Left as '', the page tells customers to ask before ordering
//   deal      optional: the id of a deal below, such as 3 for $10
//   sizes     at least one, each with a price in dollars
//   choices   optional: pick-one lists. `add` is the extra cost
//   ask       optional: a question the customer answers in words
//   soldOut   true to stop orders without removing the item
// ─────────────────────────────────────────────────────────────
export const categories = ['Danishes', 'Cakes and cupcakes', 'Banana bread'];

// Mix-and-match deals. Any items with the same `deal` count together,
// so three different danish flavors still get the price.
export const deals = [
  { id: 'danish', name: '3 danishes for $10', note: 'Mix any 3 danishes for $10', qty: 3, price: 10 },
];

export const menu = [
  {
    id: 'strawberry-danish', name: 'Strawberry danish', category: 'Danishes', deal: 'danish', featured: true,
    photo: '', art: 'danish-strawberry', tint: 'sky',
    text: 'Flaky pastry filled with strawberries and finished with vanilla icing.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'sweet-potato-danish', name: 'Sweet potato danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-sweet-potato', tint: 'butter',
    text: 'Flaky pastry with smooth, spiced sweet potato filling.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'peach-danish', name: 'Peach danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-peach', tint: 'rose',
    text: 'Flaky pastry filled with sliced peaches and finished with vanilla icing.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'blueberry-danish', name: 'Blueberry danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-blueberry', tint: 'butter',
    text: 'Flaky pastry filled with blueberries and finished with vanilla icing.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'banana-cream-danish', name: 'Banana cream danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-banana', tint: 'sky',
    text: 'Flaky pastry with banana cream filling and sliced banana.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'cherry-danish', name: 'Cherry danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-cherry', tint: 'butter',
    text: 'Flaky pastry filled with cherries and finished with vanilla icing.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'apple-danish', name: 'Apple danish', category: 'Danishes', deal: 'danish',
    photo: '', art: 'danish-apple', tint: 'rose',
    text: 'Flaky pastry filled with sliced apples and a little cinnamon.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3.5 }],
  },
  {
    id: 'lemon-cupcake', name: 'Lemon cupcake', category: 'Cakes and cupcakes', featured: true,
    photo: '', art: 'cupcake', tint: 'rose',
    text: 'A soft lemon cupcake with a swirl of lemon frosting.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 3 }],
  },
  {
    id: 'mini-strawberry-crunch-cake', name: 'Mini strawberry crunch cake', category: 'Cakes and cupcakes', featured: true,
    photo: '', art: 'crunch-cake', tint: 'sky',
    text: 'A personal-size cake covered in strawberry crunch crumbs.',
    contains: '',
    sizes: [{ id: 'one', name: 'Each', price: 8 }],
  },
  {
    id: 'banana-bread', name: 'Banana bread', category: 'Banana bread', featured: true,
    photo: '', art: 'bread', tint: 'butter',
    text: 'Moist banana bread, by the slice or the whole loaf.',
    contains: '',
    sizes: [{ id: 'slice', name: 'One slice', price: 5 }, { id: 'loaf', name: 'Whole loaf', price: 12 }],
  },
];

// What is out on the porch this weekend. Update it as often as you like.
export const porchMenu = [
  { name: 'Danishes, 3 for $10', price: 3.5 },
  { name: 'Lemon cupcake', price: 3 },
  { name: 'Mini strawberry crunch cake', price: 8 },
  { name: 'Banana bread, slice', price: 5 },
  { name: 'Banana bread, loaf', price: 12 },
];
