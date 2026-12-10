# No New Threads: how to run the shop

You only ever need to edit two files: `products.json` and `settings.json`.
You can edit them right on GitHub: open the file, click the pencil icon, change it, and click **Commit changes**. The site updates in about a minute.

## Adding a piece (`products.json`)

Copy one product block (from `{` to `},`) and change the values:

```json
{
  "id": "red-windbreaker-97",
  "name": "Red racing windbreaker",
  "rack": "outer",
  "era": "'97",
  "size": "M",
  "price": 52,
  "sold": false,
  "photos": ["photos/red-windbreaker-front.jpg", "photos/red-windbreaker-back.jpg"],
  "measurements": { "Pit to pit": "23 in", "Length": "27 in", "Sleeve": "24 in" },
  "condition": "Great. Small mark on the right sleeve, see photo 2.",
  "details": "Nylon shell, mesh lining.",
  "buyLink": "https://buy.stripe.com/your-link"
},
```

- **id**: short, unique, lowercase, with dashes instead of spaces. It becomes the item's share link: `nonewthreads.shop/#item-red-windbreaker-97`.
- **rack**: one of `tops`, `bottoms`, `outer`, `acc`.
- **photos**: upload pictures into the `photos` folder (GitHub: **Add file → Upload files**). Square JPGs about 1200 px wide and under 300 KB look best. The first photo shows on the rack. Leave it as `[]` to show a drawing instead. A drawing needs a `"drawing"` line like the sample products have.
- **measurements**: add as many as you like, in the form `"Label": "value"`.
- **buyLink**: the item's Stripe payment link. Leave it as `""` until you have one.
- **ebayLink** (optional): the item's eBay listing, such as `"https://www.ebay.com/itm/860214075708"`. When a piece has no `buyLink`, its **Buy on eBay** button goes here. Without an `ebayLink`, the button goes to your eBay store.
- **price**: a number such as `60` or `69.99`. Use `null` to show "See eBay" instead of a price.
- **When it sells**: change `"sold": false` to `"sold": true`. It moves to the Sold Out Bin.

Every line except the last one in a block ends with a comma, and every block except the last one in the list ends with `},`. If you get this wrong, the site shows a "page cannot be displayed" message that names the file with the typo.

`lookbook` at the bottom of the file lists outfits by product id.

## Shop details (`settings.json`)

- `sampleMode`: set this to `false` once the sample products are gone. That removes the "samples" note in the footer.
- `ebay`: your eBay username. It powers the Buy on eBay buttons and shows in the footer.
- `email`, `instagram`, `tiktok`: these show in the footer, the FAQ, the bag and the Messenger. Leave a value as `""` to hide it.
- `newsletterFormAction`: the form address from your email service, such as Buttondown or Mailchimp.
- `discountCode`: the prize for winning Thrift Sweeper (now `SWEEP5`). Create the same code where people pay first (an eBay coded coupon in Seller Hub → Marketing → Coupons, or a Stripe promotion code). Leave it empty (`""`) to turn the prize and the daily limit off.
- `discountText`: how the prize is described, e.g. `5% off`.
- `sweeperTitle`: the game's name on its window, desktop icon, Start menu and Buddy List while a prize is on (`Get 5% Off!`). It goes back to "Thrift Sweeper" when `discountCode` is empty.
- `sweeperTriesPerDay`: how many games each visitor gets per day while a prize is on (2). It's counted in the visitor's browser, so it keeps things fair-ish, not secure.
- `hours`: set this to `[]` if you're online only.
- `marquee`, `nextDrop`, `shipping`, `returns`, `location`: the text the shop shows for each.

## If a change doesn't show up

Browsers keep old copies of `app.js` and `style.css` for a while. After changing either file, bump the `?v=` number on its line in `index.html` (any new number works). Edits to `products.json` and `settings.json` show up without this.
