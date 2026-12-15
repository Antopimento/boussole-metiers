// Construit parcoursup.json à partir de l'open data Parcoursup (cartographie des formations).
// Source : https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-cartographie_formations_parcoursup/
// Licence Ouverte Etalab 2.0.
//
// Utilisation (depuis le dossier du site) :
//   1. Télécharger l'année voulue :
//      curl -o ps.json "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-cartographie_formations_parcoursup/exports/json?where=annee%3D%222026%22&select=etab_uai,etab_nom,tc,tf,nm,fl,app,commune,departement,etab_gps,fiche,gta"
//   2. node outils/build_parcoursup.js ps.json
//
// Pour relier un métier à plus de formations : ajoute des mots-clés dans PSX ci-dessous
// (texte en minuscules, sans accents ; « | » veut dire « ou »).

const fs = require('fs');
const path = require('path');
const SITE = path.join(__dirname, '..');
eval(fs.readFileSync(path.join(SITE, 'metiers.js'), 'utf8') + ';global.J=J');
const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const ING = 'ecoles d ingenieurs|cpge (mpsi|pcsi|ptsi|tsi|mp2i|tpc|ats|mpi)|c m i|cupge|cycle universitaire preparatoire|cycle pluridisciplinaire d etudes superieures sciences(?! sociales| et humanites| et societe)|sciences pour l ingenieur';
const COMM = 'ecoles de commerce|cpge ec[gt]|iae|preparation aux concours des ecoles de commerce|grandes ecoles de commerce';
const SANTE = 'etudes de sante l1|maieutique|parcours d acces specifique sante|sciences pour la sante|sciences biomedicales|sante et societe';
const DROIT = 'l1 droit|droit|sciences po\\b|instituts d etudes politiques|science politique';
const PROF = 'l1 (lettres|histoire|langues|mathematiques|physique|philosophie|geographie|sciences de la vie|humanites|sciences du langage)|cpge lettres|cpge b l|sciences enseignement mediation|lettres langues|licence professorat';

