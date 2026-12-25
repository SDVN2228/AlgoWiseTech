# AlgoWise Technologies - Website (4 pages)

Static website, no build step.

## Files
- `index.html` - Home (intro, why AlgoWise, services overview, AlgoWise Labs teaser, offer, call to action)
- `products.html` - Products (AnvaKard catalogue, how it works, plans)
- `services.html` - Services (all services, Basic/Standard/Premium pricing, bundles, industries, process, FAQ)
- `about.html` - About us (story, mission, leadership, company information, contact details and form)
- `styles.css` - all styles (colours are variables at the top of the file)
- `app.js` - shared scripts: pricing tabs and data, contact form validation and country codes, 3D background, menu
- `logo.png`, `favicon.svg` - logo and browser tab icon

## Edit
- Prices, tiers, add-ons: `app.js`, search `var T={` ; industry packs `var IN=` ; services cards `var SV=`
- Phone, email, website: `app.js`, search `var CFG=`
- Country list: `app.js`, search `var CD=`
- Page text: edit the matching `.html` file.
- Offer banner (40%/20%, 15 clients): appears in `index.html` and `services.html`; search `Founding client offer`.

## Deploy on Vercel
Upload the whole folder (all files together). Framework preset: Other. No build command.
Pages link to each other with relative links, so keep the files in the same folder.
