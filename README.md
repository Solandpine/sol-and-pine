# Sol & Pine – Companion Website

Marketing site for the Sol & Pine vacation rental at Suncadia Resort / Cle Elum, Washington.

This site does **not** handle bookings or payments. It drives traffic to the official Airbnb and Suncadia listing pages.

## Live links used on the site
- Airbnb: https://www.airbnb.com/rooms/1673445940672698135
- Suncadia: https://suncadia.com/stay/accommodations/vacation-rentals/vacation-rental-search/?unitID=133804

## Deploy to Cloudflare Pages (recommended)

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the `Solandpine/sol-and-pine` repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/` (root)
4. Click **Save and Deploy**.
5. Once deployed you’ll get a `*.pages.dev` preview URL. You can later attach a custom domain.

### Alternative: Cloudflare Workers (static assets)
You can also serve the same files from a Worker using the [Assets](https://developers.cloudflare.com/workers/static-assets/) feature, but Pages is simpler for a pure static marketing site.

## Local preview
Just open `index.html` in a browser, or run a simple static server:

```bash
npx serve .
```

## Notes
- No street address, rates, Wi-Fi passwords, or door codes are published on this site.
- Photos are currently placeholders — replace the `.photo-placeholder` divs with real images when ready.
- Contact email shown: stayatsolandpine@gmail.com
