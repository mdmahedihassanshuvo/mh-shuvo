# MH Shuvo Portfolio

React/Vite frontend and Django backend, with a responsive portfolio, experience and skills, filterable projects, a publishable blog, linked resume, and a working contact inbox.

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
