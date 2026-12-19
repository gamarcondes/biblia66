#!/usr/bin/env python3
"""Confere os estudos em src/data/estudos: campos obrigatórios e trechos dentro do capítulo."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
bible = json.load(open(root / "src/data/biblia-livre.json"))
books = re.findall(r'slug: "([^"]+)"', open(root / "src/data/books.ts").read())
req = ["resumo", "contexto", "cronologia", "secoes", "palavras", "cristo", "conexoes", "reflexao"]
errs, n = [], 0
for f in sorted((root / "src/data/estudos").glob("*/*.json")):
    n += 1
    slug, ch = f.parent.name, int(f.stem)
    try:
        d = json.load(open(f))
    except Exception as e:
        errs.append(f"{f}: JSON inválido {e}"); continue
    if slug not in books: errs.append(f"{f}: livro desconhecido"); continue
    chs = bible[books.index(slug)]
    if not 1 <= ch <= len(chs): errs.append(f"{f}: capítulo inexistente"); continue
    nv = len(chs[ch - 1])
    for k in req:
        if not d.get(k): errs.append(f"{f}: falta '{k}'")
    covered = set()
    for s in d.get("secoes", []):
        nums = [int(x) for x in re.findall(r"\d+", s["ref"])]
        if not nums or max(nums) > nv: errs.append(f"{f}: trecho {s['ref']} fora de 1–{nv}")
        if len(nums) == 1: covered.add(nums[0])
        elif len(nums) >= 2: covered.update(range(nums[0], nums[-1] + 1))
        for k in ("titulo", "texto"):
            if not s.get(k): errs.append(f"{f}: seção sem {k}")
    missing = set(range(1, nv + 1)) - covered
    if missing: errs.append(f"{f}: versículos sem explicação {sorted(missing)[:8]}")
    for w in d.get("palavras", []):
        for k in ("termo", "original", "lingua", "significado"):
            if not w.get(k): errs.append(f"{f}: palavra sem {k}")
print(f"{n} estudos verificados")
for e in errs: print(" ✗", e)
sys.exit(1 if errs else 0)