// Mots-clés Parcoursup en plus de ceux de metiers.js
const PSX = {
  "Charpentier": "systemes constructifs bois|developpement et realisation bois",
  "Couvreur": "enveloppe des batiments",
  "Électricien du bâtiment": "electrotechnique|domotique|electricite et maitrise de l energie|reseaux electriques",
  "Plombier-chauffagiste": "fluide energie domotique|genie climatique|installations energetiques|tuyauterie",
  "Frigoriste, climaticien": "fluide energie domotique|genie climatique|services a l energie",
  "Peintre, plaquiste": "finitions amenagement des batiments|peintre decorateur",
  "Menuisier poseur": "developpement et realisation bois|systemes constructifs bois",
  "Constructeur de routes, canalisateur": "travaux publics|deust batiment et travaux publics",
  "Chef de chantier": "responsable de chantier|travaux batiment|batiment et travaux publics|responsable technique d une pme de la construction",
  "Conducteur de travaux": "manager de la construction|genie civil|construction durable|responsable de chantier|travaux batiment",
  "Économiste de la construction": "etude de prix|economiste|rehabilitation et amelioration",
  "Ingénieur génie civil": ING + "|genie civil|genie urbain",
  "Architecte": "architecture|architecte",
  "Dessinateur-projeteur BIM": "bim|genie civil|enveloppe des batiments|architectures en metal",
  "Infirmier": "d e infirmier|infirmier",
  "Kinésithérapeute": SANTE + "|kinesitherap|staps",
  "Ergothérapeute": "ergotherap|" + SANTE,
  "Psychomotricien": "psychomotric|" + SANTE,
  "Orthophoniste": "orthophon|sciences du langage|" + SANTE,
  "Médecin, pharmacien, dentiste, sage-femme": SANTE,
  "Manipulateur en radiologie": "imagerie medicale|radiolog|manipulateur",
  "Assistant dentaire, secrétaire médical": "services et prestations des secteurs sanitaire et social|sciences sanitaires et sociales",
  "Prothésiste dentaire": "prothesiste dentaire",
  "Psychologue": "psycholog|sciences cognitives",
  "Carrossier, peintre automobile": "construction et amenagement de vehicules|carrosserie",
  "Mécanicien automobile": "materiels agricoles|machines agricoles|technicien motoriste|controle technique|competition|drones|mobilites douces|maintenance des vehicules|motorisations toutes energies|apres vente vehicules|apres vente motocycles",
  "Pilote de ligne de production": "pilotage des procedes|pilotage de procedes|management de la production|management de process|controle pilotage et optimisation des procedes|europlastics",
  "Technicien de maintenance industrielle": "management methodes maintenance|maintenance des installations|ascensoriste|reseaux electriques|oleohydraul|maintenance des systemes",
  "Technicien qualité": "metiers de la mesure|mesures physiques|controle non destructif|caracterisation|qualite|techniques d instrumentation",
  "Soudeur, chaudronnier": "architectures en metal|tuyauterie|chaudronnerie|conception et realisation de carrosseries|forge|emboutissage",
  "Usineur, opérateur commande numérique": "conception des processus de realisation|decoupe et d emboutissage|productique",
  "Automaticien, roboticien": "conception et realisation de systemes automatiques|mecatronique|internet des objets|systemes numeriques industriels|ingenierie des systemes pluritechniques",
  "Électrotechnicien": "electrotechnique|electricite et maitrise de l energie|reseaux electriques|electronique",
  "Technicien aéronautique": "aeronautique",
  "Ingénieur industriel": ING + "|genie industriel|innovation pour l industrie|performance industrielle|management de process",
  "Ingénieur généraliste": ING,
  "Technicien bureau d'études, dessinateur industriel": "conception de produits industriels|microtechniques|assistance technique d ingenieur|conception et industrialisation|maquettes et prototypes|eco conception|conception et production durables|genie mecanique|deust technicien en conception",
  "Technicien matériaux, plasturgie": "europlastics|materiaux|ceramique|innovations textiles|traitement des materiaux|fonderie|forge|composites|plasturgie",
  "Commercial, technico-commercial": "clientele|affaires commerciales|business developpement|relation client|negociation|developpement commercial|charge e? d affaires|attache commercial|chargee? de clientele|assistant commercial|vente a distance|business developer|responsable du developpement|technico commercial",
  "Manager de magasin": "gestionnaire d unite commerciale|etablissement marchand|retail|management commercial operationnel",
  "Chargé de marketing": "strategie de marque|marketing|" + COMM,
  "Commerce international": "import export|commerce international|administration et echanges internationaux|langues etrangeres appliquees|zone import",
  "Créateur d'entreprise": COMM + "|entreprise et association|petite et moyenne structure|l1 gestion|economie et gestion",
  "Acheteur": "achat|" + COMM,
  "Éducateur spécialisé": "educateur specialise|educateur technique specialise|carrieres sociales parcours education specialisee",
  "Moniteur-éducateur": "services et prestations des secteurs sanitaire et social|carrieres sociales|intervention sociale|mediations citoyennes",
  "Accompagnant éducatif et social": "services et prestations des secteurs sanitaire et social|sciences sanitaires et sociales",
  "Aide à domicile": "services au domicile|services et prestations des secteurs sanitaire et social",
  "Assistant de service social": "assistant de service social|carrieres sociales parcours assistance sociale|carrieres sociales",
  "Professeur des écoles": "licence professorat|lpe|sciences de l education|" + PROF,
  "Professeur en collège ou lycée": PROF,
  "Animateur": "animation sociale|animation et gestion des activites|carrieres sociales parcours animation",
  "Coach sportif": "staps|metiers de la forme|encadrement secteur sportif|activites physiques",
  "Éducateur sportif": "staps|encadrement secteur sportif|bpjeps|activites physiques|services sportifs",
  "Professeur d'EPS": "staps",
  "Technicien fibre et télécoms": "reseaux operateurs|reseaux et telecom|infrastructures numeriques|systemes numeriques|reseaux et telecommunications",
  "Développeur de jeux vidéo": "creation numerique|metiers du multimedia|jeu video|" + ING,
  "Développeur web": "realisation d applications|deploiement d applications|developpement systeme et cloud|webmaster|integrateur web|l1 informatique|informatique",
  "Technicien support informatique": "services numeriques aux organisations|parcs informatiques|maintenance et support informatique|infrastructure informatique",
  "Administrateur systèmes et réseaux": "services numeriques aux organisations|systemes reseaux et securite|infrastructure informatique|reseaux et telecom|developpement systeme et cloud",
  "Data analyst, data scientist": "visualisation conception d outils decisionnels|administration gestion et exploitation des donnees|sciences des donnees|cpge mp2i|l1 mathematiques|l1 informatique|statistique",
  "Ingénieur logiciel": ING + "|l1 informatique|technologies de l information",
  "Spécialiste cybersécurité": ING + "|cybersecurite|systemes reseaux et securite|securite informatique",
  "Ingénieur en intelligence artificielle": ING + "|l1 informatique|l1 mathematiques|sciences des donnees",
  "Chef de projet digital": "metiers du multimedia|creation numerique|chef de projet e business|" + COMM,
  "Conducteur de bus ou car": "transport routier de voyageurs",
  "Agent logistique, cariste": "logistique",
  "Exploitant transport": "gestion des transports|transport routier",
  "Responsable logistique, supply chain": "gestion logistique|supply chain|logistique|" + COMM,
  "Pilote de ligne": "pilote de ligne(?! de production)|pilote d avion|aeronautique",
  "Matelot, marin de commerce": "bts maritime",
  "Officier de marine marchande": "marine marchande|officier chef de quart",
  "Mécanicien de marine, électromécanicien naval": "mecatronique navale|electro naval",
  "Architecte naval, ingénieur maritime": ING,
  "Ingénieur éolien en mer (offshore)": ING,
  "Océanographe, biologiste marin": "cpge bcpst|oceanographe|ocean et defis|l1 sciences de la vie|l1 sciences de la terre",
  "Technicien de maintenance éolienne (terre et mer)": "eolien",
  "Moniteur de voile, plongée et sports nautiques": "staps",
  "Apiculteur": "apicult",
  "Céréalier, grandes cultures": "agronomie et cultures durables|grandes cultures|analyse conduite et strategie",
  "Conseiller agricole": "agronomie et cultures durables|analyse conduite et strategie",
  "Ingénieur éolien, énergies renouvelables": ING + "|eolien",
  "Ingénieur nucléaire": ING + "|nucleaire",
  "Ingénieur agroalimentaire": "cpge bcpst|cpge tb|agroalimentaire|ecoles d ingenieurs.*(agro|aliment|polytech)",
  "Ingénieur en génie urbain, ville durable": ING + "|genie urbain|eivp|villes et territoires durables",
  "Ingénieur aéronautique et spatial": ING + "|aeronautique",
  "Ingénieur ferroviaire, automobile, mobilités": ING,
  "Ingénieur en robotique et systèmes embarqués": ING + "|robotique",
  "Ingénieur chimiste, matériaux": ING + "|cpge pcsi|l1 chimie",
  "Ingénieur réseaux et télécoms": ING + "|reseaux et telecom",
  "Ingénieur biomédical": ING + "|biomedical",
  "Cuisinier": "metiers de l hotellerie restauration|management en hotellerie restauration|arts culinaires|cuisine",
  "Serveur, chef de rang": "metiers de l hotellerie restauration|management en hotellerie restauration|metiers du bar",
  "Barman, sommelier": "metiers du bar|sommellerie",
  "Directeur d'hôtel ou de restaurant": "hotellerie restauration|loisirs hebergement restauration|hospitality|hotel",
  "Agriculteur, maraîcher": "agronomie et cultures durables|productions? (vegetales|animales)|produits fermiers|arboriculture|plantes a parfum|methanisation|collecte de grains|analyse conduite et strategie|acse|grandes cultures",
  "Éleveur": "productions animales|elevage|betail|equides|transformation laitiere",
  "Paysagiste": "metiers du vegetal|amenagements paysagers|arboriste|sols sportifs|genie ecologique|paysage",
  "Vétérinaire, auxiliaire vétérinaire": "ecoles veterinaires|veterinaire|cpge bcpst|cpge tb",
  "Technicien environnement, eau": "services a l environnement|mesures et analyses environnementales|gestion et maitrise de l eau|gestion et protection de la nature|environnement et dechets|science du danger|metiers de l eau|technicien de la mer et du littoral|guide nature",
  "Ingénieur environnement, énergie": ING + "|cpge bcpst|optimisation energetique|energetique|renovation energetique|rehabilitation|energie",
  "Installateur photovoltaïque, pompes à chaleur": "fluide energie domotique|services a l energie|renovation energetique|installations energetiques",
  "Moniteur d'équitation": "equitation|jeunes equides",
  "Forestier, bûcheron": "gestion forestiere|foret|arboriste",
  "Agronome, ingénieur agricole": "cpge bcpst|cpge tb|agronomie|genie des equipements agricoles|ecoles d ingenieurs.*(agro|agri|purpan|isara|unilasalle|vetagro|esa |l institut agro)",
  "Viticulteur, œnologue": "viticulture|oenolog|\\bvins?\\b",
  "Couturier, métiers de la mode": "innovations textiles|metiers de la mode|\\bmode\\b",
  "Bijoutier, horloger": "art de la dorure|bijou|horlog",
  "Avocat": DROIT,
  "Juriste d'entreprise": DROIT + "|iae",
  "Notaire, clerc de notaire": "l1 droit|clerc",
  "Greffier, commissaire de justice": "l1 droit|droit",
  "Assistant juridique": "l1 droit|collaborateur juriste|clerc",
  "Magistrat, juge": DROIT,
  "Comptable": "comptabilite et gestion|dcg|l1 gestion|gestion des entreprises et des administrations|economie et gestion",
  "Expert-comptable, auditeur": "comptabilite et gestion|dcg|l1 gestion|" + COMM,
  "Contrôleur de gestion": "l1 gestion|gestion des entreprises et des administrations|" + COMM,
  "Analyste financier": COMM + "|l1 economie|economie et gestion|cupge",
  "Conseiller bancaire": "banque|conseiller clientele|" + COMM,
  "Chargé d'assurance": "assurance|banque",
  "Policier, gendarme": "management operationnel de la securite|l1 droit",
  "Militaire": "option lettres et sciences humaines st cyr|saint cyr|management operationnel de la securite",
  "Officier de l'armée": "st cyr|saint cyr|ecoles d ingenieurs.*(polytechnique|militaire|navale|air)",
  "Agent de sécurité": "management operationnel de la securite",
  "Manager de la sécurité et de la sûreté": "management operationnel de la securite|surete|science du danger",
  "Préventeur HSE": "science du danger|hygiene securite|risques professionnels|qualite hygiene",
  "Sapeur-pompier": "science du danger|management operationnel de la securite",
  "Journaliste": "journalis|information communication|cpge lettres|cpge b l|sciences po\\b|instituts d etudes politiques|science politique",
  "Chargé de communication": "strategie de marque et evenementiel|evenementiel|information communication|communication|" + COMM,
  "Graphiste, designer graphique": "classe preparatoire aux etudes superieures arts|design graphique|dn made|creation numerique|edition|arts appliques|art et design",
  "Photographe": "photograph|metiers de l image|audio visuel opt metiers de l image",
  "Vidéaste, monteur": "audio visuel|audiovisuel|cinema",
  "Technicien du spectacle (son, lumière)": "audio visuel|acoustique|spectacle|techniques du son",
  "Comédien, musicien, danseur": "arts du spectacle|musicologie|theatre|danse|musique|classe preparatoire aux etudes superieures arts",
  "Animateur 2D/3D": "=made animation|dn made animation|animation specialite|animation 2d|animation 3d|cinema d animation|bachelor animation",
  "Designer, architecte d'intérieur": "design|dn made|architecture interieure|classe preparatoire aux etudes superieures arts",
  "Traducteur, interprète": "langues litteratures et civilisations|llcer|langues etrangeres appliquees|sciences du langage|lettres langues",
  "Documentaliste, bibliothécaire": "information communication|ecole nationale des chartes|edition|l1 histoire|l1 lettres",
  "Historien, métiers du patrimoine et de la culture": "l1 histoire|histoire de l art|archeologie|ecole nationale des chartes|etudes culturelles|humanites|theologie|l1 philosophie|cpge lettres|cpge b l|chef de projets culturels",
  "Urbaniste, aménageur du territoire": "geographie et amenagement|genie urbain|villes et territoires durables|developpement et animation de projets territoriaux|amenagement|l1 geographie",
  "Sociologue, chargé d'études": "sciences et societe|l1 sociologie|sciences sociales|anthropologie|sciences cognitives|cpge b l|sciences et humanites|science politique|sociologie",
  "Diplomate, relations internationales": "sciences po\\b|instituts d etudes politiques|etudes europeennes et internationales|administration et echanges internationaux|science politique|langues etrangeres appliquees",
  "Podologue, orthoptiste, audioprothésiste": "pedicure|podolog|orthopt|audioprothes|orthoprothes|orthopediste|podo orthes",
  "Technicien de laboratoire": "pharmacie et cosmetique|analyses de biologie|bioanalyses|biotechnologies|genie biologique|chimie|mesures physiques|laboratoire",
  "Chimiste": "chimie|cpge pcsi|cpge tpc|materiaux et controles physico chimiques|conception des procedes|procedes",
  "Biologiste, chercheur": "sciences de la vie|biologie|cpge bcpst|sciences biomedicales|l1 sciences et technologies",
  "Ingénieur R&D": ING + "|l1 physique|l1 mecanique|ens",
  "Géologue, météorologue": "sciences de la terre|cpge bcpst|geologie|l1 physique",
  "Statisticien": "cpge mpsi|cpge mp2i|l1 mathematiques|sciences des donnees|statistique|cupge mathematique",
  "Assistant de direction": "assistant e de direction|management des fonctions supports|assistant de gestion|support a l action manageriale",
  "Chargé de ressources humaines": "formateur professionnel|insertion professionnelle|consultant en recrutement|gestion des entreprises et des administrations|l1 gestion|ressources humaines|management des fonctions supports",
  "Agent administratif, fonction publique": "assistant de gestion|gestion des organisations|management des fonctions supports",
  "Attaché territorial, cadre de la fonction publique": "l1 droit|sciences po\\b|instituts d etudes politiques|science politique|administration publique|administration economique et sociale|l1 economie",
  "Chargé d'accueil": "accueil|tourisme",
  "Conseiller en voyages, agent de tourisme": "tourisme",
};

