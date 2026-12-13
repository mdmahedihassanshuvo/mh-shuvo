# ShuvoVerse AI

Merge numbered PRs 01 through 07 in order using merge commits. Do not deploy the backend until 06 is merged.

## Local
Run the existing setup instructions in README. Set GEMINI_API_KEY in the root .env (never commit it), optionally GEMINI_MODEL. Obtain a key at https://aistudio.google.com/apikey and verify free quota. Run python backend/manage.py test portfolio.test_ai and npm --prefix frontend run build. Start python dev.py and ask about skills and projects. Wait 10 seconds between requests. Test mobile, invalid questions and unavailable API.

## Public hosting
GitHub Pages cannot execute Django. Create a Render Python web service from this repository, root directory repository root, build command pip install -r backend/requirements.txt && pip install gunicorn, start command gunicorn --chdir backend mh_shuvo.wsgi:application --workers 1 --threads 4 --bind 0.0.0.0:$PORT. Choose a free instance if available. Configure GEMINI_API_KEY, DJANGO_SECRET_KEY, DJANGO_DEBUG=False, DJANGO_ALLOWED_HOSTS (your Render hostname), AI_ALLOWED_ORIGINS=https://shuvocse.pro.bd. Check actual Django settings variable names before deployment. This service is for stateless AI only; do not rely on ephemeral SQLite for contact/blog data.

In GitHub Settings > Secrets and variables > Actions > Variables, create VITE_AI_API_URL with https://YOUR-HOST/api/ai/chat/ (public URL, not a key). Run Deploy portfolio to GitHub Pages manually after saving the variable. Check the live widget. Free services may sleep, have quotas or change terms. CORS does not stop non-browser abuse; cache throttling is process-local, not a durable spending cap. Keep billing disabled if zero cost is required.

## Refresh
Run python backend/manage.py sync_ai_github and review the generated JSON before committing. Refresh ai_knowledge.json when public portfolio content changes. No private data or credentials in knowledge files.
