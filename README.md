# Grand Mark & Co

Corporate visibility and enquiry website for Grand Mark & Co Trading Limited.

## Stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Plain CSS for the visual system and responsive layouts
- Static pages, ready for Vercel

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
```

## Enquiry flow

The enquiry form validates the required fields and opens a pre-filled email to `grandmarkco1@gmail.com`. This keeps version one lean while the final enquiry recipient and preferred email backend are confirmed. Attachments must be added to the email after the mail app opens.

When a server-side form provider is selected, replace the mailto handler in `components/enquiry-form.tsx` with the provider endpoint and keep the same field structure.

## Vercel

Import the GitHub repository into Vercel. The default Next.js settings are sufficient:

- Build command: `npm run build`
- Output: Next.js default
- Node.js: 22 or newer

The `.env.example` file documents the future WhatsApp number and enquiry email variables. No secrets are required for the current mailto-based enquiry flow.

## Before launch

Replace the placeholder visual direction with the approved logo, brand colours and approved product photography. Add the full WhatsApp number, selected domain, public address and any approved registration details only after the company confirms them.