const [, , src] = process.argv;
if (!src) { console.error('Usage : node outils/build_parcoursup.js ps.json'); process.exit(1); }
const D = JSON.parse(fs.readFileSync(src, 'utf8'));

const short = tf => {
  const t = nrm(tf);
  if (t.startsWith('cpge')) return 'Prépa';
  if (t.includes('ingenieur')) return "École d'ingénieurs";
  if (t.includes('commerce')) return 'École de commerce';
  if (t.startsWith('bts')) return 'BTS';
  if (t.startsWith('but')) return 'BUT';
  if (t.includes('licence professionnelle')) return 'Licence pro';
  if (t.startsWith('licence') || t.includes('lpe')) return 'Licence';
  if (t.includes('sante')) return 'Santé';
  if (t.includes('sciences po')) return 'Sciences Po';
  if (t.includes('art')) return 'Art & design';
  if (t.includes('sport')) return 'Sport';
  if (t.includes('travail social')) return 'Social';
  if (t.includes('c m i')) return 'CMI';
  if (t.includes('preparatoires')) return 'Année prépa';
  return tf.split(' - ')[0];
};

const E = [], Ek = new Map(), L = [], Lk = new Map(), T = [], Tk = new Map(), R = [], recs = [];
for (const r of D) {
  const g = r.etab_gps; if (!g) continue;
  const ek = (r.etab_uai || '') + '|' + r.etab_nom;
  if (!Ek.has(ek)) { Ek.set(ek, E.length); E.push([r.etab_nom, r.commune || '', +g.lat.toFixed(4), +g.lon.toFixed(4)]); }
  const tf = (r.tf || [''])[0], nm = ((r.nm || r.fl || [''])[0]).replace(/\s*-\s*en apprentissage\s*$/i, '');
  if (!Lk.has(nm)) { Lk.set(nm, L.length); L.push(nm); }
  const ty = short(tf);
  if (!Tk.has(ty)) { Tk.set(ty, T.length); T.push(ty); }
  const app = (r.app || []).some(a => /apprentissage/i.test(a)) ? 1 : 0;
  R.push([Ek.get(ek), Lk.get(nm), app, Tk.get(ty), +r.gta || 0].join('.'));
  const ing = /ingenieur|commerce/.test(nrm(tf)) ? ' ' + nrm(r.etab_nom) : '';
  recs.push(nrm(tf) + ' ' + nrm((r.fl || [''])[0]) + ' ' + nrm(nm) + ing);
}

