# Firebase Authentication per Skola

1. In Firebase Console, create/select a **Skola** project and register a Web app.
2. In **Authentication → Sign-in method**, enable **Email/Password**, **Anonymous** (for guest access) and **Phone** (for SMS sign-in). Phone authentication requires an authorized domain and reCAPTCHA; Firebase may also require billing or impose SMS quotas depending on your project and region. Never put OAuth client secrets in this website's source code.
3. In **Authentication → Settings → Authorized domains**, add the hostname where Skola is hosted (for local testing, add `localhost`).
4. The Web app configuration for project `skola-5ffa3` is already set in `firebase-config.js`. If you create a different Web app, replace those values with its `apiKey`, `authDomain`, `projectId` and `appId`.
5. Serve the site over HTTP(S), then test registration, login, password reset and logout.

The site uses Firebase Authentication only; passwords are never written to Firestore or local storage. Do not copy the Aura Firebase configuration or put a service-account key in this frontend. Firebase Web config is client-side project identification, not an admin credential.
