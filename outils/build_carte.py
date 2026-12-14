# Fond de carte du monde pour l'onglet Erasmus (site/carte.json).
# Source : Natural Earth, pays au 1:50 000 000 (domaine public), fichier ne_50m_admin_0_countries.geojson
# (github.com/nvkelso/natural-earth-vector, dossier geojson).
# Projection de Mercator (comme dans index.html, fonction PRJ), simplifiée pour rester légère.
# Usage : python outils/build_carte.py ne_50m_admin_0_countries.geojson site/carte.json
import json, math, sys

src, out = sys.argv[1:3]
K = 10  # 1 unité = 0,1 degré

def prj(lon, lat):
    lat = max(-60, min(80, lat))
    y = math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))
    return round(lon * K), round(-y * K)

def ring(pts):
    o = []
    for lon, lat in pts:
        p = prj(lon, lat)
        if not o or abs(p[0] - o[-1][0]) + abs(p[1] - o[-1][1]) >= 3: o.append(p)
    if len(o) < 4: return ''
    area = abs(sum(o[k][0] * o[k - 1][1] - o[k - 1][0] * o[k][1] for k in range(len(o)))) / 2
    if area < 40: return ''  # îlots minuscules
    d = 'M' + ' '.join(f'{x},{y}' for x, y in o[:1])
    prev = o[0]
    for x, y in o[1:]:
        d += f'l{x - prev[0]},{y - prev[1]}'
        prev = (x, y)
    return d + 'z'

g = json.load(open(src, encoding='utf8'))
C = []
for f in g['features']:
    p = f['properties']
    cc = p.get('ISO_A2_EH') or p.get('ISO_A2')
    if not cc or cc == '-99' or p.get('CONTINENT') == 'Antarctica': continue
    geo = f['geometry']
    polys = geo['coordinates'] if geo['type'] == 'MultiPolygon' else [geo['coordinates']]
    d = ''.join(ring(poly[0]) for poly in polys)
    if d: C.append([{'GR': 'EL', 'GB': 'UK'}.get(cc, cc), d])
json.dump({'src': 'Natural Earth (domaine public)', 'k': K, 'C': C}, open(out, 'w', encoding='utf8'), separators=(',', ':'))
print(len(C), 'pays')
