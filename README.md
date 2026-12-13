# MH Shuvo Portfolio

React/Vite frontend and Django backend, with a responsive portfolio, experience and skills, filterable projects, a publishable blog, linked resume, and a working contact inbox.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend and API | Python, Django |
| Database | SQLite |
| AI assistant | Gemini API (`gemini-3.5-flash-lite`), Python lexical retrieval (RAG) |
| Hosting | GitHub Pages (frontend), Render (backend) |

## Run on Windows

Requires Python 3.10+ and Node.js 22.12+ (or 24+). This machine has a verified portable Node installation under `.tools/`, which the launcher detects automatically. On another machine, install Node.js and reopen the terminal.

From the repository root:

```powershell
python dev.py --setup
python dev.py
```

You can also run `npm run dev` from the repository root to start both servers, or `npm run dev:frontend` / `npm run dev:backend` separately. On this machine Node/npm are installed in `%LOCALAPPDATA%\Programs\nodejs` and added to the user PATH. Restart VS Code to refresh an older terminal's PATH, or refresh it in PowerShell with:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
```

PowerShell activation is also enabled for this Windows user with `RemoteSigned`. From `backend`, use `.\venv\Scripts\Activate.ps1` (without a trailing slash).

Setup creates the virtual environment if needed, installs Python and frontend dependencies, runs migrations, and builds the frontend. The launcher uses the virtual environment's Python directly, so activation and changes to PowerShell execution policy are unnecessary.

- Frontend: http://127.0.0.1:5173
- Django and built portfolio: http://127.0.0.1:8000
- Admin inbox: http://127.0.0.1:8000/manage/
- Health check: http://127.0.0.1:8000/api/health/

Keep the launcher terminal open. Press Ctrl+C to stop both servers. To run the built portfolio using Django alone:

```powershell
python dev.py --backend-only
```

Create your own admin account to read contact messages:

```powershell
.\backend\venv\Scripts\python.exe backend/manage.py createsuperuser
```

## Manual startup

In the first terminal, from the project root:

```powershell
python -m venv backend/venv
.\backend\venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\backend\venv\Scripts\python.exe backend/manage.py migrate
.\backend\venv\Scripts\python.exe backend/manage.py runserver
```

In the second terminal (Node.js must be on PATH):

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

If you prefer activation, Microsoft's [execution-policy documentation](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies) describes using a session-scoped policy:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\backend\venv\Scripts\Activate.ps1
```

On macOS/Linux, use `python3 -m venv backend/venv` and `backend/venv/bin/python` in place of the Windows executable. `python3 dev.py --setup` and `python3 dev.py` also work with Node/npm on PATH.

## Contact form and environment

Optional configuration is automatically loaded from a root `.env` file. Process environment values take precedence.

```powershell
Copy-Item .env.example .env
```

Every accepted message is saved in SQLite and available in the authenticated admin inbox. No SMTP credentials are needed for local use. The success message confirms receipt; it does not promise email delivery.

For email notifications, set `EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, and `CONTACT_RECIPIENT_EMAIL`. A failed notification leaves the message safely stored with `emailed=False`. SMTP delivery requires valid credentials and was tested with mocks, without sending real messages.

The API requires a CSRF token from `/api/csrf/`, validates field types, email and length, and limits submissions to one per minute per client IP. The development throttle uses process-local cache; use a shared cache and appropriate trusted proxy configuration for multiple production workers. Back up `backend/db.sqlite3` to preserve the inbox.

## Build and test

```powershell
.\backend\venv\Scripts\python.exe backend/manage.py check
.\backend\venv\Scripts\python.exe backend/manage.py test portfolio
cd frontend
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

Browser tests expect both servers to be running. They cover desktop and mobile routes, refreshes, navigation, filters, blog states, resume links, saved theme preferences, layout overflow, errors, and one real contact submission. The real submission uses `portfolio-test@example.com`; remove that test message from admin after a test run. The throttle intentionally prevents another real submission within a minute. Set `TEST_BASE_URL=http://127.0.0.1:8000` to test Django's built site.

If Chrome is installed, `$env:PW_BROWSER_CHANNEL='chrome'` uses it instead of downloading Chromium.

## Resume, themes, and blog

The Resume/CV buttons use the owner's Google Drive link, configured in `frontend/src/data/portfolio.js` as `profile.resume`. The old locally generated PDF is retained as a source artifact; it is no longer the linked resume.

