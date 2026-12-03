# XYZ Insta — Neural Social Hub

A futuristic, Instagram-inspired **frontend prototype** built with HTML, CSS, vanilla JavaScript, browser storage, and a WebGL neural background.

> **Security status:** This is a learning/demo project, not a production social network. Password hashing in the browser is a limited improvement for this prototype; it does not replace server-side authentication, authorization, rate limiting, or a database.

## November 26, 2026 security, UX and demo review (merged)

**The live site is a static social UI prototype, not a deployed API or an
authenticated backend.** Its GitHub Pages workflow only publishes static files.
No amount of frontend wiring can make a live database or protected social feed
appear without deploying a separate server and implementing identity,
authorization, storage, security headers and monitoring.

### Changes in this review

- **Account flow:** existing PBKDF2 demo passwords and legacy migration remain
  browser-local. Profile display name and bio changes now persist to that local
  account record with a user-visible storage failure state. No real-user login,
  OAuth, session service, MFA or RBAC is claimed.
- **Post and image boundaries:** image links must be absolute HTTPS URLs and
  cannot embed URL credentials. JPEG/PNG previews check both declared MIME
  type and a basic file signature. These are client-side safeguards, not a
  production-grade upload scanner or media processor.
- **Synthetic social activity:** after signing into a locally created demo
  account, the feed contains eight **explicitly marked fictional posts**.
  They are generated in memory, require no API, and are cleared on logout;
  they do not represent live account activity.
- **Visual design:** stronger dark/light color contrast, top-right theme
  toggle state, hoverable cards, improved text hierarchy, keyboard focus
  styles, responsive layout and reduced-motion treatment.
- **Verification:** the functional regression matrix runs the **same**
  username, image URL and HTML escaping helpers shipped in `index.html`.
  GitHub Actions installs the locked dependency tree, runs `npm test` and
  audits high-severity npm advisories.

### Run and check

```bash
npm ci --ignore-scripts
npm test
npm audit --audit-level=high
python3 -m http.server 8000
```

Open `http://localhost:8000`, create a **throwaway demo account** with a
unique password, and sign in to inspect the fictional feed. Do not enter real
credentials or upload confidential media. Verify latest pull-request checks
before merging. A passing static audit is not a penetration-test certificate.

## November 28, 2026 follow-up hardening

This change set builds on the previously merged security and synthetic-feed PR.
The project remains **static and browser-only**: GitHub Pages has no API,
database, hosted authentication, remote feed or live dashboard to integrate.
Do not confuse the eight labeled fictional posts with actual user activity.

### Improvements
- Link form labels to their inputs and announce validation through accessible
  status regions; keep login/register selected-tab state synchronized.
- Prevent a delayed login-success callback from reopening the local demo UI
  after logout, clear text and password fields when signing out, and use random
  post identifiers where available.
- Bound the number of local browser accounts (100) and in-memory posts (250).
  Validate stored account record structure, treat duplicate usernames/emails
  case-insensitively, and reject malformed in-memory post objects before display.
- Keep the existing top-right light/dark toggle and improve its focus/hover
  states, typography, mobile wrapping, and reduced-motion behavior.
- Run additional executable URL, HTML escaping, hex verifier, username,
  and synthetic-feed boundary test fixtures alongside the existing tests.
- Review the dependency lockfile and GitHub Actions workflow rather than
  claiming a server-side authentication or real API which does not exist.

### Verification

```bash
npm ci --ignore-scripts
npm test
npm audit --audit-level=high
```

These checks verify selected properties of a static demo only. **Do not use
real passwords or personal data.** For production authentication, storage,
rate limiting, and a live activity feed, add a separately deployed secured
backend and database, then perform an independent security review.

## November 29, 2026: feed, authentication and deployment hardening

This review targets the browser demo's remaining concrete security and UX
edges. It **does not** turn GitHub Pages into an authenticated backend.

- **Rendering / XSS:** user-controlled post identifiers are HTML-escaped in
  attributes. The feed uses delegated DOM events instead of interpolating post
  IDs into inline JavaScript, and skips malformed author, timestamp or reaction
  records. It keeps the intended bold typography, hoverable cards and top-right
  accessible light/dark theme.
- **Authentication:** password-verifier strings are compared without stopping
  at the first differing character. This improves the local prototype but
  **does not replace a server-side authentication system**, rate limiting,
  session protection, multi-factor authentication, or authorization.
