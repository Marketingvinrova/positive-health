# Positive Health website

A working prototype for a multispeciality hospital, built with React, Tailwind CSS, Framer Motion and Lucide icons.

## Open it

Double-click `dist/index.html`. You need to be online, because the photos load from Unsplash.

To edit the site with live preview, open PowerShell and run:

```powershell
Set-Location "C:\Projects\Positive Health"
npm.cmd install
npm.cmd run dev
```

To update the finished site in `dist` after making changes:

```powershell
npm.cmd run build
```

## Where to change things

| What | File |
| --- | --- |
| Hospital name, phone, email, address, hours, WhatsApp, map, social links, statistics, menu | `src/data/site.ts` |
| Doctors and patient stories (all invented) | `src/data/sample.ts` |
| Departments | `src/data/departments.ts` |
| Highlights, services, facilities and blog articles | `src/data/content.ts` |
| Colour themes offered to visitors, and the default look | `src/lib/look.ts` |
| Page colours for light and dark, fonts, maximum content width (`shell`, 1440px), glass and gradient styles | `src/index.css` |
| The customization panel | `src/components/Customizer.tsx` |
| Each home page section | `src/sections/` |
| Department, doctor, article, story and legal pages | `src/pages/` |

The two variations have different hero sections, each with its own words and photo. Both are in `src/sections/Hero.tsx`: `ClassicHero` for Variation One and `EliteHero` for Variation Two.

Photos are referenced by their Unsplash ID. Open a photo on unsplash.com, choose "Copy image address", and use the part after `photo-`.

## Customize Your Experience

The palette button in the menu bar lets visitors choose a colour theme (or their own colour), light or dark mode, and one of two designs. Choices apply at once and are remembered on their device. Until someone chooses, light or dark follows their device.

- **Add or change a colour theme:** edit the `themes` list at the top of `src/lib/look.ts`. One colour is enough. `src/lib/color.ts` works out every other shade and keeps text readable.
- **Change what new visitors see:** edit `initial` in `src/lib/look.ts`, for example `design: 'elite'` to open with Variation Two. If you change the default colour or design there, change `"classic"` in the small script in `index.html` to match.
- **Edit one variation only:** each file in `src/sections/` holds both layouts. Apart from the hero, they share their text, photos and form. Small differences use the `elite:` prefix in class names, and dark mode uses `dark:`.

## Before you publish

1. Replace the contact details in `src/data/site.ts` with real ones.
2. Replace the doctors and patient stories in `src/data/sample.ts`. Publish patient stories only with written consent.
3. Set `verified: true` in `src/data/site.ts`. This removes the "sample" labels.
4. Confirm the statistics (250+ beds, 50+ doctors, 25K+ patients) are accurate.
5. Ask a clinician to review the department pages and blog articles.
6. Ask a lawyer to review the Privacy Policy and Terms, which are drafts.
7. Connect the forms (below).

## Connect the forms

Until a service is connected, the four forms check what visitors type but send nothing, and the confirmation says so.

Create a file called `.env` next to `package.json` with the address of your form service, then build again:

```
VITE_FORM_ENDPOINT=https://your-form-service.example/submit
```

Each form then sends its values as JSON, with a `form` field of `appointment`, `demo`, `trial` or `contact`. To preview the error message without a service, submit with the email `fail@example.com`.

## WhatsApp and map

- `whatsapp` in `src/data/site.ts`: digits only, with country code. While it is empty, WhatsApp opens and asks the visitor to choose a chat.
- `mapEmbedUrl` in `src/data/site.ts`: in Google Maps choose Share, then Embed a map, and copy the address inside `src="..."`.

## Search-friendly addresses

By default page addresses contain a `#` so the site works on any host and from a folder. Search engines treat those as one page. For separate addresses such as `/departments/cardiology`, add this to `.env` and build again:

```
VITE_CLEAN_URLS=true
```

Your host must then send unknown addresses to `index.html` (often called a "single-page app" or "rewrite" rule), and the site must sit at the root of its domain. A build made this way no longer opens by double-click.

## Credits

Photos from Unsplash, and the Variation Two hero photo by Antoni Shkraba from Pexels (photo 6749777). Typefaces: Wix Madefor (Variation One and body text) and Plus Jakarta Sans (Variation Two headings), both under the SIL Open Font License. The licence for Plus Jakarta Sans is in `src/fonts/`.