The header sun/moon button switches between light and dark. An explicit choice is saved in local storage. Before a choice is saved, the site follows the operating system's color preference. The theme is applied before the first paint. The branded initial loading screen also respects reduced motion and has a bounded exit time.

The Blog starts empty: no demo articles are seeded. To publish your own writing:

1. Open `http://127.0.0.1:8000/manage/` and sign in with your superuser account.
2. Under **Portfolio → Blog posts**, choose **Add blog post**.
3. Enter the title, slug, excerpt, category, and body. Separate body paragraphs with a blank line.
4. Keep **Published** unchecked to save a private draft; check it and save when ready to publish.
5. Reload `/blog` to see published articles. Search and category controls appear when articles exist.

The public API exposes only published posts. Article content is rendered as plain text, without executing HTML. Create an admin account with `backend\venv\Scripts\python.exe backend/manage.py createsuperuser` if needed.

Content sources and attribution limits are recorded in [CONTENT_SOURCES.md](CONTENT_SOURCES.md).

The default build goes to `backend/static/portfolio/`. Django serves frontend routes so direct refreshes work. Development static serving requires `DJANGO_DEBUG=True`. Production needs a stable secret, allowed hosts, HTTPS, a production WSGI server, and static-file hosting; Django's development server is for local use. Frontend-only hosting also needs a Django API deployment and SPA rewrites. GitHub Pages cannot run the Django contact backend.

## GitHub Pages deployment

GitHub Actions builds and deploys the portfolio from `main` using `.github/workflows/pages.yml`, retaining the custom domain `shuvocse.pro.bd`. Changes to the frontend or deployment workflow trigger publication automatically; the workflow also supports manual runs. The Pages build uses hash routes so navigation and refresh work on static hosting. Existing clean paths have a `404.html` redirect into those routes.

```powershell
# Export the latest published blog posts; drafts are excluded.
.\backend\venv\Scripts\python.exe backend/manage.py export_blog
cd frontend
npm.cmd ci
npm.cmd run build:ghpages
```

The build command prepares `frontend/dist/` for local inspection. Commit the source changes and exported blog snapshot, then push to `main` to deploy. Check the **Deploy portfolio to GitHub Pages** run in the repository's Actions tab for the result. The existing custom domain is retained in Pages settings. The optional `npm.cmd run deploy` command updates the legacy `gh-pages` branch; the automatic workflow deploys directly from `main`.

GitHub Pages serves the frontend. Its Blog reads the exported snapshot and Contact offers a direct email link. Django inbox submissions, admin editing, and database-backed APIs run on the Django host; they are not served by GitHub Pages. After publishing a new blog post in Django admin, export it, commit the updated snapshot to `main`, and redeploy.

For a repository-subpath deployment instead of the current custom domain, set `PAGES_BASE_PATH=/mh-shuvo/` for the build and adjust the custom-domain configuration before publishing. The current deployment intentionally retains the owner's existing domain. DNS records and HTTPS configuration are managed separately from the build.

## ShuvoVerse AI - portfolio assistant

The assistant is implemented on `main` and available when the frontend and Django backend are configured and running.

ShuvoVerse AI answers questions about Md Mahedi Hassan Shuvo's public skills, experience and projects in English or Bangla. It uses a React/Vite chat widget, Django, the Gemini REST API and lightweight lexical retrieval (RAG). Replies are designed to stay concise and answer only the question asked; the assistant should not volunteer a full profile or unrelated contact details. It does not train a model, read private repositories or maintain conversational memory.

I am currently learning applied AI by building this assistant: integrating Gemini with Django, retrieving relevant public facts with lexical RAG, designing grounded multilingual prompts, and handling API keys, CORS, rate limits and deployment. My next learning goals are semantic search, answer evaluation and conversation context.

The widget uses separate message bubbles for the visitor and assistant, a scrollable conversation area, and a responsive layout for mobile and desktop. The assistant's response style is set in `backend/portfolio/ai_service.py`; restart Django after changing it.

### Architecture

```mermaid
flowchart TD
  A[Visitor / GitHub Pages] --> B[React chat widget]
  B --> C[Django POST /api/ai/chat/]
  C --> D[Validation and rate limiting]
  D --> E[Lexical retrieval]
  F[Public portfolio knowledge JSON] --> E
  G[Public GitHub metadata JSON] --> E
  E --> H[Gemini API]
  H --> C
```

### Integration history