- **Uploads:** shared JPEG/PNG file-signature validation has executable tests.
  Async avatar reads are tied to the active local session so an upload started
  before logout cannot update a different account's avatar.
- **Demo metrics:** eight explicitly labeled, fictional feed posts preserve
  their original example reaction baselines when a visitor toggles a local
  like. They are browser-only and never represent real accounts or remote data.
- **Accessibility/performance:** users who prefer reduced motion skip the
  decorative WebGL rendering loop, reducing continuous GPU activity.
- **Deployment:** Pages now packages only the public `index.html` rather
  than shipping tests, documentation and repository internals as web content.
  A green deployment check does not confirm an API, because this repository
  contains **no backend implementation**.
- **Coverage:** 200 individually traceable JSON test scenarios run against
  the shipped functions for safe usernames, HTTPS media URLs, HTML escaping,
  binary image signatures, verifier comparisons, hex parsing and fictional
  sample post integrity. All tests and the npm security audit must pass on the
  final PR head before merging.

```sh
npm ci --ignore-scripts
npm test
npm audit --audit-level=high
```

The local demo stores account hashes in editable browser storage, does not
provide cross-device persistence, and must not be used with real credentials
or private media. To implement a live feed, add a separately deployed secured
HTTPS API, persistent database, access controls, and server-side validation
before connecting the static frontend.

## December 3, 2026: focused browser security and UI review

This review follows the previous merged browser-demo hardening work. The project
continues to be **static HTML/CSS/JavaScript on GitHub Pages**: it has **no
backend API**, live authentication server, connected database, or remotely
synchronized feed. Never use real credentials or sensitive content here.

### Security and usability

- Demo login now clears failed passwords and returns a generic validation
  message instead of exposing lower-level hashing or storage errors.
- Browser feedback timers are coordinated so older messages do not hide newer
  messages prematurely.
- The post-image URL validator rejects credentials, non-HTTPS schemes, obvious
  private/local IPv4 ranges, localhost, and IPv6 literal hosts. It is a
  browser-side media guard, **not a full URL reputation scanner** or SSRF
  defense for a future backend.
- Account-name validation explicitly requires strings.
- Global feed now prominently identifies all sample posts as **fictional
  browser-generated data**. The existing top-right theme button has accessible
  state and action labels, and more prominent form labels and card hover/focus
  states are provided for both themes.
- 200 new indexed automated cases under `tests/ui_security_cases` exercise
  the actual shipped username, URL, HTML escaping and image-signature helpers.
  Existing regression suites and dependency audits remain active.

### Dependency and CI policy

There are **no npm runtime or development dependencies** in the current
manifest/lockfile. GitHub Actions uses a locked install, executes the
Node.js test runner and runs `npm audit --audit-level=high`. The static Pages
workflow publishes only the public HTML file. No Dependabot, Renovate, Snyk
automation or automatic dependency-update PR workflow is added.

Run:

```bash
npm ci --ignore-scripts
npm test
npm audit --audit-level=high
python3 -m http.server 8000
```

This is not a penetration-test certificate. Production auth, server-side
authorization, request rate limiting, durable storage, CSP enforcement,
upload content scanning and live API integration remain unimplemented.

## Features

- Register, log in, and log out in the current browser
- Edit display name, bio, and profile picture
- Create text posts with optional HTTPS image URLs
- Like posts in the current page session
- Dark/light theme preference
- Responsive glassmorphism UI and animated WebGL background
- Client-side validation and safer text rendering
- PBKDF2 password hashes with per-account random salts for newly registered demo accounts

## Screenshots

