# Birthday Website

Owner: aryansharma

This is a small React + Vite project styled with TailwindCSS for a cute/romantic 3-page birthday website.

How it works
- Page 1: Countdown and a "DO NOT TOUCH" button that reveals a question. Correct answer navigates to Page 2.
- Page 2: Photo, personal paragraph and a 200-word minimum question. The answer is saved to localStorage and a mail client is opened to send the message.
- Page 3: Embedded videos (placeholders included).

Replace photos & videos
- Put your images and videos into the `public/` folder. Example filenames used in the project:
	- `public/placeholder-photo.jpg` (replace with your photo)
	- `public/placeholder-video-1.mp4`
	- `public/placeholder-video-2.mp4`

Run locally
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`

Notes
- Tailwind config is in `tailwind.config.cjs`. If you installed Tailwind v4, ensure the CSS directives match the version's expectations.

Automatic email sending
 - The app can POST the Page 2 submission to an email endpoint so the message is delivered automatically to an email address.
 - Set an environment variable in a `.env` file at project root (Vite format):

		VITE_EMAIL_ENDPOINT=https://formspree.io/f/yourFormId

 - Example services:
	 - Formspree: create a form and use the provided endpoint (`https://formspree.io/f/{id}`).
	 - Other form-to-email providers that accept a JSON POST.

 - If `VITE_EMAIL_ENDPOINT` is not set, the app falls back to opening the user's mail client using a `mailto:` link (manual send).

Security note
 - Do NOT embed SMTP credentials or personal Gmail passwords into client-side code. For automatic sending directly from your server to Gmail, use a backend (serverless function) and authenticate securely (OAuth2 or an API key) — I can help set that up if you want server-side delivery.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