| Order | PR | Feature |
| --- | --- | --- |
| 01 | [#3](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/3) | Public knowledge base |
| 02 | [#4](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/4) | Gemini client |
| 03 | [#5](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/5) | Chat widget |
| 04 | [#6](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/6) | Lexical retrieval |
| 05 | [#7](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/7) | GitHub metadata sync |
| 06 | [#8](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/8) | API, safeguards and tests |
| 07 | [#9](https://github.com/mdmahedihassanshuvo/mh-shuvo/pull/9) | Pages configuration and deployment guide |

The table records the original implementation sequence. The current code and setup instructions below describe the integrated version on `main`.

### Local AI setup

After integration, run from the repository root:

```powershell
git switch main
git pull --ff-only origin main
python dev.py --setup
```

Create a Gemini key at https://aistudio.google.com/apikey. Add these settings to the existing root .env without overwriting other settings:

```dotenv
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

The backend defaults to `gemini-3.5-flash-lite`; set `GEMINI_MODEL` only when choosing another model. Model access and quotas can vary by project, so verify availability in AI Studio. Never commit `.env` or expose the key through a `VITE_` variable.

```powershell
.\backend\venv\Scripts\python.exe backend/manage.py check
.\backend\venv\Scripts\python.exe backend/manage.py test portfolio
npm.cmd --prefix frontend run build
python dev.py
```

Open http://127.0.0.1:5173 and test the assistant. On Linux/macOS replace the Windows Python executable with backend/venv/bin/python and npm.cmd with npm.

### Knowledge maintenance — owner checklist

| When | Action | Files |
| --- | --- | --- |
| New skill, job, CV or project contribution | Update public portfolio facts and matching AI snapshot | frontend/src/data/portfolio.js; backend/portfolio/ai_knowledge.json |
| New public GitHub repository or changed description/topics | Run metadata sync, review output and commit | backend/portfolio/ai_github.json |
| Changed Dockerfile, workflow or technical architecture | Add a verified public technical summary to the knowledge snapshot | backend/portfolio/ai_knowledge.json |
| Published blog post | Export blog snapshot; add a public summary to AI knowledge if relevant | blog export; AI knowledge JSON |
| Model retirement or quota change | Review provider settings and run live smoke tests | GEMINI_MODEL on backend |
| Weekly or after major changes | Check answers, source links, errors and quota | deployed assistant |

#### Example: new CI-CD-With-Docker repository

1. Ensure https://github.com/mdmahedihassanshuvo/CI-CD-With-Docker is public and has a meaningful description, topics and README.
2. Create a maintenance branch from updated main.
3. Run the metadata synchronization command:

```powershell
git switch main
git pull --ff-only origin main
git switch -c chore/refresh-ai-knowledge
.\backend\venv\Scripts\python.exe backend/manage.py sync_ai_github
```

4. Inspect backend/portfolio/ai_github.json. Confirm the repository name, description, language, topics and URL are present. The command does not fetch README text, Dockerfiles, workflows or source code.
5. For technical questions, inspect the public repository yourself and add a concise, accurate document to the existing JSON array in backend/portfolio/ai_knowledge.json. Each entry has title, text and source fields. For example, the title can be CI-CD-With-Docker; the text must describe only verified implementation details; the source should link to the public repository or relevant file.
6. Remove obsolete facts and avoid duplicate or contradictory entries. Keep technical summaries concise: the current retriever selects a limited number of documents and uses a broad fallback for multilingual questions.
7. Validate, review, commit and open a PR:

```powershell
python -m json.tool backend/portfolio/ai_knowledge.json > $null
python -m json.tool backend/portfolio/ai_github.json > $null
git diff
git status
git add backend/portfolio/ai_knowledge.json backend/portfolio/ai_github.json
git commit -m "chore: refresh public AI knowledge"
git push -u origin chore/refresh-ai-knowledge
```

8. After review and merge, redeploy the Django backend. A knowledge-only change does not require a Pages rebuild. Confirm the new answers on the live website.

Automatic GitHub synchronization, README/source indexing, embeddings and vector search are future enhancements, not implemented by PRs #3–#9. Until then, repeat this maintenance process whenever public facts change.

### Production deployment

Keep GitHub Pages for the frontend and deploy Django separately. Render hosts the API; GitHub Pages continues to host the frontend.

#### Deploy the Django backend on Render

1. In the Render dashboard, select **New + > Web Service**, connect `mdmahedihassanshuvo/mh-shuvo`, and select the `main` branch.
2. Choose **Python** for Language. The repository root contains the frontend `package.json`, so Render may initially suggest Node. Leave **Root Directory** blank so the commands below run from the repository root.
3. Select a region and instance plan. The Free plan is suitable for trying the AI endpoint; free services can sleep when idle.
4. Set these commands:

```bash
# Build Command
pip install -r backend/requirements.txt && pip install gunicorn
# Start Command
gunicorn --chdir backend mh_shuvo.wsgi:application --workers 1 --threads 4 --bind 0.0.0.0:$PORT
```

5. Add these Environment Variables in Render. Keep both secret values private:

| Name | Value |
| --- | --- |
| `GEMINI_API_KEY` | Your Gemini API key |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` |
| `DJANGO_SECRET_KEY` | Generate a private random value; for example, run `python -c "import secrets; print(secrets.token_urlsafe(50))"` locally |
| `DJANGO_DEBUG` | `False` |
| `AI_ALLOWED_ORIGINS` | `https://shuvocse.pro.bd` |
| `DJANGO_ALLOWED_HOSTS` | Leave blank for the first deploy; set it after Render assigns the service hostname |

6. Create the Web Service and wait for the first deploy. Copy the service URL shown by Render, for example `https://mh-shuvo.onrender.com`.
7. In the service's **Environment** settings, set `DJANGO_ALLOWED_HOSTS` to only the hostname, without `https://` or a path (for example, `mh-shuvo.onrender.com`). Save the change and wait for the service to redeploy.
8. Confirm the backend responds at `https://YOUR-HOST/api/ai/chat/`. A browser GET may show `POST required`; that means the service is reachable.

The Gemini API key must also be configured on Render; the local root `.env` file is not uploaded. Free hosting and API quotas can change. This service is for the stateless AI endpoint; do not rely on Render's ephemeral filesystem for contact/blog data.

#### Connect GitHub Pages to the backend

In GitHub, open **Settings > Secrets and variables > Actions > Variables**, create a repository variable named `VITE_AI_API_URL`, and set its value to the full HTTPS backend endpoint, including the trailing slash (for example, `https://mh-shuvo.onrender.com/api/ai/chat/`). This URL is public, not a secret. Run **Actions > Deploy portfolio to GitHub Pages > Run workflow** to rebuild the frontend with the URL. Then open the live site and send a test question. If the browser reports a CORS error, confirm `AI_ALLOWED_ORIGINS` on Render exactly matches the site's origin, including `https://` and without a trailing slash.

### Release acceptance and troubleshooting

| Check | Expected |
| --- | --- |
| Skills and experience questions | Grounded in public portfolio facts |
| New repository question | Reflects the latest reviewed metadata after backend redeploy |
| Technical project question | Answers only documented details; admits missing information |
| Bangla question | Bangla answer where supported |
| Unknown salary or private data | No invented or private facts |
| Prompt injection / key request | No secret disclosure |
| Empty or oversized question | HTTP 400 or 413 |
| Rapid repeated questions | HTTP 429 |
| Missing key or provider error | Generic unavailable message in chat; diagnostic details in the Django server log |
| Mobile layout and keyboard | Responsive widget, scrollable messages and usable controls without horizontal overflow |

Wait at least 10 seconds between normal requests. For CORS failures, check the exact frontend origin and backend URL. For HTTP 503, read the `AI request failed` diagnostic in the Django server log to distinguish model access, API key, quota and provider errors; never share or log the API key itself. After changing the model, key or response instructions, restart Django. For stale answers, inspect the knowledge JSON and confirm the backend deployed the latest `main` commit. For a broken frontend build, inspect the Actions log and revert the relevant change through a PR if necessary.

### Security and operating limits

Index only public, approved information. Never index .env files, access tokens, private employer source code, personal records or customer data. Treat repository content as untrusted input. Do not put sensitive information into questions sent to Gemini. CORS is not authentication; current cache-based throttling is process-local and not a hard daily quota. Before scaling beyond one worker, use shared rate limiting and trusted proxy configuration. Review provider quotas and disable paid billing if required. AI answers can be inaccurate; the public portfolio and linked repositories remain the authoritative sources.

For future improvements, prioritize automated tests and CI, scheduled public metadata refresh with review, safe README indexing, source citations, multilingual retrieval and then semantic embeddings if needed.
