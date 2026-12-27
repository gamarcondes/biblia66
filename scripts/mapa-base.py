"""Gera src/data/mapa-base.json a partir do Natural Earth 1:10m (domínio público).
Uso: python3 scripts/mapa-base.py <pasta com ne_10m_land.json, ne_10m_lakes.json, ne_10m_rivers_lake_centerlines.json>
Unidade: 1000 por grau, Mercator. Terra Santa com mais detalhe que o resto."""
import json, math, sys
D = sys.argv[1]; X0, X1, Y0, Y1 = 6, 52, 23, 46
LAGOS = {'Sea of Galilee', 'Dead Sea', 'Lake Urmia', 'Eğirdir', 'Beyşehir', 'Great Bitter Lake'}
RIOS = {'Tigris', 'Dicle', 'Euphrates', 'Firat', 'Al Furat', 'Nile', 'Rosetta Branch', 'Damietta Branch', 'Jordan', 'Shatt al Arab'}
def pr(p): return (p[0] * 1000, -math.degrees(math.log(math.tan(math.pi / 4 + math.radians(p[1]) / 2))) * 1000)
def tol(p): return 3 if 34 < p[0] < 36.3 and 29 < p[1] < 33.6 else 8 if 31 < p[0] < 37 and 27.5 < p[1] < 36 else 18
def corta(r):
    for ax, v, s in ((0, X0, 1), (0, X1, -1), (1, Y0, 1), (1, Y1, -1)):
        o = []
        for i, b in enumerate(r):
            a = r[i - 1]; da, db = (a[ax] - v) * s, (b[ax] - v) * s
            if (da >= 0) != (db >= 0):
                t = da / (da - db); o.append([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
            if db >= 0: o.append(b)
        r = o
        if not r: break
    return r
def dp(P):
    Q = [pr(p) for p in P]; keep = {0, len(P) - 1}; st = [(0, len(P) - 1)]
    while st:
        a, b = st.pop(); m, k = 0, None; ax, ay = Q[a]; dx, dy = Q[b][0] - ax, Q[b][1] - ay; L = math.hypot(dx, dy)
        for i in range(a + 1, b):
            px, py = Q[i][0] - ax, Q[i][1] - ay
            d = (abs(px * dy - py * dx) / L if L else math.hypot(px, py)) / tol(P[i])
            if d > m: m, k = d, i
        if k and m > 1: keep.add(k); st += [(a, k), (k, b)]
    return [Q[i] for i in sorted(keep)]
def path(Q, z=''):
    R = [(round(x), round(y)) for x, y in Q]; s = f'M{R[0][0]} {R[0][1]}l'
    return s + ' '.join(f'{b[0]-a[0]} {b[1]-a[1]}' for a, b in zip(R, R[1:])) + z
def feats(f): return [x for x in json.load(open(f'{D}/{f}.json'))['features'] if x['geometry']]
def polys(g): return g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
def anel(r):
    if r[0] == r[-1]: r = r[:-1]
    r = corta(r)
    if len(r) < 4: return ''
    if max(p[0] for p in r) - min(p[0] for p in r) + max(p[1] for p in r) - min(p[1] for p in r) < .12: return ''
    q = dp(r + [r[0]]); return path(q, 'z') if len(q) > 3 else ''
terra = ''.join(anel(r) for f in feats('ne_10m_land') for pol in polys(f['geometry']) for r in pol)
lagos = ''.join(anel(r) for f in feats('ne_10m_lakes') if f['properties']['name'] in LAGOS for pol in polys(f['geometry']) for r in pol[:1])
rios = ''
for f in feats('ne_10m_rivers_lake_centerlines'):
    if f['properties']['name'] not in RIOS: continue
    g = f['geometry']
    for l in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
        l = [p for p in l if X0 < p[0] < X1 and Y0 < p[1] < Y1]
        if len(l) > 1: rios += path(dp(l))
json.dump({'terra': terra, 'lagos': lagos, 'rios': rios}, open('src/data/mapa-base.json', 'w'))
print({k: len(v) for k, v in (('terra', terra), ('lagos', lagos), ('rios', rios))})
