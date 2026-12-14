// PARCOURS « GRANDES ÉCOLES » : commerce, finance, conseil — tu peux modifier les textes et les chiffres ici.
//
// SALAIRES : ordres de grandeur, en euros BRUTS, à Paris, hors bonus (sauf mention), à partir
// d'études de rémunération publiques (Apec, cabinets de recrutement, enquêtes d'insertion des écoles).
// Ce ne sont pas des chiffres officiels : en région, compte souvent 10 à 20 % de moins.
//   st = gratification de stage de fin d'études, par mois
//   jr = 1er emploi, par an (k€)      x5 = après ~5 ans (k€)      sr = poste senior / direction (k€)
//   h  = heures par semaine (typique en début de carrière)        v = équilibre vie perso (1 faible, 3 bon)

// Familles de métiers
const GEF={
  CF:["Finance d'entreprise","Banque d'affaires, fusions-acquisitions, fonds d'investissement."],
  MKTS:["Finance de marché","Trading, gestion d'actifs, banque privée, quant."],
  CONS:["Conseil","Conseiller les dirigeants sur leur stratégie et leurs transformations."],
  AUD:["Audit & gestion","Audit, contrôle de gestion, direction financière."],
  MKG:["Marketing & luxe","Marques, produits, communication, luxe."],
  SALES:["Business & vente","Développer le chiffre d'affaires, négocier, gérer de gros clients."],
  TECH:["Tech & produit","Produit, data et croissance dans la tech."],
  ENT:["Entrepreneuriat","Créer ou faire grandir une entreprise."],
  OPS:["Opérations & achats","Supply chain, achats, logistique."],
  RH:["Ressources humaines","Recruter, former, faire grandir les talents."],
  IMP:["Impact & public","Finance durable, ONG, institutions publiques et internationales."]
};
const GEFAM={Finance:["CF","MKTS"],Conseil:["CONS"],Audit:["AUD"],Marketing:["MKG"],Business:["SALES","ENT"],Tech:["TECH"],Autres:["OPS","RH","IMP"]};