const P = {}, used = new Set(), empty = [];
for (const j of J) {
  const x = PSX[j[0]] || '';
  const re = new RegExp(x.startsWith('=') ? x.slice(1) : [j[7], x].filter(Boolean).join('|'));
  const m = [];
  recs.forEach((t, i) => { if (re.test(t)) { m.push(i); used.add(i); } });
  if (m.length) P[j[0]] = m; else empty.push(j[0]);
}
// listes d'indices en écarts (plus léger)
const delta = a => a.map((v, i) => i ? v - a[i - 1] : v);
for (const k in P) P[k] = delta(P[k]);

const out = { E, L, T, R: R.join(' '), P, annee: 2026 };
fs.writeFileSync(path.join(SITE, 'parcoursup.json'), JSON.stringify(out));
console.log('formations', R.length, 'établissements', E.length, 'intitulés', L.length);
console.log('formations reliées à au moins un métier', used.size, '/', R.length);
console.log('métiers sans formation Parcoursup', empty.length, ':', empty.join(' / '));
const orph = {}; recs.forEach((t, i) => { if (!used.has(i)) { const k = L[+R[i].split('.')[1]]; orph[k] = (orph[k] || 0) + 1; } });
console.log(Object.entries(orph).sort((a, b) => b[1] - a[1]).slice(0, 40).map(x => x[1] + ' ' + x[0]).join('\n'));
