# Love's Oyster website

A plain website with no build step. Two files hold everything you will normally change:

| File | What is in it |
|---|---|
| `public/js/config.js` | Name, city, hours, ready window, pickup days, story, questions, reviews, payment switch |
| `public/js/menu.js` | Menu, prices, options, and what is on the porch this weekend |

Photos go in `public/images/`. Square photos at about 1200 × 1200 pixels work best. Name the photo in the item's `photo` line and it replaces the drawing.

The minimum order is `minOrder` in `config.js`. Mix-and-match deals, such as 3 danishes for $10, are in `deals` in `menu.js`.

## See it on your computer

Install Node.js, then run `npm run dev` in this folder. Opening `index.html` by double-clicking will not work.
Run `npm test` after editing the menu. It catches duplicate ids and missing prices.

## Put it online

Keep the code in GitHub and let Cloudflare Pages serve it. GitHub's rules do not allow online stores on GitHub Pages, and GitHub Pages cannot run the payment step.

1. Push this folder to a GitHub repository. It can be private.
2. In Cloudflare, create a Pages project connected to that repository.
3. Set the build command to `npm test`, so a broken menu never replaces the working site. Set the build output directory to `public`.
4. Add your domain under the project's custom domains.

Every push to GitHub then updates the site.

## Take Cash App until Square is ready

1. Open a Cash App **Business** account. Cash App's terms keep personal accounts for non-business payments.
2. Fill in the `contains` line for every item in `menu.js`. Texas requires allergens on the site before you take payment.
3. Put your $Cashtag in `cashApp` in `config.js`, and your real phone number in `phone`.
4. Place a test order. Scan both codes with a real phone, and check that Cash App opens **your** account with the right amount.

Payments are matched by hand: compare the amount in Cash App with the order text, then text the customer the address. Never confirm from a customer's screenshot. When you switch `payments` to `'square'`, checkout moves to Square, which can also take Cash App Pay.

## Turn on Square payments

Until you do this, customers copy their order, text it to you and pay at pickup.

1. Create a Square account, then an application at developer.squareup.com.
2. Copy `.dev.vars.example` to `.dev.vars` and fill in your **sandbox** token and location id. Never commit this file.
3. Set `payments: 'square'` in `config.js`, run `npm run dev`, and place an order with one of Square's sandbox test cards.
4. Check the order in the sandbox dashboard: items, pickup date and time, customer, tax and tip.
5. In Cloudflare, under the Pages project's variables and secrets, add `SQUARE_ACCESS_TOKEN` (as a secret), `SQUARE_LOCATION_ID`, `SQUARE_ENV` set to `production`, and `PICKUP_ADDRESS` (as a secret), using your production values.
6. Push, place one small real order, and refund it.

### Keeping your street address private

The site shows only the city. After Square confirms payment, the thank-you page looks up the order and shows `PICKUP_ADDRESS`. Two things to check in Square, because its own pages can show an address too:

- In your Square location settings, set the location type to **Mobile location**, and turn off "Show location" for receipts.
- In your test order, read Square's checkout page, receipt and emails from start to finish and confirm the street address is not there.

The address is shown on the thank-you page, not emailed. Customers who close the page can reopen `/thanks.html` on the same device, or text you.

The payment step is `functions/api/checkout.js`. It looks up every price in `menu.js` itself, so customers cannot change what they are charged. Card details are entered on Square's page.

## Before launch

- [ ] Replace the phone, email, hours, policies and story in `config.js`
- [ ] Fill in every item's `contains` line in `menu.js` from your recipes. `npm test` fails if any are blank once Square or Cash App is on
- [ ] Update the page title and description in `public/index.html`
- [ ] Complete an accredited Texas food handler course
- [ ] Register with DSHS if you sell anything that needs refrigeration, or want an ID number on labels in place of your home address
- [ ] Label every item: bakery name, address or ID number, product name, allergens, and the home-kitchen statement in `config.js`
- [ ] Read each product page once more. Texas requires label information on the website before payment
- [ ] Confirm sales tax with the Texas Comptroller. `taxPercent` is 0
- [ ] In the Square sandbox, fill a day to its limit and check that the site stops offering it
- [ ] Set `preview: false`

## What it does not do yet

- The daily limit (`pickup.perDay`) counts paid orders in Square, so it starts working when Square payments are on. Until then, block a full day by adding it to `pickup.closed`.
- Two people paying for the last spot at the same moment can put you one over the limit.
- It does not count porch stock. Mark items `soldOut` in `menu.js`.
- Orders appear in Square, not on this site. Turn on order notifications in Square.