// [nom, famille, [M,A,O,R,C], description, {st,jr,x5,sr,h,v,b:bonus}, accès conseillé]
const GEJ=[
["Analyste M&A (banque d'affaires)","CF",[0,3,2,2,0],"Conseiller des entreprises qui en rachètent d'autres : valorisation, négociation, dossiers.",{st:2500,jr:65,x5:110,sr:250,h:70,v:1,b:"+ bonus de 30 à 80 %"},"Grande école de commerce (souvent après prépa ECG) ou école d'ingénieurs + master finance"],
["Analyste private equity","CF",[0,3,2,2,0],"Investir dans des entreprises non cotées, les aider à grandir, puis les revendre.",{st:2300,jr:70,x5:125,sr:250,h:65,v:1,b:"+ bonus et intéressement (carried)"},"Top école de commerce, souvent après 2 ans en M&A ou en conseil"],
["Analyste venture capital","CF",[0,3,1,3,1],"Repérer et financer les start-ups les plus prometteuses.",{st:1500,jr:50,x5:85,sr:150,h:50,v:2,b:"+ bonus selon le fonds"},"École de commerce ou d'ingénieurs, goût pour la tech"],
["Chargé d'affaires financement","CF",[0,3,2,2,0],"Monter les prêts des entreprises et des grands projets (énergie, immobilier…).",{st:1800,jr:52,x5:80,sr:130,h:50,v:2,b:"+ bonus 10 à 30 %"},"École de commerce ou master finance (Dauphine, IAE…)"],
["Trader, sales (salle de marché)","MKTS",[0,3,1,2,0],"Acheter et vendre actions, taux ou devises pour une banque et ses clients.",{st:2500,jr:65,x5:110,sr:200,h:55,v:1,b:"+ bonus très variable"},"Grande école de commerce ou d'ingénieurs, très bon niveau en maths"],
["Analyste quantitatif (quant)","MKTS",[0,3,1,0,1],"Créer des modèles mathématiques pour prévoir les marchés et gérer les risques.",{st:2500,jr:70,x5:110,sr:200,h:55,v:2,b:"+ bonus"},"École d'ingénieurs ou master de maths financières (maths approfondies indispensables)"],
["Gérant, analyste gestion d'actifs","MKTS",[0,3,1,1,0],"Choisir où placer l'argent de fonds d'investissement et d'épargnants.",{st:1600,jr:50,x5:80,sr:140,h:48,v:2,b:"+ bonus 10 à 40 %"},"École de commerce ou master finance, certification CFA appréciée"],
["Banquier privé, gestionnaire de patrimoine","MKTS",[0,2,1,3,0],"Gérer la fortune de clients aisés : placements, impôts, transmission.",{st:1300,jr:42,x5:65,sr:120,h:45,v:2,b:"+ variable sur objectifs"},"École de commerce, master gestion de patrimoine"],
["Consultant en stratégie","CONS",[0,3,2,2,1],"Aider les dirigeants de grands groupes à prendre leurs décisions les plus importantes.",{st:2300,jr:60,x5:110,sr:250,h:60,v:1,b:"+ bonus 10 à 20 %"},"Top 3 école de commerce ou grande école d'ingénieurs"],
["Consultant en management","CONS",[0,2,3,3,1],"Accompagner les entreprises qui changent d'organisation, d'outils ou de méthodes.",{st:1700,jr:45,x5:65,sr:110,h:50,v:2,b:"+ petit bonus"},"École de commerce ou d'ingénieurs, IAE"],
["Consultant transaction services","CONS",[0,3,2,2,0],"Vérifier les chiffres d'une entreprise avant qu'elle soit rachetée.",{st:1800,jr:47,x5:75,sr:130,h:55,v:1,b:"+ bonus"},"École de commerce, souvent après l'audit"],
["Auditeur financier (Big 4)","AUD",[0,3,3,2,0],"Contrôler les comptes des entreprises et s'assurer qu'ils sont justes.",{st:1600,jr:40,x5:58,sr:110,h:50,v:2,b:"+ heures sup en période chargée"},"École de commerce ou DCG/DSCG, voie royale vers expert-comptable"],
["Contrôleur de gestion","AUD",[0,3,3,1,0],"Suivre les budgets et la rentabilité, alerter la direction.",{st:1400,jr:40,x5:52,sr:85,h:42,v:3,b:"+ petit variable"},"École de commerce, IAE, master CCA"],
["Trésorier, finance d'entreprise","AUD",[0,3,2,1,0],"Gérer l'argent d'un groupe : liquidités, financements, risques de change.",{st:1400,jr:42,x5:58,sr:95,h:42,v:3,b:"+ variable"},"École de commerce ou master finance d'entreprise"],
["Directeur administratif et financier","AUD",[0,3,3,2,0],"Diriger toute la finance d'une entreprise. Un poste qu'on atteint après 10 à 15 ans.",{st:1400,jr:42,x5:65,sr:150,h:50,v:2,b:"+ bonus 15 à 30 %"},"Audit, contrôle de gestion ou banque, puis évolution"],
["Chef de produit marketing","MKG",[0,2,2,2,3],"Faire vivre une marque de grande consommation : nouveaux produits, prix, pubs.",{st:1300,jr:42,x5:60,sr:95,h:45,v:2,b:"+ variable 5 à 15 %"},"École de commerce, spécialisation marketing"],
["Chef de projet marketing luxe","MKG",[0,1,2,2,3],"Lancer des collections, des parfums ou des événements pour une maison de luxe.",{st:1300,jr:40,x5:58,sr:100,h:45,v:2,b:"+ variable"},"École de commerce, masters spécialisés luxe, langues indispensables"],
["Responsable communication, influence","MKG",[0,1,2,3,3],"Construire l'image d'une marque : réseaux sociaux, presse, créateurs de contenu.",{st:1100,jr:36,x5:48,sr:80,h:42,v:2,b:""},"École de commerce, Celsa, Sciences Po"],
["Business developer (start-up tech)","SALES",[0,1,2,3,1],"Trouver de nouveaux clients et signer des contrats pour une start-up.",{st:1300,jr:45,x5:75,sr:120,h:45,v:2,b:"dont 20 à 40 % de variable"},"École de commerce (bachelor ou grande école)"],
["Key account manager (grands comptes)","SALES",[0,1,2,3,0],"Gérer la relation avec les plus gros clients d'une entreprise.",{st:1200,jr:40,x5:58,sr:90,h:45,v:2,b:"+ variable sur objectifs"},"École de commerce, bachelor business"],
["Product manager","TECH",[0,3,2,2,2],"Décider ce que l'équipe tech construit dans une appli et pourquoi.",{st:1600,jr:48,x5:75,sr:120,h:45,v:2,b:"+ actions de la start-up parfois"},"École de commerce ou d'ingénieurs, double diplôme apprécié"],
["Data analyst, business analyst","TECH",[0,3,2,1,0],"Faire parler les données pour aider l'entreprise à décider.",{st:1500,jr:45,x5:65,sr:95,h:42,v:3,b:""},"École de commerce avec majeure data, ou d'ingénieurs"],
["Growth marketer","TECH",[0,2,1,1,3],"Faire grandir le nombre d'utilisateurs avec des tests, des pubs et des données.",{st:1300,jr:42,x5:62,sr:100,h:45,v:2,b:""},"École de commerce, autodidactes bienvenus"],
["Fondateur de start-up","ENT",[1,2,3,3,3],"Créer ta propre entreprise. Le salaire est très incertain au début.",{st:0,jr:0,x5:0,sr:0,h:60,v:1,b:"très variable : de 0 € à beaucoup"},"Incubateurs des écoles (HEC, ESSEC, emlyon…), ou sans diplôme"],
["Chief of staff, bras droit de dirigeant","ENT",[0,2,3,3,1],"Aider un dirigeant à piloter tous les projets de l'entreprise.",{st:1500,jr:50,x5:80,sr:130,h:55,v:1,b:"+ bonus"},"Grande école, souvent après le conseil"],
["Acheteur, responsable supply chain","OPS",[1,2,3,2,0],"Négocier avec les fournisseurs et faire arriver les produits à temps.",{st:1300,jr:40,x5:55,sr:90,h:42,v:3,b:"+ variable"},"École de commerce ou d'ingénieurs, BUT puis master"],
["Chargé de ressources humaines","RH",[0,1,2,3,1],"Recruter, former, accompagner les salariés.",{st:1200,jr:37,x5:50,sr:90,h:40,v:3,b:""},"École de commerce, master RH, IAE"],
["Analyste ESG, finance durable","IMP",[0,3,1,2,1],"Mesurer l'impact climat et social des entreprises où l'on investit.",{st:1500,jr:45,x5:65,sr:100,h:45,v:2,b:"+ bonus selon la banque"},"École de commerce ou d'ingénieurs, spécialisation finance durable"],
["Chargé de mission secteur public, ONG","IMP",[0,2,2,3,1],"Piloter des projets pour une institution, une collectivité ou une ONG.",{st:1000,jr:35,x5:48,sr:75,h:40,v:3,b:""},"Sciences Po, école de commerce, concours de la fonction publique"]
];

