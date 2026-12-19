"""Converte o JSON da Bíblia Livre (scrollmapper/bible_databases) para o formato compacto do site:
[[["v1","v2",...], ...cap], ...livro]  — 66 livros na ordem protestante."""
import json, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src, encoding="utf-8"))
books = []
for b in d["books"]:
    chs = []
    for c in sorted(b["chapters"], key=lambda c: c["chapter"]):
        vs = sorted(c["verses"], key=lambda v: v["verse"])
        chs.append([" ".join(v["text"].split()) for v in vs])
    books.append(chs)
assert len(books) == 66
json.dump(books, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("ok", sum(len(c) for b in books for c in b), "versículos")
