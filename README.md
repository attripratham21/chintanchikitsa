# Chintan.Chikitsa website (Next.js + React + Firebase)

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill the 4 Firebase values.
3. `npm run dev` → http://localhost:3000   (deploy free on Vercel; add the same env vars there)

## Firebase (free Spark plan — no Storage needed)
1. console.firebase.google.com → create project → add a Web app → copy config into `.env.local`.
2. Build → **Firestore Database** → create (production mode).
3. Build → **Authentication** → Email/Password → enable → add ONE user (the admin email + password).
4. Firestore → Rules → paste `firestore.rules`, replace `ADMIN_EMAIL_HERE` with that admin email → Publish.
5. Authentication → Settings → Authorized domains: add your live domain.

## Admin
Hidden login: the small **©** in the footer → /admin/login. From /admin you add/edit/delete blogs (image upload or link, YouTube links, draft/publish) and change the **home page picture**. Images are compressed in the browser and stored in Firestore.

## Edit
- WhatsApp number: `lib/util.js` (WA). Text content: `lib/content.json`. Lexicon: `lib/lex.js`. Colours: `app/globals.css`.
- Bowl sound: `public/bowl.wav` (floating button, bottom-right). Deepalli's photo: `public/deepalli.jpg` (About page only).
