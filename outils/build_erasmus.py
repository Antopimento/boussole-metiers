# Construit site/erasmus.json à partir des données officielles Erasmus+ (Commission européenne, licence CC BY 4.0) :
#   1. fr_learners.csv : séjours d'étudiants partis de France, extraits des fichiers
#      « Erasmus+ mobility data <année> (Key action 1) » (erasmus-plus.ec.europa.eu, page « For researchers »)
#      par outils/erasmus_extract.py
#   2. eche.xlsx : liste des établissements titulaires de la charte Erasmus (ECHE), pour retrouver
#      les noms complets et les sites web derrière les sigles (« UL » = Université de Lorraine…).
#   3. cities5000.txt (GeoNames, download.geonames.org/export/dump, licence CC BY 4.0) : coordonnées des villes pour la carte.
# Usage : python outils/build_erasmus.py fr_learners.csv eche.xlsx site/erasmus.json cities5000.txt
import csv, json, re, sys, unicodedata, collections
import openpyxl

src, eche_path, out, geo_path = sys.argv[1:5]

def nrm(s):
    s = unicodedata.normalize('NFD', str(s or '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def city_key(c):
    c = nrm(c)
    c = re.sub(r'\b(cedex|cdx)\b.*$', '', c)
    c = re.sub(r'\b\d+\b', '', c)
    c = c.replace('saint ', 'st ').strip()
    return c.split(' ')[0] if c else ''

STOP = {'de', 'du', 'des', 'la', 'le', 'les', 'et', 'd', 'l', 'of', 'the', 'and', 'di', 'del', 'della', 'degli', 'y', 'e', 'da', 'do', 'dos', 'das', 'van', 'der', 'fur', 'für', 'an', 'in', 'a', 'en', 'at', 'for', 'zu', 'i'}

def initials(name):
    w = [x for x in nrm(name).split() if x not in STOP]
    return ''.join(x[0] for x in w)

def pretty(n):
    n = str(n).strip()
    if n.upper() == n and len(n) > 5:
        small = {'De', 'Du', 'Des', 'La', 'Le', 'Les', 'Et', 'Of', 'The', 'And', 'Di', 'Del', 'Della', 'Y', 'E', 'Da', 'Do', 'Van', 'Der', 'Für', 'Fur', 'En', 'For'}
        out = []
        for k, w in enumerate(n.lower().split(' ')):
            t = w[:1].upper() + w[1:]
            t = re.sub(r"(^|[-'’])(\w)", lambda m: m.group(1) + m.group(2).upper(), t)
            out.append(t.lower() if k and t in small else t)
        n = ' '.join(out)
        n = re.sub(r"\b(D|L)'", lambda m: m.group(1).lower() + "'", n)
    return n

# ---- établissements de la charte Erasmus ----
ECHE = collections.defaultdict(list)
BYCC = collections.defaultdict(list)  # (pays, ville) -> [(nom, nom normalisé, initiales, site)]
wb = openpyxl.load_workbook(eche_path, read_only=True)
for ws in wb.worksheets:
    head = None
    for r in ws.iter_rows(values_only=True):
        if head is None:
            if r and 'Legal Name' in r: head = {h: i for i, h in enumerate(r) if h}
            continue
        if not r or not r[head['Legal Name']]: continue
        cc = str(r[head['Country Cd']] or '').strip().upper()
        cc = {'GR': 'EL', 'GB': 'UK'}.get(cc, cc)
        name = str(r[head['Legal Name']]).strip()
        web = str(r[head['Website Url']] or '').strip() if 'Website Url' in head else ''
        dom = re.sub(r'^(https?://)?(www\d?\.)?', '', web.lower()).split('/')[0]
        dom = re.sub(r'\.(ac|edu|co)?\.?[a-z]{2,3}$', '', dom)
        dom = re.sub(r'^(univ|uni|u)[-.]?', '', dom).replace('-', '').replace('.', '')
        e = (name, nrm(name), initials(name), web, dom)
        ECHE[(cc, city_key(r[head['City']]))].append(e)
        BYCC[cc].append(e)

def match(cc, city, name):
    """Retrouve l'établissement de la charte derrière un nom ou un sigle, dans la même ville."""
    cands = ECHE.get((cc, city_key(city)), [])
    n = nrm(name)
    if not n or n == '-': return None
    for c in cands:
        if c[1] == n: return c
    sig = n.replace(' ', '')
    if 2 <= len(sig) <= 8 and ' ' not in n:
        hits = [c for c in cands if c[2] == sig or c[2].startswith(sig) and len(sig) >= 3]
        if len(hits) == 1: return hits[0]
    if len(n) > 6:
        hits = [c for c in cands if n in c[1] or c[1] in n]
        if len(hits) == 1: return hits[0]
    if 3 <= len(sig) <= 10:
        core = re.sub(r'^(univ|uni|u)', '', sig)
        hits = [c for c in cands if c[4] and (c[4] == sig or c[4] == core or (len(core) >= 3 and c[4].startswith(core)))]
        if len(hits) == 1: return hits[0]
    a = ALIAS.get((cc, sig))
    if a:
        hits = [c for c in BYCC[cc] if a in c[1]]
        if hits: return hits[0]
    return None

# Sigles fréquents que les règles automatiques ne retrouvent pas : (pays, sigle) -> morceau du nom officiel
ALIAS = {('FR','unistra'):'universite de strasbourg',('FR','amu'):'aix marseille universite',('FR','ubx'):'universite de bordeaux',
 ('FR','ugaepe'):'universite grenoble alpes',('FR','uga'):'universite grenoble alpes',('FR','lyon2'):'universite lumiere lyon 2',('FR','ujml3'):'universite jean moulin',
 ('FR','univren'):'universite de rennes',('FR','upec'):'universite paris est creteil',('FR','insalyon'):'institut national des sciences appliquees de lyon',
 ('FR','inpgrenoble'):'institut polytechnique de grenoble',('FR','sciencespo'):'sciences po',('FR','ul'):'universite de lorraine',
 ('IT','polimi'):'politecnico di milano',('IT','unibo'):'universita di bologna',('IT','unipd'):'universita degli studi di padova',('IT','polito'):'politecnico di torino',
 ('IT','unifi'):'universita degli studi di firenze',('IT','unimi'):'universita degli studi di milano',('IT','uniroma1'):'sapienza',('IT','unito'):'universita degli studi di torino',
 ('ES','uveg'):'universitat de valencia',('ES','ugr'):'universidad de granada',('ES','use'):'universidad de sevilla',('ES','ucm'):'complutense',('ES','upm'):'politecnica de madrid',
 ('ES','upc'):'politecnica de catalunya',('ES','upv'):'politecnica de valencia',('ES','urjc'):'rey juan carlos',('ES','usal'):'universidad de salamanca',('ES','ub'):'universitat de barcelona',
 ('ES','uab'):'autonoma de barcelona',('ES','uam'):'autonoma de madrid',('ES','uc3m'):'carlos iii',('ES','ehu'):'pais vasco',('ES','upvehu'):'pais vasco',('ES','uma'):'universidad de malaga',
 ('CZ','cu'):'univerzita karlova',('CZ','vscht'):'chemicko technologicka',('CZ','cvut'):'ceske vysoke uceni technicke',('CZ','vse'):'ekonomicka',('CZ','muni'):'masarykova',
 ('SI','ul'):'univerza v ljubljani',('HU','bme'):'budapesti muszaki',('HU','elte'):'eotvos lorand',('PT','ulisboa'):'universidade de lisboa',('PT','ist'):'universidade de lisboa',
 ('PT','up'):'universidade do porto',('PT','uc'):'universidade de coimbra',('PT','unl'):'universidade nova de lisboa',('PL','uw'):'uniwersytet warszawski',('PL','uj'):'uniwersytet jagiellonski',
 ('PL','pw'):'politechnika warszawska',('DE','tum'):'technische universitat munchen',('DE','lmu'):'ludwig maximilians',('DE','kit'):'karlsruher institut',('DE','fu'):'freie universitat berlin',
 ('DE','hu'):'humboldt',('DE','tub'):'technische universitat berlin',('IE','ucd'):'university college dublin',('IE','tcd'):'trinity college',('IE','ucc'):'university college cork',
 ('NL','uva'):'universiteit van amsterdam',('NL','tud'):'technische universiteit delft',('BE','ulb'):'universite libre de bruxelles',('BE','ugent'):'universiteit gent',('BE','kuleuven'):'katholieke universiteit leuven',
 ('BE','uclouvain'):'universite catholique de louvain',('SE','kth'):'kungliga tekniska',('SE','lu'):'lunds universitet',('SE','uu'):'uppsala',('FI','aalto'):'aalto',('DK','dtu'):'danmarks tekniske',
 ('AT','tuw'):'technische universitat wien',('AT','wu'):'wirtschaftsuniversitat',('EL','ntua'):'national technical university',('EL','auth'):'aristotle',('EL','uoa'):'national and kapodistrian',
 ('LT','vu'):'vilniaus universitetas',('LT','ktu'):'kauno technologijos',('RO','ubb'):'babes bolyai',('TR','itu'):'istanbul teknik',('TR','boun'):'bogazici',('TR','metu'):'orta dogu teknik',
 ('NO','uio'):'universitetet i oslo',('NO','uib'):'universitetet i bergen',('EE','ut'):'tartu ulikool',('EE','taltech'):'tallinna tehnikaulikool',('LV','lu'):'latvijas universitate',('HR','unizg'):'sveuciliste u zagrebu'}

# Accents perdus dans les noms officiels écrits en majuscules
ACC = {'FR': {'Universite': 'Université', 'Ecole': 'École', 'Etudes': 'Études', 'Superieure': 'Supérieure', 'Superieur': 'Supérieur', 'Ingenieurs': 'Ingénieurs', 'Ingenieur': 'Ingénieur',
       'Lycee': 'Lycée', 'Federation': 'Fédération', 'Polytechnique': 'Polytechnique', 'Appliquees': 'Appliquées', 'Mecanique': 'Mécanique', 'Electronique': 'Électronique', 'Electricite': 'Électricité',
       'Creteil': 'Créteil', 'Lumiere': 'Lumière', 'Pantheon': 'Panthéon', 'Etienne': 'Étienne', 'Universites': 'Universités', 'Societe': 'Société', 'Economiques': 'Économiques', 'Economie': 'Économie',
       'Defense': 'Défense', 'Medecine': 'Médecine', 'Pedagogie': 'Pédagogie', 'Etablissement': 'Établissement', 'Reunion': 'Réunion', 'Ecoles': 'Écoles', 'Metiers': 'Métiers', 'Cote': 'Côte', 'Theatre': 'Théâtre'},
       'ES': {'Politecnica': 'Politécnica', 'Autonoma': 'Autónoma', 'Catolica': 'Católica', 'Malaga': 'Málaga', 'Cadiz': 'Cádiz', 'Leon': 'León', 'Cordoba': 'Córdoba', 'Almeria': 'Almería', 'Jaen': 'Jaén', 'Pais': 'País'},
       'IT': {'Universita': 'Università'}, 'DE': {'Universitat': 'Universität', 'Munchen': 'München', 'Fur': 'für'}, 'AT': {'Universitat': 'Universität', 'Fur': 'für'}}
def accents(n, cc):
    for a, b in ACC.get(cc, {}).items(): n = re.sub(r'\b' + a + r'\b', b, n)
    return n

# ---- coordonnées des villes (GeoNames) ----
GEO = {}
for line in open(geo_path, encoding='utf8'):
    f = line.rstrip('\n').split('\t')
    if len(f) < 15: continue
    cc = {'GR': 'EL', 'GB': 'UK'}.get(f[8], f[8]); pop = int(f[14] or 0)
    for nm in {f[1], f[2], *f[3].split(',')}:
        k = (cc, nrm(nm))
        if k[1] and (k not in GEO or GEO[k][2] < pop): GEO[k] = (round(float(f[4]), 2), round(float(f[5]), 2), pop)
def geo(cc, city):
    c = nrm(re.sub(r'(?i)cedex.*$', '', city or ''))
    tries = [c, re.sub(r'\b\d+\b', '', c).strip()]
    for sep in [',', '/', ' et ', ' - ', '(']:
        if sep in (city or ''): tries.append(nrm(re.sub(r'(?i)cedex.*$', '', city.split(sep)[0])))
    tries += [c.replace('st ', 'saint '), c.split(' ')[0] if c else '']
    for t in tries:
        g = GEO.get((cc, re.sub(r'\b\d+\b', '', t).strip()))
        if g: return [g[0], g[1]]
    return []

# ---- domaines (ISCED-F) ----
DOM = [
    ("Commerce, gestion, management", ["041"]), ("Droit", ["042"]), ("Économie, sciences sociales, psychologie", ["031"]),
    ("Journalisme, communication", ["032"]), ("Langues", ["023"]), ("Lettres, histoire, philosophie", ["022"]),
    ("Arts, design, mode, musique", ["021"]), ("Éducation, enseignement", ["011"]), ("Biologie", ["051"]),
    ("Environnement", ["052"]), ("Physique, chimie, sciences de la Terre", ["053"]), ("Mathématiques, statistiques", ["054"]),
    ("Informatique", ["061"]), ("Ingénierie (mécanique, électricité…)", ["071"]), ("Industrie, agroalimentaire, textile", ["072"]),
    ("Architecture, BTP", ["073"]), ("Agriculture, forêt, vétérinaire", ["08"]), ("Santé, médecine", ["091"]), ("Social", ["092"]),
    ("Hôtellerie, tourisme, sport, services", ["10"]),
]
def dom_of(field):
    code = (field or '')[:4]
    for k, (_, prefs) in enumerate(DOM):
        if any(code.startswith(p) for p in prefs): return k
    return -1

def level_of(s, vet=False):
    m = re.match(r'ISCED-(\d)', s or '')
    if vet: return 3  # lycée pro, CFA, apprentissage
    return int(m.group(1)) if m and m.group(1) in '5678' else 0

# Formation professionnelle (lycée pro, CFA) : on ne garde que les séjours dans un établissement d'enseignement, pas en entreprise
SCH = re.compile(r'(?i)school|scuola|escola|escuela|instit|college|colegio|coleg|lyc|liceo|schule|gymnas|academ|akadem|universi|hochschule|\bies\b|\bcfp\b|centro de formac|centre de formation|formazione|vocational|kolej|szko|skola|škola|koul|opisto|zespół|technikum|beroeps|\broc\b|\bmbo\b|formation|polytech')

# Noms français lisibles pour quelques sigles de la base
FR_NAMES = {'ujml3': 'Université Jean Moulin Lyon 3', 'upcite': 'Université Paris Cité', 'ucbl': 'Université Claude Bernard Lyon 1', 'uorl': "Université d'Orléans",
            'univren': 'Université de Rennes', 'ubx': 'Université de Bordeaux', 'amu': 'Aix-Marseille Université', 'unistra': 'Université de Strasbourg', 'upec': 'Université Paris-Est Créteil',
            'lyon2': 'Université Lumière Lyon 2', 'ugaepe': 'Université Grenoble Alpes', 'uga': 'Université Grenoble Alpes', 'rennes2': 'Université Rennes 2', 'ul': 'Université de Lorraine',
            'insalyon': 'INSA Lyon', 'inpgrenoble': 'Grenoble INP', 'universityofburgundy': 'Université de Bourgogne', 'upn': 'Université Paris Nanterre', 'ua': "Université d'Angers"}

PAYS = {}
S_idx, R_idx, S, R = {}, {}, [], []
agg = collections.Counter()
stats = collections.Counter()
for r in csv.reader(open(src, encoding='utf8')):
    if len(r) < 13: continue
    vet = 'VET' in r[3]
    if not (r[3].startswith(('HE-SMS', 'HE-LM-SMS')) or (vet and SCH.search(r[11]))): continue  # séjours d'études uniquement (pas les stages en entreprise)
    n = int(float(r[12] or 1))
    s_city, s_name, rc, r_city, r_name = r[7], r[8], r[9], r[10], r[11]
    cc = rc.split(' - ')[0].strip()
    PAYS[cc] = rc.split(' - ', 1)[1].strip() if ' - ' in rc else cc
    stats['etudiants'] += n
    if nrm(r_name) in ('', '-'): stats['dest_sans_nom'] += n; continue
    sm = match('FR', s_city, s_name)
    skey = ('E', sm[0]) if sm else ('B', nrm(s_name) or '-', city_key(s_city))
    if skey not in S_idx:
        S_idx[skey] = len(S)
        disp = accents(pretty(sm[0]), 'FR') if sm else (FR_NAMES.get(nrm(s_name).replace(' ', '')) or (pretty(s_name) if nrm(s_name) not in ('', '-') else ''))
        S.append([disp, pretty(re.sub(r'(?i)\s*cedex.*$', '', s_city)).strip().title() if s_city.isupper() else pretty(re.sub(r'(?i)\s*cedex.*$', '', s_city)).strip(), 1 if sm else 0, *geo('FR', s_city)])
    rm = match(cc, r_city, r_name)
    rkey = (cc, rm[0]) if rm else (cc, nrm(r_name), city_key(r_city))
    if rkey not in R_idx:
        R_idx[rkey] = len(R)
        web = (rm[3] if rm else '').replace(' ', '')
        if web and not web.startswith('http'): web = 'https://' + web
        rcity = pretty(r_city); rcity = rcity.title() if rcity.isupper() else rcity
        R.append([accents(pretty(rm[0]), cc) if rm else pretty(r_name), rcity, cc, web, *geo(cc, r_city)])
    stats['sender_match' if sm else 'sender_brut'] += n
    stats['dest_match' if rm else 'dest_brut'] += n
    agg[(S_idx[skey], R_idx[rkey], dom_of(r[5]), level_of(r[6], vet))] += n

# établissements français sans nom (« - ») : gardés pour les statistiques nationales, pas dans la recherche
M = ' '.join(f'{s}.{rr}.{d}.{l}.{n}' for (s, rr, d, l), n in sorted(agg.items()))
json.dump({'src': 'Commission européenne, données Erasmus+ (KA1), séjours d\'études (et échanges entre lycées pro / CFA) commencés en 2022, 2023 et 2024, licence CC BY 4.0',
           'D': [d[0] for d in DOM], 'S': S, 'R': R, 'P': PAYS, 'M': M}, open(out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(dict(stats), 'envoyeurs', len(S), 'destinations', len(R), 'liens', len(agg))
