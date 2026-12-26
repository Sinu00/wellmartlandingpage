# WellMart Winners Club — Landing Page

Animated landing page for the WellMart Winners Club 4-month prize draw, Kasaragod, Kerala.
Built with React 19, Vite, and GSAP (ScrollTrigger + `@gsap/react`).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the built dist/ locally
```

The live site, https://www.wellmartwinnersclub.com, is deployed by Vercel from the `main` branch: every commit there is built and published.

## Editing content

Text, prices, prizes, products and photos are edited in the content manager at **`/admin`** (https://www.wellmartwinnersclub.com/admin/). It is [Sveltia CMS](https://sveltiacms.app/en/docs), which is free and open source and needs no server or database: Save commits the change to this repository, and Vercel publishes it about a minute later.

| In the content manager | What it changes | File |
| --- | --- | --- |
| Shop › Company and contact | Name, address, phone, email, WhatsApp number and messages | `src/content/site.json` |
| Shop › Products | The product list: name, category, photo, and whether it shows on the home page | `src/content/products.json` |
| Shop pages › Home, About, Furniture, Electronics, Monthly payments, Offers | Headings, text and photos of each shop page | `src/content/pages/*.json` |
| Winners Club › Plan and prizes | The monthly payment, the months and the prizes in each draw | `src/content/club/plan.json` |
| Winners Club › Page text | Every heading and paragraph on the Winners Club page | `src/content/club/page.json` |
| Winners Club › Terms and conditions | The terms | `src/content/club/terms.json` |

For the person editing:

- **Figures fill themselves in.** Type `{fee}`, `{total}`, `{months}` or `{winners}` in any text and the site puts in the monthly payment, the plan total, the number of months and the number of winners. `{breakdown}` lists the winners per month. All of them are worked out from *Plan and prizes*, so changing a prize or the payment there updates every figure on the site.
- **Headline colours.** In the Winners Club headline, `*word*` makes a word pink and `**word**` makes it gold.
- **Photos.** Upload them as they come from a phone or camera. They are resized to at most 1600 px, converted to WebP in the browser and saved in `public/uploads`.
- A form with an empty required box or a badly formed phone number is not saved; the content manager points to the boxes to fix.
- It has a phone layout, so edits can be made from a phone as well as a computer. It starts in a light theme; each editor can switch under Settings › Appearance.

### Signing in

The content manager saves by committing to this repository, so it signs in to GitHub.

**As set up now: an access token.** Nothing else to install.

1. On GitHub, open Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
2. Under Repository access choose *Only select repositories* and pick `Sinu00/wellmartlandingpage`. Under Permissions set *Contents* to *Read and write*. Choose an expiration; no expiration is allowed.
3. Generate the token and copy it.
4. Open `/admin`, choose **Sign In Using Access Token**, paste the token and choose Sign In. The browser remembers it.

The token is all an editor needs: someone without a GitHub account pastes it once in each browser they edit from and never signs in to GitHub. Treat it like a password. It can change any file in this repository, so send it privately and use it only on trusted devices. To cut off access, delete the token on the same GitHub page; an expired or deleted token is replaced by making a new one and pasting that. Changes saved with it are recorded on GitHub under the account that made the token.

**Better for shop staff: a username and password.** [Sveltia CMS Additions](https://sveltiacms.app/en/docs/additions) is a free, open-source sign-in service that you run yourself on Cloudflare's Workers Free plan. Each editor gets a username and password and needs no GitHub account. In short ([full steps](https://sveltiacms.app/en/docs/additions/setup)):

1. Use the *Deploy to Cloudflare* button on the setup page and give it an `ADMIN_SECRET` of at least 32 characters. Keep the secret in a password manager.
2. In the Cloudflare dashboard, turn on the Worker's `workers.dev` address.
3. In `public/admin/config.yml`, replace `auth_methods: [token]` with:

   ```yaml
   auth_type: additions
   base_url: https://<your-worker>.workers.dev
   ```

4. Open `/admin`, choose *Use Admin Secret* and follow the wizard. It creates the first admin and a GitHub App; install the app on this repository only.
5. In Administration, add each editor ([details](https://sveltiacms.app/en/docs/additions/users)). They get a temporary password and choose their own the first time they sign in.

### Editing on your own computer

Run `npm run dev`, open http://localhost:5173/admin/ in Chrome or Edge, choose **Work with Local Repository** and pick this folder. Changes are written straight to `src/content` and `public/uploads`, with no sign-in and no commit, so you can check them on the dev server before committing them yourself.

## Where things live

- `src/content/` — every piece of client content, as the JSON files listed above. Winner totals, the plan total and the number of months are computed from `club/plan.json`, so editing a prize updates every count on the site.
- `public/uploads/` — product and page photos, served at `/uploads/…`.
- `public/admin/` — the content manager: `index.html` loads Sveltia CMS and `config.yml` describes its forms. A new piece of content needs a field there as well as a value in the JSON file.
- `src/data.js` — reads the content files, fills in the `{placeholders}` and exports what the components use.
- `src/lib/plan.js` — the plan arithmetic and the placeholder filling, shared by the app and the build.
- `vite.config.js` — besides building the app, fills the `%NAME%` placeholders in `index.html` (title, description, structured data, the no-JavaScript text) from the content files, so search engines get the same details as visitors.
- `src/components/` — one component per page section (`Hero`, `PrizeCalendar`, `GrandTotal`, `LiveDraw`, `FullPaymentOffer`, `Terms`, `Contact`, …).
- `src/hooks/usePointerFx.js` — reusable 3D tilt and magnetic-hover hooks.
- `src/lib/gsap.js` — registers GSAP plugins once and exports reduced-motion helpers.
- `src/styles.css` — all styles and design tokens.
- `src/assets/` — transparent logo and bag-mark PNGs cut from the client files.
- `wellmartS-*.jpeg` — original logo files supplied by the client.

All animation is skipped when the visitor has "reduce motion" enabled.
