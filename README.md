# AI Smart Hub

An educational website project introducing Artificial Intelligence, popular AI tools, and real-world AI applications. This repository contains a responsive frontend and a separate Node.js/Express backend API for deployment.

## Project sections

- **Home** – introduction: “Explore the World of Artificial Intelligence”
- **About** – explanation of Artificial Intelligence
- **AI Tools** – ChatGPT, Google Gemini, Canva AI, and Microsoft Copilot
- **Applications** – Education, Business, Healthcare, and Shopping
- **Contact** – name, email, and message form connected to the backend API

The wording and main sections are based on the publicly deployed AI Smart Hub website. The HTML/CSS implementation is a recreated source project; it is not recovered original Cloudflare source code.

## Project structure

```text
AI-Smart-Hub/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── config.js
├── backend/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Technology

- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Node.js and Express
- API: JSON over HTTP
- Hosting target: Cloudflare Pages (frontend) and Render Web Service (backend)

## Run locally

### 1. Start the backend

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:10000` by default.

Test the health endpoint by opening:

```text
http://localhost:10000/api/health
```

### 2. Open the frontend

Open `frontend/index.html` in a browser. Before testing the contact form locally, set `window.AI_SMART_HUB_API` in `frontend/config.js` to `http://localhost:10000`.

## API endpoints

### `GET /api/health`

Returns a JSON health status.

### `POST /api/contact`

Accepts:

```json
{
  "name": "Student",
  "email": "student@example.com",
  "message": "I have a question about AI."
}
```

The endpoint validates the fields and returns an acknowledgement. **This assessment demo does not send email or permanently save contact messages.** A database or email provider would be required for that functionality.

## Deploy backend to Render

1. Push this repository to a public GitHub repository.
2. In Render, choose **New → Web Service** and connect the GitHub repository.
3. Set **Root Directory** to `backend`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Create the service and wait for the deploy to finish.
7. Open `https://YOUR-SERVICE.onrender.com/api/health` and confirm that it returns `{"status":"ok",...}`.
8. In the Render service's Environment settings, add `ALLOWED_ORIGIN` with the exact public Cloudflare frontend origin, for example `https://your-project.pages.dev`. Save and redeploy if prompted.

## Deploy frontend to Cloudflare Pages

1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Connect GitHub and select this repository.
3. Set the **Root directory** to `frontend`.
4. For a plain HTML/CSS/JavaScript site, leave the build command empty and set the build output directory to `.` (the frontend folder).
5. Deploy the Pages project.
6. Copy the public Pages URL.
7. Edit `frontend/config.js` in GitHub and replace `https://YOUR-RENDER-SERVICE.onrender.com` with your actual Render service URL. Commit the change.
8. In Render, set `ALLOWED_ORIGIN` to the exact Cloudflare Pages origin (no trailing slash), then redeploy the backend if needed.
9. Test the contact form on the Cloudflare URL. Check that the browser can reach the Render API.

If using an existing Cloudflare Worker instead of Pages, do not overwrite your existing Assessment 3 Worker. Create a separate Pages project for this Assessment 5 version unless your instructor specifically tells you otherwise.

## Important notes

- The contact API is a demonstration endpoint: it validates and acknowledges messages but does not persist them or send email.
- No API keys or secrets are required for this version. Never commit passwords, tokens, or `.env` files.
- Render free web services may spin down after inactivity, so the first request after a quiet period can take longer.
- The recreated source is intended as an educational implementation of the visible website sections. Compare it with your live site and adjust any visual details that differ before submitting.