### Access portal
![XYZ Insta access portal](https://res.cloudinary.com/wpop4xyo/image/upload/v1787929195/Screenshot_2026-08-28_201324.png)

### Profile studio
![XYZ Insta profile studio](https://res.cloudinary.com/wpop4xyo/image/upload/v1787929135/Screenshot_2026-08-28_201538.png)

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Single-page structure |
| CSS | Responsive interface, theme variables, glass effects |
| Vanilla JavaScript | Demo interactions and client-side state |
| Web Crypto API | PBKDF2 password hashing for local demo accounts |
| WebGL | Animated neural background |
| localStorage | Local demo account records and theme preference |
| Node.js test runner | Lightweight security regression checks |

## Run locally

No build step or dependency installation is required to view the static page.

### 1. Clone the repository

~~~bash
git clone https://github.com/Atharva-ark06/XYZ-Insta-Neural-Social-Hub.git
cd XYZ-Insta-Neural-Social-Hub
~~~

### 2. Start a local web server

**Windows PowerShell:**

~~~powershell
py -m http.server 8000
~~~

**macOS / Linux:**

~~~bash
python3 -m http.server 8000
~~~

Open http://localhost:8000. Serving on localhost provides a suitable secure context for the Web Crypto API in modern browsers. You can also open index.html directly, but password hashing may be unavailable in some browser contexts.

### 3. Run the security regression checks

Install Node.js 18 or newer, then run:

~~~bash
node --test tests/security-static.test.mjs
~~~

Or, using npm:

~~~bash
npm test
~~~

The tests inspect important security guardrails in the source. They are not a substitute for browser testing, penetration testing, or a server-side security review.

## How the app works

1. **Access portal:** users register or sign in in the current browser.
2. **Local account store:** demo account records are kept in localStorage. New passwords are PBKDF2-derived with a random salt; legacy plaintext records are upgraded when their owner successfully signs in.
3. **Profile studio:** display name, bio, and an optional JPEG/PNG avatar are held in client-side state.
4. **Post composer and feed:** posts and likes are held in JavaScript memory for the current page session; they are not shared with other browsers or persisted to a server.
5. **Neural canvas:** WebGL draws a decorative background independently of social features.

## Security improvements in this branch

- Removed the hard-coded demo username/password.
- Replaced plaintext storage for newly registered accounts with salted PBKDF2 hashes.
- Added a legacy-account upgrade path at successful login.
- Escaped HTML special characters, including quotes, before interpolating user-controlled values into generated markup.
- Accepts only HTTPS image URLs for posts and avoids sending referrers for displayed images.
- Added username, email, password, display-name, bio, and post-length validation.
- Restricted avatar uploads to JPEG/PNG and 2 MB.
- Added a security lifecycle, threat model, review notes, deployment guidance, and automated regression checks.

See [Security Review](docs/SECURITY_REVIEW.md), [Threat Model](docs/THREAT_MODEL.md), and [Security Lifecycle](docs/SECURITY_LIFECYCLE.md).

## Important limitations

This remains a **frontend-only prototype**:

- Browser storage can be read or changed by the person using the browser and by any successful same-origin script injection.
- Client-side password hashing is not a secure authentication service; there is no server to verify identities or enforce authorization.
- There is no shared backend, database, session management, password reset, email verification, CSRF protection layer, rate limiting, moderation service, or server-side upload validation.
- Posts and likes reset when the page session ends; accounts are local to one browser.
- Client-provided image MIME types are not trustworthy proof of file contents.
- HTTPS-only image URLs reduce unsafe schemes but do not make third-party images trustworthy or prevent tracking by the image host.

**Do not use real passwords, personal data, private images, or sensitive information in this demo.** For production, implement a backend with secure password hashing (for example, Argon2id or a suitable bcrypt configuration), server-side sessions, authorization checks, validation, upload processing, logging, rate limiting, and a documented privacy policy. See [Deployment Guidance](docs/DEPLOYMENT.md).

## Security lifecycle

Discover → Design → Build → Verify → Release → Monitor → Respond → Improve

The lifecycle and its review gates are documented in [docs/SECURITY_LIFECYCLE.md](docs/SECURITY_LIFECYCLE.md).

## Project structure

~~~text
.
├── index.html
├── README.md
├── SECURITY.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CONTRIBUTING.md
│   ├── DEPLOYMENT.md
│   ├── INCIDENT_RESPONSE.md
│   ├── PRIVACY.md
│   ├── SECURITY_LIFECYCLE.md
│   ├── SECURITY_REVIEW.md
│   ├── TESTING.md
│   └── THREAT_MODEL.md
├── tests/
│   └── security-static.test.mjs
└── .github/workflows/
    ├── security-checks.yml
    └── static.yml
~~~

## Contributing

Please read [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Keep changes focused, add regression tests for security fixes, and never commit credentials or personal data.

## License

The repository currently does not include a verified license file. Add a license only after confirming the intended license terms.
