# Baruwon Systems Website

First MVP website for Baruwon Systems, built with Vite, React, TypeScript, and Tailwind CSS.

## Windows PowerShell Setup

From PowerShell, move into the website repo:

```powershell
cd C:\Users\leeyj\Documents\Baruwon\baruwon-website
```

Install dependencies:

```powershell
npm install
```

Run the local desktop development server:

```powershell
npm run dev
```

This will print a local URL such as `http://127.0.0.1:5173/`.

Run the development server for mobile or network testing:

```powershell
npm run dev:host
```

When testing from a phone, use the `Network` URL printed by Vite, not
`127.0.0.1`. The `127.0.0.1` address points back to the phone itself, while the
Network URL points to this computer on your local network.

Build for production:

```powershell
npm run build
```

## Pages

- Home
- Services
- Internal AI Knowledge Assistant
- AI Workflow Automation
- About
- Contact

The Contact page is a frontend MVP and does not submit to a backend yet. Connect the form fields to an inbox, CRM, or API endpoint when the operational workflow is ready.