// Questions du parcours « Grandes écoles » (mêmes règles que questions.js).
// Points : familles ci-dessus, traits M A O R C, et :
//   SAL priorité au salaire · VIE équilibre de vie · INTL international · MATH niveau en maths
//   PREPA prépa ECG/ECT · PB école post-bac · UNI université/IAE · ALT alternance
QB.push(
{s:"Tes cours",modes:"ge",multi:true,q:"Les matières que tu préfères",o:[
["Mathématiques",{MATH:2,CF:1,MKTS:2,A:1}],["SES, économie",{CONS:1,MKTS:1,IMP:1,A:1}],["Histoire-géo, géopolitique",{CONS:1,IMP:2,INTL:1}],["Langues étrangères",{INTL:2,SALES:1,MKG:1}],["Français, philo",{MKG:1,CONS:1,C:1}],["Informatique, NSI",{TECH:2,MKTS:1,A:1}],["Arts, design",{MKG:2,C:2}],["Management, gestion (STMG)",{AUD:1,OPS:1,SALES:1,O:1}]]},
{s:"Tes cours",modes:"ge",q:"Ton niveau en maths",o:[
["Très à l'aise : spé maths et maths expertes",{MATH:3,MKTS:1}],["Bon niveau en spé maths",{MATH:2}],["Maths complémentaires, ou je me débrouille",{MATH:1}],["J'ai arrêté les maths",{MKG:1,RH:1}]]},
{s:"Tes cours",modes:"ge",multi:true,q:"En économie, qu'est-ce qui t'intéresse le plus ?",o:[
["Comment marchent la Bourse et les marchés",{MKTS:3}],["Comment une entreprise gagne de l'argent",{CF:2,AUD:1,CONS:1}],["Comment on lance un produit, une marque",{MKG:3}],["Comment réduire les inégalités, sauver le climat",{IMP:3}],["Comment les start-ups deviennent géantes",{ENT:2,TECH:1}],["Rien de tout ça en particulier",{}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Dans l'actu, tu cliques sur…",o:[
["Un rachat d'entreprise, une levée de fonds",{CF:2,ENT:1}],["La Bourse, les taux, les cryptos",{MKTS:3}],["Une nouvelle pub, une campagne qui buzze",{MKG:2}],["Une nouvelle appli, l'IA",{TECH:2}],["La géopolitique, le climat",{IMP:2,INTL:1}],["Les grèves, l'emploi, le travail",{RH:2}],["La stratégie des grands patrons",{CONS:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"La mission qui te ferait vibrer",o:[
["Conseiller un PDG sur sa stratégie",{CONS:3}],["Boucler le rachat d'une entreprise à 1 milliard",{CF:3}],["Prendre des décisions en quelques secondes sur les marchés",{MKTS:3}],["Créer la pub dont tout le monde parle",{MKG:3}],["Signer un énorme contrat",{SALES:3}],["Construire une appli utilisée par des millions de gens",{TECH:3}],["Créer ta propre boîte",{ENT:3}],["Faire tourner une chaîne de production parfaitement",{OPS:3}],["Recruter et faire grandir une équipe",{RH:3}],["Financer la transition écologique",{IMP:3}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Les secteurs qui t'attirent",o:[
["Banque, fonds d'investissement",{CF:2,MKTS:2}],["Luxe, mode, beauté",{MKG:3}],["Sport, médias, divertissement",{MKG:2,SALES:1}],["Tech, start-ups",{TECH:2,ENT:1}],["Industrie, énergie, automobile",{OPS:2,CONS:1}],["Cabinets de conseil",{CONS:2}],["Santé, pharma",{MKG:1,OPS:1}],["Public, ONG, international",{IMP:3}]]},
{s:"Tes envies",modes:"ge",q:"L'entreprise de tes rêves ressemble à…",o:[
["Une grande banque d'affaires",{CF:2,MKTS:2,SAL:1}],["Un cabinet de conseil en stratégie",{CONS:3}],["Une maison de luxe",{MKG:3}],["Une start-up qui grandit vite",{TECH:2,ENT:2}],["Un grand groupe industriel",{OPS:2,AUD:1}],["Une ONG ou une institution internationale",{IMP:3}],["Ma propre entreprise",{ENT:3}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Ce que tu fais pendant ton temps libre",o:[
["Suivre la Bourse, investir (même en démo)",{MKTS:2,CF:1}],["Jeux de stratégie, échecs, poker",{MKTS:1,CF:1,A:1}],["Débats, éloquence, simulations de l'ONU",{CONS:2,SALES:1,R:1}],["Organiser des soirées, des événements",{SALES:1,MKG:1,O:2}],["Créer du contenu sur les réseaux",{MKG:2,C:1}],["Coder, bidouiller sur l'ordi",{TECH:2}],["Sport en compétition",{SALES:1,O:1}],["Bénévolat, associations",{IMP:2,RH:1}],["Revendre des trucs, petit business",{ENT:2,SALES:2}]]},
{s:"Tes envies",modes:"ge",q:"Lancer ton propre business ?",o:[
["Je l'ai déjà fait",{ENT:3}],["J'aimerais bien",{ENT:2}],["Peut-être un jour",{ENT:1}],["Non, pas pour moi",{}]]},
{s:"Ton style",modes:"ge",q:"Tu préfères passer ta journée à…",o:[
["Travailler des chiffres dans Excel",{A:2,AUD:1,CF:1}],["Convaincre des gens",{R:2,SALES:2}],["Imaginer des idées",{C:2,MKG:1}],["Organiser et planifier",{O:2,OPS:1}]]},
{s:"Ton style",modes:"ge",q:"La pression, pour toi…",o:[
["J'adore l'adrénaline",{MKTS:2,CF:1,VIE:-1}],["Je la gère bien",{CF:1,CONS:1}],["Je préfère un rythme régulier",{VIE:1,AUD:1}],["Ça me bloque",{VIE:2}]]},
{s:"Ton style",modes:"ge",q:"Face au risque, tu es plutôt…",o:[
["Tout miser sur une idée",{ENT:2,MKTS:1}],["Risques calculés",{CF:1,CONS:1,MKTS:1}],["La sécurité avant tout",{AUD:1,VIE:1}]]},
{s:"Ton style",modes:"ge",multi:true,max:3,q:"Tes trois plus grandes qualités",o:[
["Rigueur",{AUD:2,A:1}],["Aisance à l'oral",{SALES:2,CONS:1,R:1}],["Créativité",{MKG:2,C:2}],["Logique, sens des chiffres",{MKTS:2,CF:1,A:2}],["Leadership",{ENT:1,CONS:1,O:1}],["Empathie, écoute",{RH:2,R:1}],["Résistance au stress",{CF:2,MKTS:1}],["Curiosité pour la tech",{TECH:2}],["Sens du concret",{OPS:2,M:1}]]},
{s:"Ton style",modes:"ge",q:"Faire une présentation PowerPoint parfaite pour un patron…",o:[
["J'adore",{CONS:2,CF:1}],["Ça me va",{CONS:1}],["Bof, je préfère agir",{OPS:1,SALES:1}]]},
{s:"Ton style",modes:"ge",q:"Négocier un prix, tu…",o:[
["Adores",{SALES:2,CF:1,R:1}],["Te débrouilles",{SALES:1}],["Évites",{AUD:1,TECH:1}]]},
{s:"Ton style",modes:"ge",q:"Dans un travail de groupe, tu es…",o:[
["Le leader",{O:2,ENT:1}],["Celui qui fait les calculs",{A:2,CF:1}],["Celui qui présente",{R:2,SALES:1}],["Celui qui fait le visuel",{C:2,MKG:1}]]},
{s:"Ton style",modes:"ge",q:"Tu préfères travailler…",o:[
["Pour des clients différents (conseil, banque, audit)",{CONS:1,CF:1,SALES:1,AUD:1}],["Pour une seule entreprise, en interne",{MKG:1,OPS:1,RH:1,TECH:1}],["Peu importe",{}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Ce que tu aimes dans un travail",o:[
["Creuser un dossier en profondeur",{CF:1,A:1}],["Changer de sujet souvent",{CONS:2}],["Voir le résultat concret",{OPS:1,MKG:1}],["Rencontrer beaucoup de monde",{SALES:2,RH:1}],["Apprendre des outils tech",{TECH:2}]]},
{s:"Ta vie",modes:"ge",q:"Le salaire, pour toi, c'est…",o:[
["La priorité numéro un",{SAL:3}],["Important",{SAL:2}],["Un salaire correct me suffit",{SAL:1,VIE:1}],["Pas une priorité",{IMP:1,VIE:1}]]},
{s:"Ta vie",modes:"ge",q:"Tes horaires au début de ta carrière",o:[
["70 h par semaine, si ça paie et que ça me fait progresser",{CF:2,SAL:1,VIE:-1}],["Autour de 50 h, ça va",{VIE:1}],["40 à 45 h maximum",{VIE:2}],["Je veux absolument du temps pour moi",{VIE:3}]]},
{s:"Ta vie",modes:"ge",q:"Où te vois-tu vivre ?",o:[
["Paris",{CF:1,MKTS:1}],["Londres ou à l'étranger",{INTL:3,MKTS:1}],["Une grande ville en région",{VIE:1}],["Peu importe",{}]]},
{s:"Ta vie",modes:"ge",q:"Travailler en anglais tous les jours ?",o:[
["Oui, j'adore",{INTL:2}],["Pourquoi pas",{INTL:1}],["Je préfère le français",{}]]},
{s:"Ta vie",modes:"ge",q:"Que ton travail ait un impact positif sur la société",o:[
["C'est essentiel",{IMP:3,SAL:-1}],["C'est important",{IMP:1}],["Ce n'est pas ma priorité",{SAL:1}]]},
{s:"Ta vie",modes:"ge",q:"Ce qui compte le plus dans une entreprise",o:[
["Le prestige du nom",{CF:1,CONS:1,SAL:1}],["L'ambiance",{VIE:1,RH:1}],["La liberté",{ENT:2}],["La stabilité",{AUD:1,VIE:1}]]},
{s:"Ta vie",modes:"ge",q:"Voyager pour le travail",o:[
["Souvent, j'adore",{CONS:2,SALES:1,INTL:1}],["De temps en temps",{}],["Le moins possible",{VIE:1}]]},
{s:"Ton parcours",modes:"ge",q:"Tu es en…",o:[
["Seconde",{}],["Première",{}],["Terminale",{}],["Déjà dans le supérieur (prépa, licence, BUT…)",{UNI:1}]]},
{s:"Ton parcours",modes:"ge",multi:true,q:"Tes spécialités (ou celles qui te tentent)",o:[
["Maths",{MATH:1}],["SES",{CONS:1,MKTS:1}],["HGGSP",{IMP:1,INTL:1}],["NSI",{TECH:1}],["Langues (LLCER, AMC)",{INTL:1}],["Physique-chimie, SVT",{MATH:1,OPS:1}],["Filière STMG",{PB:1,AUD:1,SALES:1}],["Autre",{}]]},
{s:"Ton parcours",modes:"ge",q:"Deux ans de prépa ECG pour viser HEC, ESSEC, ESCP, emlyon ou EDHEC ?",h:"La prépa est publique, gratuite, et prépare aux concours des meilleures écoles.",o:[
["Oui, ça me motive",{PREPA:3}],["Peut-être",{PREPA:1}],["Plutôt une école de commerce directement après le bac",{PB:2}],["Plutôt la fac (éco-gestion, Dauphine, IAE)",{UNI:2}]]},
{s:"Ton parcours",modes:"ge",q:"Ton niveau scolaire",o:[
["Parmi les meilleurs de ma classe",{PREPA:1}],["Bon élève",{}],["Moyen, mais motivé",{PB:1,ALT:1}],["En train de remonter",{PB:1}]]},
{s:"Ton parcours",modes:"ge",q:"Les écoles de commerce coûtent souvent 10 000 à 20 000 € par an. Pour toi…",o:[
["C'est envisageable",{PB:1}],["Avec un prêt étudiant ou de l'alternance",{ALT:2}],["Il me faut une voie gratuite ou peu chère",{UNI:2,PREPA:1}]]},
{s:"Ton parcours",modes:"ge",q:"Étudier en alternance (payé, et l'entreprise paie l'école) ?",o:[
["Oui, c'est ce que je veux",{ALT:3}],["Pourquoi pas",{ALT:1}],["Non",{}]]},
{s:"Ton parcours",modes:"ge",q:"Combien d'années d'études après le bac ?",o:[
["3 ans (bachelor)",{PB:1}],["5 ans (master, grande école)",{PREPA:1}],["Plus si nécessaire",{PREPA:1,MATH:1}]]},
{s:"Ton parcours",modes:"ge",multi:true,q:"Ce qui te freine dans les grandes écoles",o:[
["Le prix",{UNI:1,ALT:1}],["La prépa et les concours",{PB:1}],["L'ambiance élitiste",{UNI:1}],["Partir loin de chez moi",{}],["Rien",{}]]}
);

// Mot-clé utilisé pour chercher les offres de stage / alternance de chaque métier (LinkedIn, Indeed…)
const GEKW={
"Analyste M&A (banque d'affaires)":"M&A","Analyste private equity":"private equity","Analyste venture capital":"venture capital",
"Chargé d'affaires financement":"financement structuré","Trader, sales (salle de marché)":"sales trading","Analyste quantitatif (quant)":"analyste quantitatif",
"Gérant, analyste gestion d'actifs":"gestion d'actifs","Banquier privé, gestionnaire de patrimoine":"banque privée","Consultant en stratégie":"consultant stratégie",
"Consultant en management":"consultant management","Consultant transaction services":"transaction services","Auditeur financier (Big 4)":"audit financier",
"Contrôleur de gestion":"contrôle de gestion","Trésorier, finance d'entreprise":"trésorerie","Directeur administratif et financier":"finance d'entreprise",
"Chef de produit marketing":"chef de produit marketing","Chef de projet marketing luxe":"marketing luxe","Responsable communication, influence":"communication influence",
"Business developer (start-up tech)":"business developer","Key account manager (grands comptes)":"key account manager","Product manager":"product manager",
"Data analyst, business analyst":"data analyst","Growth marketer":"growth marketing","Chief of staff, bras droit de dirigeant":"chief of staff",
"Acheteur, responsable supply chain":"supply chain","Chargé de ressources humaines":"ressources humaines","Analyste ESG, finance durable":"ESG",
"Chargé de mission secteur public, ONG":"chargé de mission"};
