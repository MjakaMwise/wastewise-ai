# Dessmi Ltd

The website of Dessmi Ltd, a waste management company in Bamburi, Mombasa: its services, the company,
and a form to ask for a quote. It is a static website, so it needs no server, database or login.

Built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui.

## Start it on your computer

You need Node.js 20 or newer.

```sh
npm ci
npm run dev        # http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `npm run build` | makes the finished website in `dist/` |
| `npm run preview` | shows that finished website |
| `npm test` | runs the tests |
| `npm run lint` and `npm run typecheck` | check the code |

## The contact form

Without any setting, the form writes the visitor's answers into a WhatsApp message to the company.
The visitor presses send in WhatsApp. If the company's number is not on WhatsApp, empty `whatsapp` in
`src/config/site.ts` and the form uses email.

To receive the messages without WhatsApp, make a form at a service that accepts JSON, such as
[Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com), and put its address in
`VITE_FORM_ENDPOINT`.

## Settings

All optional, explained in `.env.example`. On your computer they go in `.env.local`, on the hosting
service under "Environment variables". Build again after a change.

| Name | Meaning |
| --- | --- |
| `VITE_SITE_URL` | web address of the site, for search engines and the picture in shared links |
| `VITE_FORM_ENDPOINT` | address of a form service |

## Where to change what

| File | Content |
| --- | --- |
| `src/config/site.ts` | phone, WhatsApp, email, address, map, hours |
| `src/content/services.ts` | names of the services in links and in the form |
| `src/content/claims.ts` | statements that are hidden until the company confirms them |
| `src/pages/` and `src/components/home/` | the texts of the pages, including privacy and terms |

## Put it online

Netlify and Vercel recognise the project: build command `npm run build`, folder `dist`. The files
`public/_redirects` and `vercel.json` make every page address work. On another host, let unknown
addresses answer with `index.html`.

Before the first visitors come:

1. Let the company confirm the statements in `src/content/claims.ts` and switch on what is true.
2. Let the company read the privacy and terms pages.
3. Check the details in `src/config/site.ts`, above all the WhatsApp number and the place on the map.
4. Set `VITE_SITE_URL`, build again, and send yourself a message with the form.

## License

This project is proprietary to Dessmi Ltd. Copying, changing or distributing it without permission is
not allowed.
