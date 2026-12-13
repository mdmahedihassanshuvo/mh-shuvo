import json
import logging
import os
from django.core.cache import cache
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .ai_service import answer
from .ai_retrieval import retrieve

@csrf_exempt
def chat(request):
    # Stateless public endpoint; no cookies, account actions or private data.
    origin = request.headers.get("Origin", "")
    allowed = set(os.getenv("AI_ALLOWED_ORIGINS", "https://shuvocse.pro.bd,http://127.0.0.1:5173,http://localhost:5173").split(","))
    def respond(data, status=200):
        response = JsonResponse(data, status=status)
        if origin in allowed:
            response["Access-Control-Allow-Origin"] = origin
            response["Access-Control-Allow-Methods"] = "POST, OPTIONS"
            response["Access-Control-Allow-Headers"] = "Content-Type"
            response["Vary"] = "Origin"
        response["Cache-Control"] = "no-store"
        return response
    if origin and origin not in allowed:
        return respond({"message":"Origin not allowed."},403)
    if request.method == "OPTIONS":
        return respond({})
    if request.method != "POST":
        return respond({"message":"POST required."},405)
    if request.content_type != "application/json":
        return respond({"message":"JSON required."},415)
    if len(request.body) > 8192:
        return respond({"message":"Request too large."},413)
    try:
        data = json.loads(request.body)
        q = data.get("question") if isinstance(data,dict) else None
        if not isinstance(q,str) or not q.strip() or len(q)>1000:
            raise ValueError()
    except (ValueError, UnicodeError):
        return respond({"message":"Enter a question of 1–1000 characters."},400)
    if not cache.add("ai:ip:"+request.META.get("REMOTE_ADDR","unknown"),True,timeout=10):
        return respond({"message":"Please wait 10 seconds."},429)
    if not cache.add("ai:global",1,timeout=60):
        try:
            if cache.incr("ai:global") > 10:
                return respond({"message":"Assistant is busy. Try again later."},429)
        except ValueError:
            return respond({"message":"Try again shortly."},429)
    try:
        return respond({"answer":answer(q, retrieve(q))})
    except Exception as exc:
        logging.getLogger(__name__).warning(
            "AI request failed (%s): %s", type(exc).__name__, exc
        )
        return respond({"message":"Assistant temporarily unavailable."},503)
