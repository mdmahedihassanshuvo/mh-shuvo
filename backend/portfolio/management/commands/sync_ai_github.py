import json
from pathlib import Path
from urllib.request import Request, urlopen
from django.core.management.base import BaseCommand

class Command(BaseCommand):
    help = "Refresh public GitHub repository metadata for ShuvoVerse AI."
    def handle(self, *args, **options):
        docs = []
        for page in range(1, 6):
            url = f"https://api.github.com/users/mdmahedihassanshuvo/repos?per_page=100&page={page}&sort=updated"
            with urlopen(Request(url, headers={"Accept":"application/vnd.github+json","User-Agent":"ShuvoVerse-AI"}), timeout=20) as response:
                repos = json.load(response)
            for repo in repos:
                if repo.get("private") or repo.get("fork"):
                    continue
                docs.append({"title":repo["name"],"text":json.dumps({"description":repo.get("description"),"language":repo.get("language"),"topics":repo.get("topics",[])}),"source":repo["html_url"]})
            if len(repos) < 100:
                break
        path = Path(__file__).resolve().parents[2] / "ai_github.json"
        temp = path.with_suffix(".tmp")
        temp.write_text(json.dumps(docs, indent=2), encoding="utf-8")
        temp.replace(path)
        self.stdout.write(self.style.SUCCESS(f"Synced {len(docs)} public repositories."))
