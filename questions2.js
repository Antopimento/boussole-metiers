// DEUXIÈME SÉRIE DE QUESTIONS (« série B ») — mêmes règles que questions.js et grandes_ecoles.js.
// À chaque test, le site mélange les deux séries : pour chaque partie, il tire au hasard autant de
// questions qu'il y en a dans la première série, parmi les deux séries réunies, puis mélange l'ordre.
// Quelques questions essentielles sont toujours posées (liste FIXES dans index.html).
// Ton : celui d'un conseiller d'orientation bienveillant, pour un élève qui ne connaît pas forcément
// les métiers ni les diplômes. Points : secteurs (S), traits M A O R C, L (niveau d'études), ALT, PREPA.
QB.push(...[
// ---------- Tes matières (stage, après le bac) ----------
{s:"Tes matières",modes:"st pb",multi:true,q:"Le cours où le temps passe le plus vite",o:[
["Mathématiques",{A:2,SCI:1}],["Physique-chimie",{SCI:2,IND:1,A:1}],["SVT, biologie",{SAN:1,ENV:1,SCI:1}],["Français",{MED:1,C:1}],["Histoire-géographie",{DRO:1,MED:1,ADM:1}],["Langues vivantes",{HOT:1,COM:1}],["SES, économie",{FIN:1,COM:1,A:1}],["Technologie, sciences de l'ingénieur",{IND:2,M:1}],["Informatique, NSI",{NUM:2,A:1}],["Arts, musique",{ART:1,MED:1,C:2}],["EPS",{SPO:2,M:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Quand un prof te félicite, c'est le plus souvent pour…",o:[
["Ta rigueur, ton travail soigné",{A:1,O:1,FIN:1}],["Tes idées originales",{C:2}],["Ta participation à l'oral",{R:2,COM:1}],["L'aide que tu apportes aux autres",{R:1,SOC:1,SAN:1}],["Ton habileté en TP ou en atelier",{M:2,IND:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Un sujet d'exposé que tu choisirais avec plaisir",o:[
["Comment marche une voiture électrique ou une fusée",{IND:2,SCI:1}],["Le cerveau et les émotions",{SAN:1,SCI:1,SOC:1}],["Les réseaux sociaux et l'intelligence artificielle",{NUM:2,MED:1}],["Un procès célèbre",{DRO:3}],["Le changement climatique",{ENV:2,SCI:1}],["Le succès d'une grande marque",{COM:2,FIN:1}],["Un artiste ou un film que tu aimes",{ART:1,MED:2,C:1}],["Un grand sportif",{SPO:2}],["La cuisine d'un pays",{HOT:2}],["Les océans ou les éoliennes en mer",{MER:2,ENV:1}],["Comment un avion ou un train arrive à l'heure",{TRA:2}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Les maths, pour toi, ça sert surtout à…",o:[
["Comprendre comment le monde fonctionne",{A:2,SCI:2}],["Gérer l'argent, les budgets",{FIN:2,A:1}],["Mesurer, construire, fabriquer",{M:1,BTP:1,IND:1}],["Pas grand-chose pour l'instant",{R:1,C:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Si tu avais 2 heures de cours en plus par semaine, tu choisirais…",o:[
["Plus d'expériences en labo",{SCI:2,SAN:1}],["Un atelier de fabrication",{IND:1,ART:1,M:2}],["Des débats, de l'éloquence",{DRO:2,R:1}],["De la programmation",{NUM:2}],["Du sport",{SPO:2}],["Du théâtre ou de la musique",{ART:1,MED:1,C:1}],["De la gestion d'entreprise",{FIN:1,COM:1,ADM:1}],["Des langues et des échanges à l'étranger",{HOT:1,COM:1}]]},
{s:"Tes matières",modes:"st pb",q:"Écrire (rédactions, dissertations), pour toi…",o:[
["J'adore, je pourrais écrire des pages",{MED:2,DRO:1,C:1}],["Ça va, sans plus",{}],["Je préfère les schémas et les calculs",{A:1,SCI:1}],["Je préfère montrer en faisant",{M:2}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"En TP de sciences, tu es celui ou celle qui…",o:[
["Manipule le matériel",{M:2,SCI:1}],["Note les mesures et fait les calculs",{A:2}],["Explique aux autres",{R:1,SOC:1}],["Se demande toujours pourquoi",{SCI:2,A:1}]]},
// ---------- Tes loisirs ----------
{s:"Tes loisirs",multi:true,q:"Une sortie qui te ferait vraiment plaisir",o:[
["Un match ou une compétition",{SPO:2}],["Un musée, une exposition",{ART:1,MED:1}],["Un salon de l'auto, du jeu vidéo ou de la tech",{NUM:1,IND:1}],["Un concert, un festival",{MED:1,ART:1,HOT:1}],["Une rando, une ferme, un zoo",{ENV:2}],["Un escape game",{A:1,SCI:1}],["La visite d'un chantier ou d'une usine",{BTP:1,IND:1}],["Un bon restaurant",{HOT:2}],["Une sortie en mer, un aquarium",{MER:2}],["Un aérodrome, un musée des trains",{TRA:2,IND:1}]]},
{s:"Tes loisirs",multi:true,q:"Les applis que tu ouvres le plus sur ton téléphone",o:[
["Messagerie, réseaux sociaux",{R:1,MED:1}],["Jeux",{NUM:1}],["Montage photo ou vidéo",{MED:2,C:1}],["Sport, course à pied",{SPO:1}],["Bourse, cryptos, budget",{FIN:2}],["Apprendre une langue",{HOT:1}],["Actualités",{DRO:1,MED:1}],["Musique",{ART:1}]]},
{s:"Tes loisirs",multi:true,q:"Les professionnels que tu aimerais suivre pendant une journée",o:[
["Une chirurgienne",{SAN:3}],["Un pilote d'avion",{TRA:3}],["Un chef cuisinier",{HOT:3}],["Une avocate",{DRO:3}],["Un ingénieur sur un chantier géant",{BTP:2,IND:1}],["Une développeuse de jeux vidéo",{NUM:3}],["Un journaliste",{MED:3}],["Une directrice d'entreprise",{COM:1,FIN:1,ADM:1,O:1}],["Un vétérinaire",{ENV:2,SAN:1}],["Une pompière",{SEC:3}],["Un marin-pêcheur ou une ostréicultrice",{MER:3}],["Une ingénieure en aéronautique",{IND:3}],["Un apiculteur ou une agricultrice",{ENV:3}]]},
{s:"Tes loisirs",multi:true,q:"Tes séries et films préférés parlent souvent de…",o:[
["Hôpital, médecine",{SAN:2}],["Enquêtes policières",{SEC:2,DRO:1}],["Procès, avocats",{DRO:2}],["Science-fiction",{SCI:1,NUM:1}],["Concours de cuisine",{HOT:2}],["Sport",{SPO:2}],["Business, argent",{FIN:1,COM:1}],["Histoires vraies, documentaires",{MED:1,SCI:1}]]},
{s:"Tes loisirs",multi:true,q:"Pendant les vacances, pour gagner un peu d'argent, tu choisirais…",o:[
["Garder des enfants",{SOC:2}],["Aider dans un magasin",{COM:2}],["Travailler dans un camping ou un restaurant",{HOT:2}],["Aider un artisan",{ART:1,BTP:1,M:1}],["La cueillette, une ferme",{ENV:2,M:1}],["Donner des cours particuliers",{SOC:1,A:1}],["Trier des huîtres, aider sur un port",{MER:2}],["Préparer des commandes, livrer",{TRA:2}]]},
{s:"Tes loisirs",multi:true,q:"Ce que tu sais déjà bien faire",o:[
["Réparer un vélo, un objet",{M:2,IND:1}],["Cuisiner pour plusieurs personnes",{HOT:2}],["Monter une vidéo",{MED:2}],["Consoler un ami",{R:2,SOC:1}],["Gérer ton argent de poche",{FIN:2,O:1}],["Organiser une sortie",{O:2,HOT:1}],["Coder un petit programme",{NUM:2}],["Dessiner",{ART:2,C:1}]]},
{s:"Tes loisirs",multi:true,q:"Ton dimanche pluvieux idéal",o:[
["Construire, bricoler",{M:2,IND:1}],["Lire, regarder des documentaires",{SCI:1,A:1}],["Jouer en ligne avec des amis",{NUM:1,R:1}],["Cuisiner",{HOT:2}],["Écrire, dessiner, faire de la musique",{ART:1,C:2}],["Regarder du sport",{SPO:1}]]},
{s:"Tes loisirs",q:"Les animaux, dans ta vie…",o:[
["J'en ai et je m'en occupe beaucoup",{ENV:3}],["J'aime bien",{ENV:1}],["Pas spécialement",{}]]},
{s:"Tes loisirs",multi:true,q:"Dans ta ville, ce que tu aimerais améliorer",o:[
["La saleté, la pollution",{ENV:2}],["La sécurité",{SEC:2}],["Les transports",{TRA:2}],["Le manque d'activités pour les jeunes",{SOC:2,SPO:1}],["Les bâtiments abîmés",{BTP:2}],["Les commerces qui ferment",{COM:2}],["Les personnes âgées isolées",{SOC:1,SAN:1}]]},
{off:1,s:"Tes loisirs",q:"Quand tu joues à un jeu, ce que tu préfères, c'est…",o:[
["Gagner",{SPO:1,COM:1}],["Trouver la stratégie parfaite",{A:2}],["Construire ton propre monde",{C:1,BTP:1}],["Jouer avec les autres",{R:1}]]},
// ---------- Ta personnalité ----------
{s:"Ta personnalité",multi:true,q:"Avant un contrôle important, tu…",o:[
["Révises encore plus",{O:1,A:1}],["Te rassures en parlant avec quelqu'un",{R:1}],["Vas bouger, faire du sport",{SPO:1,M:1}],["Restes calme",{SEC:1,SAN:1}]]},
{s:"Ta personnalité",multi:true,q:"Tes amis te décriraient comme…",o:[
["Le meneur ou la meneuse",{O:2,COM:1}],["Le ou la confidente",{R:2,SOC:1}],["Le cerveau du groupe",{A:2,SCI:1}],["L'artiste",{C:2,ART:1}],["Le débrouillard",{M:2}],["Celui ou celle qui met l'ambiance",{R:1,HOT:1,MED:1}]]},
{s:"Ta personnalité",multi:true,q:"Quand une règle te paraît injuste, tu…",o:[
["La contestes avec des arguments",{DRO:2,R:1}],["La respectes quand même",{ADM:1,O:1}],["Cherches une autre solution",{C:1}],["Aides ceux qu'elle pénalise",{SOC:2}]]},
{s:"Ta personnalité",q:"Pour prendre une décision importante, tu…",o:[
["Décides vite, à l'instinct",{SEC:1,COM:1}],["Analyses tout avant",{A:2,FIN:1}],["Demandes conseil",{R:1}],["Repousses le plus longtemps possible",{}]]},
{s:"Ta personnalité",multi:true,q:"Ce qui t'a rendu fier ces derniers temps",o:[
["Une bonne note sur un sujet difficile",{A:1,SCI:1}],["Un objet que tu as fabriqué",{M:2}],["Avoir aidé quelqu'un",{SOC:1,SAN:1,R:1}],["Une performance sportive",{SPO:2}],["Une création à toi",{C:2,ART:1}],["Avoir gagné ton propre argent",{COM:1,FIN:1}],["Avoir organisé un événement",{O:2}]]},
{s:"Ta personnalité",q:"Passer tout un après-midi seul…",o:[
["J'adore",{A:1,C:1}],["Ça va",{}],["Je m'ennuie vite",{R:2}]]},
{s:"Ta personnalité",q:"Toi et le risque…",o:[
["J'aime prendre des risques",{SEC:1,SPO:1,COM:1}],["Des risques calculés",{A:1,FIN:1}],["Je suis plutôt prudent",{ADM:1}]]},
{off:1,s:"Ta personnalité",q:"Quand tu ne comprends pas quelque chose, tu…",o:[
["Cherches seul jusqu'à trouver",{A:1,SCI:1}],["Demandes à quelqu'un",{R:1}],["Regardes un tuto",{NUM:1}],["Essaies en pratique",{M:2}]]},
{s:"Ta personnalité",q:"Diriger un groupe, pour toi, c'est…",o:[
["Naturel",{O:2,COM:1}],["Quelque chose que j'aimerais apprendre",{O:1}],["Pas mon truc, je préfère suivre",{M:1}],["Pas mon truc, je préfère travailler seul",{A:1}]]},
{s:"Ta personnalité",multi:true,q:"Ta chambre ressemble plutôt à…",o:[
["Un endroit rangé au millimètre",{O:2,ADM:1}],["Un chaos organisé",{C:1}],["Un atelier plein d'objets démontés",{M:2,IND:1}],["Une galerie de dessins et d'affiches",{ART:1,C:1}]]},
{s:"Ta personnalité",q:"Tu vois quelqu'un pleurer dans la rue…",o:[
["Je m'arrête pour l'aider",{SOC:2,SAN:1}],["Je lui demande si ça va",{R:1}],["Je ne sais pas trop quoi faire",{}]]},
{s:"Ta personnalité",q:"La routine…",o:[
["Me rassure",{ADM:1,O:1}],["Ça va si le travail me plaît",{}],["M'ennuie vite",{C:1,COM:1,SEC:1}]]},
{s:"Ta personnalité",multi:true,q:"On te confie le budget du voyage de classe…",o:[
["Je fais le tableau des dépenses",{FIN:2,O:1}],["Je négocie les prix",{COM:2}],["Je trouve les activités",{HOT:2,C:1}],["Je préfère laisser quelqu'un d'autre",{}]]},
{s:"Ta personnalité",multi:true,q:"Tes plus grandes forces",o:[
["La patience",{SOC:1,SAN:1}],["L'énergie",{SPO:1,SEC:1}],["L'imagination",{C:2}],["La logique",{A:2}],["Le contact",{R:2}],["La précision",{O:1,M:1}]]},
// ---------- Ton futur travail ----------
{s:"Ton futur travail",q:"Plus tard, avoir des responsabilités (diriger, décider), ça te tente ?",h:"Ces postes sont ouverts à tout le monde, quel que soit le métier de tes parents.",o:[
["Oui, un poste important",{O:2,L:.5}],["Oui, une petite équipe",{O:1}],["Non, je veux être expert de mon métier",{A:1}],["Je ne sais pas encore",{}]]},
{s:"Ton futur travail",multi:true,q:"Si l'argent n'existait pas, tu passerais tes journées à…",o:[
["Soigner",{SAN:3}],["Créer",{ART:2,MED:1,C:1}],["Construire",{BTP:2,IND:1}],["Enseigner, aider",{SOC:3}],["Être dans la nature",{ENV:3}],["Chercher, découvrir",{SCI:3}],["Faire du sport",{SPO:3}],["Voyager, accueillir des gens",{HOT:2,TRA:1}],["Défendre des causes",{DRO:2,SOC:1}],["Vivre au bord de la mer, naviguer",{MER:3}],["Cultiver, élever des animaux",{ENV:2,M:1}]]},
{s:"Ton futur travail",multi:true,q:"Les métiers qui t'intriguent, même si tu ne les connais pas bien",o:[
["Data scientist",{NUM:2,A:1}],["Ingénieur en énergies renouvelables",{ENV:1,IND:1,SCI:1}],["Avocat d'affaires",{DRO:2,FIN:1}],["Designer",{ART:2,C:1}],["Kinésithérapeute",{SAN:2}],["Trader",{FIN:3}],["Architecte",{BTP:2,C:1}],["Commissaire de police",{SEC:2,DRO:1}],["Pilote de ligne",{TRA:3}],["Technicien d'éoliennes en mer",{MER:3}],["Aucun en particulier",{}]]},
{off:1,s:"Ton futur travail",q:"Que les gens soient impressionnés par ton métier…",o:[
["C'est important pour moi",{L:.5,FIN:1,DRO:1,SAN:1}],["Un peu",{}],["Pas du tout",{SOC:1}]]},
{s:"Ton futur travail",multi:true,q:"Les problèmes du monde que tu aimerais aider à résoudre",o:[
["Les maladies",{SAN:2,SCI:1}],["Le climat",{ENV:2,SCI:1}],["La pauvreté, les inégalités",{SOC:2}],["L'insécurité",{SEC:2,DRO:1}],["Les cyberattaques, les fausses infos",{NUM:2,MED:1}],["Le logement",{BTP:2}],["La solitude des personnes âgées",{SAN:1,SOC:1}],["Le chômage",{ADM:1,COM:1}],["La pollution des océans",{MER:2,ENV:1}]]},
{off:1,s:"Ton futur travail",q:"Ton futur métier doit avant tout…",o:[
["Te passionner",{C:1}],["Bien payer",{FIN:1,COM:1}],["Être stable",{ADM:2}],["Être utile",{SOC:1,SAN:1}]]},
{s:"Ton futur travail",q:"Travailler la nuit ou le week-end…",o:[
["Aucun problème",{SAN:1,SEC:1,HOT:1,TRA:1}],["De temps en temps",{}],["Jamais",{ADM:1}]]},
{s:"Ton futur travail",multi:true,q:"Les outils que tu aimerais utiliser au travail",o:[
["Un stéthoscope",{SAN:2}],["Un ordinateur pour coder",{NUM:2}],["Des outils, des machines",{IND:2,M:1}],["Une caméra, un micro",{MED:2}],["Des couteaux de cuisine",{HOT:2}],["Des engins de chantier",{BTP:2}],["Un microscope",{SCI:2}],["Des dossiers, des textes de loi",{DRO:2}],["Un ballon, un chrono",{SPO:2}],["Un tableur",{FIN:2}],["Une barre de bateau, des filets, une combinaison de plongée",{MER:2}],["Un volant, un tableau de bord",{TRA:2}]]},
{s:"Ton futur travail",q:"Créer ta propre entreprise un jour…",o:[
["Oui, sûrement",{COM:2,O:1}],["Peut-être",{COM:1}],["Non",{ADM:1}]]},
{s:"Ton futur travail",multi:true,q:"Dans ton travail, tu préfères voir…",o:[
["Un résultat concret tout de suite",{M:2,BTP:1,HOT:1}],["Les gens progresser",{SOC:2,SAN:1}],["Des chiffres qui montent",{COM:1,FIN:1}],["Une découverte après des mois de recherche",{SCI:2}]]},
{s:"Ton futur travail",q:"Porter un uniforme ou une tenue de travail…",o:[
["Ça me plairait",{SEC:2,SAN:1,HOT:1}],["Ça m'est égal",{}],["Je préfère mes propres vêtements",{MED:1,ART:1}]]},
{s:"Ton futur travail",q:"Vivre quelques années à l'étranger…",o:[
["J'adorerais",{HOT:1,COM:1}],["Pourquoi pas",{}],["Je préfère rester en France",{ADM:1}]]},
{s:"Ton futur travail",q:"Tu préfères un métier où…",o:[
["On te dit précisément quoi faire",{ADM:1,M:1}],["Tu as des objectifs mais tu t'organises",{O:1,COM:1}],["Tu inventes tout",{C:2}]]},
{s:"Ton futur travail",q:"Parler devant 100 personnes…",o:[
["J'adore",{R:2,MED:1,COM:1}],["J'y arrive",{R:1}],["Mon pire cauchemar",{A:1}]]},
{s:"Ton futur travail",multi:true,q:"Ton métier idéal se passe…",o:[
["En ville",{COM:1,MED:1}],["À la campagne",{ENV:2}],["À la montagne",{SPO:1,ENV:1,SEC:1}],["Au bord de la mer ou en mer",{MER:3}],["Peu importe",{}]]},
{s:"Ton futur travail",q:"Être appelé en urgence pour aider quelqu'un…",o:[
["Ça me motive",{SEC:2,SAN:2}],["Si c'est rare",{}],["Ce n'est pas pour moi",{ADM:1}]]},
// ---------- Tes études (stage, après le bac) ----------
{s:"Tes études",modes:"st pb",q:"Des études longues après le bac (5 ans ou plus)…",o:[
["Je m'en sens capable",{L:1}],["J'aimerais, mais je ne sais pas si c'est pour moi",{L:.5}],["Je préfère travailler vite",{L:-1,ALT:1}]]},
{s:"Tes études",modes:"st pb",q:"Autour de toi, quelqu'un a fait des études longues ?",h:"Aucune mauvaise réponse : beaucoup d'élèves sont les premiers de leur famille à faire des études longues.",o:[
["Oui, et ça m'inspire",{L:.5}],["Non, mais j'aimerais être le premier",{L:.5}],["Non, et ça ne m'attire pas",{}]]},
{s:"Tes études",modes:"st pb",q:"Avec un bulletin moyen mais une motivation énorme, tu…",o:[
["Tenterais quand même une filière exigeante",{L:.5,PREPA:1}],["Passerais par un BTS ou un BUT, puis poursuivrais",{L:.5}],["Viserais une formation courte",{L:-.5}]]},
{s:"Tes études",modes:"st pb",q:"Apprendre un métier en travaillant dès 16 ans (CAP, bac pro)…",o:[
["Ça me tente",{L:-1,ALT:2,M:1}],["Peut-être",{}],["Non, je veux d'abord étudier",{L:.5}]]},
{s:"Tes études",modes:"st pb",q:"Partir étudier loin de chez toi…",o:[
["Oui, j'en ai envie",{}],["Si l'école en vaut la peine",{L:.3}],["Je préfère rester près de chez moi",{}]]},
// (les questions ajoutées après coup sont à la fin du fichier)
// ---------- Programme Grande École ----------
{s:"Tes cours",modes:"ge",multi:true,q:"Le cours où tu participes le plus",o:[
["Maths",{MATH:1,A:1,MKTS:1}],["SES",{CONS:1,IMP:1}],["Langues",{INTL:2}],["Histoire, géopolitique",{IMP:1,CONS:1}],["Philo",{CONS:1,C:1}],["NSI",{TECH:2}],["Aucun en particulier",{}]]},
{s:"Tes cours",modes:"ge",multi:true,q:"Un exposé en SES : tu choisis…",o:[
["La crise financière de 2008",{MKTS:2,CF:1}],["Comment une marque devient géante",{MKG:2,TECH:1}],["Les inégalités",{IMP:2}],["Le rachat d'une entreprise célèbre",{CF:3}],["Le télétravail et l'avenir du travail",{RH:2,CONS:1}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Le livre ou la vidéo qui te tente le plus",o:[
["La vie d'un grand patron",{ENT:2,CONS:1}],["Comment investir en Bourse",{MKTS:2,CF:1}],["Les secrets des marques de luxe",{MKG:3}],["Comment créer une appli",{TECH:2,ENT:1}],["Une ONG qui change le monde",{IMP:3}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Un job étudiant qui te plairait",o:[
["Vendeur dans une boutique",{SALES:2,MKG:1}],["Assistant dans un cabinet comptable",{AUD:2}],["Community manager",{MKG:2}],["Aide dans une start-up",{TECH:1,ENT:1}],["Conseiller dans une agence bancaire",{MKTS:1,CF:1,SALES:1}],["Assistant recrutement",{RH:2}],["Logistique dans un entrepôt",{OPS:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Tu gagnes 10 000 € demain…",o:[
["Je les investis",{MKTS:2,CF:1}],["Je lance un projet",{ENT:3}],["Je les mets de côté",{AUD:1,VIE:1}],["Je voyage",{INTL:2}],["J'en donne une partie",{IMP:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Le dirigeant que tu admires ressemble à…",o:[
["Un fondateur de start-up",{ENT:2,TECH:1}],["Un grand banquier",{CF:2,MKTS:1}],["Une créatrice de marque",{MKG:2}],["Une dirigeante d'ONG",{IMP:2}],["Un patron adoré de ses équipes",{RH:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Ce que tu aimerais comprendre",o:[
["Comment une entreprise peut valoir des milliards",{CF:2}],["Pourquoi un produit se vend",{MKG:2,SALES:1}],["Comment les données prédisent tout",{TECH:2,MKTS:1}],["Comment faire travailler 1 000 personnes ensemble",{RH:1,OPS:1,CONS:1}],["Comment fabriquer et livrer à temps",{OPS:2}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Tu organises un anniversaire…",o:[
["Je fais le budget",{AUD:2}],["Je m'occupe du thème et de la déco",{MKG:2,C:1}],["Je négocie avec la salle",{SALES:2}],["Je répartis les tâches",{OPS:1,O:2}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Dans un débat, tu…",o:[
["Argumentes avec des chiffres",{A:2,CONS:1}],["Racontes une histoire qui touche",{MKG:1,R:1}],["Cherches le compromis",{RH:1,R:1}],["Défends tes idées jusqu'au bout",{SALES:1,ENT:1}]]},
{s:"Ton style",modes:"ge",q:"Excel et les tableurs…",o:[
["J'adore",{AUD:2,CF:1}],["Je me débrouille",{}],["Jamais utilisé, mais curieux",{A:1}],["Pas pour moi",{MKG:1,C:1}]]},
{s:"Ton style",modes:"ge",q:"Convaincre un prof de repousser un devoir…",o:[
["Je prépare mes arguments",{CONS:1,SALES:1}],["J'y vais au feeling",{SALES:2,R:1}],["Je laisse quelqu'un d'autre y aller",{}]]},
{s:"Ton style",modes:"ge",q:"Tu travailles le mieux…",o:[
["Sous pression, au dernier moment",{CF:1,MKTS:1}],["Avec un planning régulier",{AUD:1,VIE:1}],["En équipe",{RH:1,CONS:1}],["Seul, au calme",{TECH:1,A:1}]]},
{s:"Ton style",modes:"ge",q:"Une erreur dans un dossier important…",o:[
["Je relis trois fois pour l'éviter",{AUD:2,CF:1}],["Je corrige vite et j'avance",{SALES:1,ENT:1}],["Ça arrive, ce n'est pas grave",{MKG:1}]]},
{s:"Ta vie",modes:"ge",multi:true,q:"Réussir, à 30 ans, ce serait…",o:[
["Un gros salaire",{SAL:3}],["Une entreprise à moi",{ENT:2,SAL:1}],["Un métier qui a du sens",{IMP:2,VIE:1}],["Du temps pour ma famille et mes amis",{VIE:3}]]},
{s:"Ta vie",modes:"ge",q:"Un stage d'été à Londres ou New York…",o:[
["J'en rêve",{INTL:3}],["Pourquoi pas",{INTL:1}],["Je préfère en France",{}]]},
{s:"Ta vie",modes:"ge",q:"Travailler le week-end pour finir un gros dossier…",o:[
["Ça ne me dérange pas",{CF:1,CONS:1,VIE:-1}],["Si c'est rare",{}],["Jamais",{VIE:2}]]},
{s:"Ta vie",modes:"ge",q:"Une entreprise qui pollue beaucoup mais paie très bien…",o:[
["J'y vais",{SAL:2}],["J'hésite",{}],["Jamais",{IMP:2,SAL:-1}]]},
{s:"Ton parcours",modes:"ge",q:"Autour de toi, on te parle des grandes écoles ?",h:"Pas d'inquiétude : prépas publiques gratuites, bourses du CROUS et des écoles… ces voies sont ouvertes à tous.",o:[
["Oui, souvent",{}],["Un peu",{}],["Non, je découvre tout seul",{UNI:.5,PREPA:.5}]]},
{s:"Ton parcours",modes:"ge",q:"Ton niveau en anglais",o:[
["Très bon",{INTL:2,PREPA:1}],["Correct",{INTL:1}],["À travailler",{}]]},
{s:"Ton parcours",modes:"ge",q:"Les bourses et aides pour financer tes études…",o:[
["Je connais",{}],["Je ne connais pas, mais ça m'intéresse",{UNI:1,PREPA:1}],["Je n'en ai pas besoin",{PB:1}]]}
].map(q=>({...q,b:1})));

// ---------- Questions ajoutées en décembre 2026 (b:1 = série B, sinon série A) ----------
// Toute nouvelle question s'ajoute ICI, à la fin, pour que les anciens résultats restent lisibles.
QB.push(
{s:"Ton futur travail",multi:true,q:"Dans la nature, ce qui t'attire le plus",o:[
["Les animaux de la ferme, les abeilles",{ENV:2,M:1}],["Faire pousser : champs, jardin, verger",{ENV:2,M:1}],["La mer, les poissons, les coquillages",{MER:3}],["La forêt et la montagne",{ENV:2,SPO:1}],["Étudier et protéger les espèces",{SCI:2,ENV:1}],["Soigner les animaux",{ENV:1,SAN:1}],["Le vent, le soleil, l'eau : produire de l'énergie",{ENV:1,MER:1,IND:1}],["Aucun attrait, je préfère la ville",{COM:1,MED:1}]]},
{b:1,s:"Tes loisirs",multi:true,q:"Tu as une semaine pour découvrir des métiers. Tu choisis…",o:[
["Une ferme avec des ruches",{ENV:3}],["Un bateau de pêche ou un parc à huîtres",{MER:3}],["Un atelier où l'on construit des robots",{IND:2,NUM:1}],["Un grand chantier",{BTP:3}],["Une clinique",{SAN:3}],["Un tribunal",{DRO:3}],["Une radio ou un studio",{MED:3}],["Une caserne",{SEC:3}],["Un aéroport ou une gare",{TRA:3}],["Une banque",{FIN:3}],["Un club de sport professionnel",{SPO:3}],["Un grand restaurant ou un hôtel",{HOT:3}],["Un atelier de créateur",{ART:3}],["Une mairie",{ADM:3}],["Une boutique qui marche fort",{COM:3}],["Une école ou un foyer",{SOC:3}],["Un laboratoire",{SCI:3}]]},
{b:1,s:"Ton futur travail",multi:true,q:"Les grands projets auxquels tu aimerais participer",o:[
["Une fusée ou un avion qui pollue moins",{IND:3,A:1}],["Un métro ou un train sans conducteur",{TRA:2,IND:1}],["Un robot qui aide les gens",{NUM:1,IND:2}],["Un parc d'éoliennes en mer",{MER:3}],["Une ville plus verte et moins chaude",{BTP:2,ENV:1}],["Un nouveau médicament",{SCI:2,SAN:1}],["Une agriculture sans pesticides",{ENV:3}],["Une application utilisée partout",{NUM:2,COM:1}],["Des Jeux olympiques",{SPO:2,HOT:1,SEC:1}],["Un film ou une expo",{MED:2,ART:1}],["Une loi qui protège mieux",{DRO:2,ADM:1}],["Une école ouverte à tous",{SOC:2}],["Aucun en particulier",{}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Les secteurs d'avenir qui t'attirent",o:[
["L'intelligence artificielle et les données",{NUM:3}],["Les énergies renouvelables",{ENV:2,IND:1}],["Les océans, l'éolien en mer",{MER:3}],["Les biotechnologies, la santé",{SAN:1,SCI:2}],["La ville durable",{BTP:2,ADM:1}],["Les transports propres",{TRA:2,IND:1}],["L'agriculture et l'alimentation de demain",{ENV:2}],["La finance responsable",{FIN:3}],["La culture et les nouveaux médias",{MED:3}],["L'éducation et l'inclusion",{SOC:3}],["Le droit du numérique",{DRO:2,NUM:1}],["Le sport et le tourisme",{SPO:2,HOT:2}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Une visite professionnelle : tu t'inscris à…",o:[
["Un parc éolien ou une centrale",{ENV:1,IND:1,MER:1}],["Un port de commerce",{MER:2,TRA:2}],["Un très grand chantier",{BTP:3}],["Un hôpital",{SAN:3}],["Un site de construction d'avions",{IND:3}],["Un tribunal",{DRO:3}],["Une salle de marché",{FIN:3}],["Un festival, côté coulisses",{MED:2,HOT:1}],["Une ferme expérimentale",{ENV:3}],["Un centre de recherche",{SCI:3}],["Le siège d'une grande marque",{COM:3}],["Un ministère ou une mairie",{ADM:3}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Ce que tu aimerais produire au travail",o:[
["Un rapport de recherche",{SCI:2,A:1}],["Des plans, une maquette, un prototype",{BTP:1,IND:2}],["Une campagne de communication",{MED:2,COM:1}],["Un contrat, une plaidoirie",{DRO:3}],["Un budget, une prévision",{FIN:3}],["Une politique publique",{ADM:3}],["Un logiciel",{NUM:3}],["Un programme pour accompagner des gens",{SOC:2,SAN:1}],["Une étude sur la mer, l'eau ou la nature",{ENV:2,MER:2}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Tes futurs collègues idéaux",o:[
["Des ingénieurs et des techniciens",{IND:2,BTP:1}],["Des chercheurs",{SCI:2}],["Des soignants",{SAN:2}],["Des juristes",{DRO:2}],["Des créatifs",{MED:2,C:1}],["Des commerciaux",{COM:2}],["Des marins, des équipes en mer",{MER:3}],["Des élus, des agents publics",{ADM:2}],["Des développeurs",{NUM:2}],["Des agriculteurs, des naturalistes",{ENV:2}],["Des enseignants, des éducateurs",{SOC:2}],["Des financiers",{FIN:2}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Les missions qui te feraient signer tout de suite",o:[
["Piloter la construction d'éoliennes en mer",{MER:3,O:1}],["Rendre un quartier plus vert",{BTP:2,ENV:1}],["Lancer un produit dans dix pays",{COM:3}],["Défendre un dossier difficile",{DRO:3}],["Mettre au point un satellite",{IND:2,SCI:1}],["Mieux organiser un hôpital",{SAN:2,ADM:1}],["Stopper une cyberattaque",{NUM:2,SEC:2}],["Organiser un grand événement",{SPO:1,MED:1,HOT:2}],["Livrer du matériel partout dans le monde",{TRA:3}],["Ouvrir une école",{SOC:3}],["Financer des projets utiles",{FIN:3}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:true,q:"Ce que tu acceptes pour un métier qui te plaît",o:[
["Des semaines loin de chez moi",{MER:2,TRA:2}],["De grosses responsabilités",{O:2,FIN:1}],["Des horaires décalés",{SAN:1,SEC:2,HOT:1}],["Un salaire plus modeste",{SOC:1,MED:1,SCI:1}],["Beaucoup de temps sur écran",{NUM:2,FIN:1}],["Travailler dehors par tous les temps",{ENV:2,BTP:1,MER:1}],["Rien de tout ça, je veux un cadre stable",{ADM:2}]]},
{b:1,s:"Tes études",modes:"m",multi:true,q:"Ton mémoire ou ton grand projet porterait sur…",o:[
["Un sujet de droit ou de société",{DRO:2,SOC:1}],["Une entreprise, un marché",{COM:2,FIN:1}],["Une innovation technique",{IND:2,NUM:1}],["Le climat, l'énergie, l'agriculture",{ENV:3}],["La mer, les ports, le littoral",{MER:3}],["La santé",{SAN:3}],["Un artiste, une œuvre, un média",{MED:3}],["Une question scientifique précise",{SCI:3}],["La ville, les transports",{BTP:2,TRA:2}],["Une politique publique",{ADM:3}]]},
{b:1,s:"Tes études",modes:"m",multi:true,q:"Ce que tu attends surtout de ton master",o:[
["Un long stage pour être embauché",{O:1,COM:1}],["Devenir très bon dans un domaine",{A:2}],["Rencontrer des professionnels",{R:2}],["Faire de la recherche",{SCI:2}],["Apprendre à diriger une équipe",{O:2}],["Partir à l'étranger",{COM:1,HOT:1,TRA:1}]]}
);

// ---------- Programme Grande École : questions ajoutées pour arriver à 50 + 50 ----------
QB.push(
{s:"Tes cours",modes:"ge",multi:true,q:"Le devoir que tu rends avec le plus de fierté",o:[
["Un problème de maths bien résolu",{MATH:1,A:1,MKTS:1}],["Une dissertation bien construite",{CONS:2}],["Un exposé à l'oral",{SALES:1,R:2}],["Une affiche, une vidéo, un projet créatif",{MKG:2,C:1}],["Un travail de groupe que tu as organisé",{OPS:1,RH:1,O:1}],["Un projet en informatique",{TECH:2}]]},
{s:"Tes cours",modes:"ge",multi:true,q:"Un thème de grand oral qui te tenterait",o:[
["Pourquoi les marchés s'affolent-ils ?",{MKTS:2}],["Pourquoi paie-t-on plus cher une marque ?",{MKG:2}],["Une entreprise peut-elle vraiment être verte ?",{IMP:2}],["L'IA va-t-elle changer les métiers ?",{TECH:2,RH:1}],["Comment un colis traverse-t-il le monde en deux jours ?",{OPS:3}],["Pourquoi certaines start-ups échouent-elles ?",{ENT:2,CONS:1}]]},
{s:"Tes cours",modes:"ge",multi:true,q:"Dans un graphique, ce qui t'intéresse",o:[
["Vérifier que les chiffres sont justes",{AUD:3}],["Prévoir la suite de la courbe",{MKTS:2,A:1}],["Trouver l'explication",{CONS:2,A:1}],["Le rendre plus beau et plus clair",{MKG:1,C:2}],["Rien, les graphiques m'ennuient",{RH:1,SALES:1}]]},
{s:"Tes cours",modes:"ge",q:"Face à un texte long et compliqué, tu…",o:[
["Le résumes en trois idées",{CONS:2}],["Vérifies chaque détail",{AUD:2}],["Préfères en parler avec quelqu'un",{R:1,RH:1}],["Vas directement aux chiffres",{A:1,CF:1}]]},
{s:"Tes cours",modes:"ge",multi:true,q:"Un cours que tu ajouterais à ton emploi du temps",o:[
["Gérer son argent",{MKTS:1,AUD:1}],["Négocier et convaincre",{SALES:2,CF:1}],["Comprendre les gens et les équipes",{RH:3}],["Le droit des affaires",{CF:2,AUD:1}],["Créer une application",{TECH:3}],["Agir pour le climat",{IMP:3}],["Comprendre comment on fabrique les objets",{OPS:3}]]},
{b:1,s:"Tes cours",modes:"ge",multi:true,q:"En maths, le chapitre qui te parle le plus",o:[
["Les probabilités",{MATH:1,MKTS:2}],["Les statistiques",{MATH:1,TECH:1,CONS:1}],["Les fonctions",{MATH:1,A:1,CF:1}],["Les pourcentages, les calculs utiles au quotidien",{AUD:1,SALES:1}],["Aucun en particulier",{}]]},
{b:1,s:"Tes cours",modes:"ge",multi:true,q:"En histoire-géo, tu préfères étudier…",o:[
["L'histoire des entreprises et des inventions",{OPS:1,ENT:1}],["Les échanges entre pays",{INTL:1,OPS:1,SALES:1}],["Les conflits et la diplomatie",{IMP:2,INTL:1}],["Les crises économiques",{MKTS:2,CF:1}],["Les grands dirigeants",{CONS:2}],["Les luttes sociales",{RH:2,IMP:1}]]},
{b:1,s:"Tes cours",modes:"ge",q:"Quand une notion d'économie est floue, tu…",o:[
["Cherches un exemple d'entreprise connue",{CONS:1,MKG:1}],["Refais le calcul toi-même",{A:1,CF:1}],["Regardes une vidéo",{TECH:1}],["En discutes avec un ami",{R:1,RH:1}]]},
{b:1,s:"Tes cours",modes:"ge",multi:true,q:"Le projet de classe où tu t'inscris",o:[
["Une mini-entreprise",{ENT:3}],["Un concours de Bourse",{MKTS:3}],["Un concours d'éloquence",{SALES:1,CONS:1,R:1}],["Un projet pour la planète",{IMP:3}],["Le journal ou la radio du lycée",{MKG:2}],["Un hackathon",{TECH:3}],["L'organisation du bal ou du voyage",{OPS:2,O:1}]]},
{b:1,s:"Tes cours",modes:"ge",q:"Un prof te rend une copie avec une erreur de notation en ta faveur…",o:[
["Je le dis tout de suite",{AUD:2}],["J'hésite, puis je le dis",{}],["Je ne dis rien",{}]]},
{b:1,s:"Tes cours",modes:"ge",multi:true,q:"Ce que tu retiens le plus facilement",o:[
["Les chiffres",{CF:1,MKTS:1,AUD:1}],["Les prénoms et les visages",{SALES:1,RH:2}],["Les images, les slogans",{MKG:2}],["Les plans, les étapes",{OPS:2,O:1}],["Les arguments",{CONS:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Une entreprise à visiter pendant une journée",o:[
["Une salle de marché",{MKTS:3}],["Un atelier de luxe",{MKG:2}],["Un entrepôt géant automatisé",{OPS:3}],["Un incubateur de start-ups",{ENT:3}],["Un cabinet de conseil",{CONS:3}],["Une organisation internationale",{IMP:3}],["Le siège d'une entreprise du numérique",{TECH:3}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Le film ou la série qui te tente",o:[
["Les coulisses de la finance",{CF:1,MKTS:2}],["L'ascension d'un patron parti de rien",{ENT:3}],["Les coulisses de la mode",{MKG:3}],["Une enquête sur une fraude",{AUD:3}],["La naissance d'un géant du web",{TECH:2}],["Un combat pour une cause",{IMP:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"On te confie un stand à la fête du lycée. Tu t'occupes de…",o:[
["La caisse et les comptes",{AUD:3}],["L'affiche et la pub",{MKG:3}],["L'achat du matériel au meilleur prix",{OPS:3}],["Attirer les gens et vendre",{SALES:3}],["Répartir les rôles de l'équipe",{RH:2,O:1}],["Trouver le concept",{ENT:2,C:1}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Les réussites qui t'impressionnent",o:[
["Négocier un accord à plusieurs millions",{CF:2,SALES:1}],["Transformer une idée en entreprise",{ENT:3}],["Sauver une entreprise en difficulté",{CONS:3}],["Réunir une équipe soudée",{RH:3}],["Améliorer la vie de milliers de personnes",{IMP:3}],["Prévoir une tendance avant tout le monde",{MKTS:2,TECH:1}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Un produit que tu aimerais gérer",o:[
["Une appli",{TECH:3}],["Une paire de baskets",{MKG:2,OPS:1}],["Une voiture électrique",{OPS:3}],["Une carte bancaire pour les jeunes",{MKTS:1,TECH:1,CF:1}],["Une marque de chocolat équitable",{IMP:2,MKG:1}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Les personnes avec qui tu aimerais déjeuner",o:[
["Une gérante de fonds",{MKTS:2,CF:1}],["Une créatrice d'application",{TECH:2,ENT:1}],["Un directeur artistique",{MKG:2}],["Une consultante qui conseille des ministres",{CONS:2,IMP:1}],["La patronne d'une usine",{OPS:2}],["Un directeur des ressources humaines",{RH:2}],["Un grand vendeur",{SALES:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Une idée de business qui te ressemble",o:[
["Revendre des vêtements",{SALES:2,ENT:1}],["Créer un service en ligne",{TECH:2,ENT:1}],["Organiser des événements",{MKG:1,OPS:1,ENT:1}],["Donner des cours, former",{RH:2}],["Réparer ou recycler",{IMP:2,OPS:1}],["Aucune, je préfère être salarié",{AUD:1,VIE:1}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Ta matinée de travail idéale",o:[
["Suivre les marchés dès 8 h",{MKTS:3}],["Appeler des clients",{SALES:3}],["Travailler un gros dossier",{CF:2,A:1}],["Choisir les visuels d'une campagne",{MKG:3}],["Faire passer des entretiens d'embauche",{RH:3}],["Vérifier que les livraisons avancent",{OPS:3}],["Réunir l'équipe qui construit l'appli",{TECH:3}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Un prix que tu aimerais gagner",o:[
["Meilleure jeune entreprise",{ENT:3}],["Meilleure campagne de pub",{MKG:3}],["Projet le plus utile à la société",{IMP:3}],["Meilleur vendeur de l'année",{SALES:3}],["Plus belle opération financière",{CF:3}],["Entreprise où l'on travaille le mieux",{RH:3}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Dans un magasin, ce que tu remarques",o:[
["Les prix et les promotions",{SALES:1,AUD:1}],["La vitrine, l'ambiance",{MKG:3}],["Les rayons vides ou mal rangés",{OPS:3}],["La façon dont l'équipe t'accueille",{RH:2}],["Le paiement, les écrans, l'appli",{TECH:2}],["D'où viennent les produits",{IMP:2}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Un stage d'une semaine : tu choisis…",o:[
["Dans une banque",{CF:2,MKTS:1}],["Dans un cabinet d'audit",{AUD:3}],["Dans une marque",{MKG:2}],["Dans une start-up",{ENT:2,TECH:1}],["Dans une mairie ou une association",{IMP:3}],["Dans un service de recrutement",{RH:3}],["Dans un port ou une plateforme logistique",{OPS:3}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Les mots qui te donnent envie",o:[
["Objectif",{SALES:2}],["Stratégie",{CONS:3}],["Investissement",{CF:2,MKTS:2}],["Innovation",{TECH:2,ENT:1}],["Solidarité",{IMP:3}],["Création",{MKG:2,C:1}],["Précision",{AUD:3}],["Équipe",{RH:2}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Tu as un an devant toi et un budget. Tu…",o:[
["Pars travailler à l'étranger",{INTL:3}],["Montes ton projet",{ENT:3}],["Aides une association",{IMP:3}],["Suis une formation en finance ou en code",{MKTS:1,TECH:1,CF:1}],["Enchaînes les stages",{CONS:2}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Une marque change de logo. Tu te demandes…",o:[
["Si c'est réussi",{MKG:3}],["Combien ça a coûté",{AUD:2,CF:1}],["Si elle vendra plus",{SALES:2}],["Pourquoi elle l'a fait",{CONS:2}],["Rien, ça m'est égal",{}]]},
{b:1,s:"Tes envies",modes:"ge",multi:true,q:"Les métiers que tu aimerais comprendre",o:[
["Banquier d'affaires",{CF:3}],["Auditrice",{AUD:3}],["Consultant",{CONS:3}],["Product manager",{TECH:3}],["Responsable de la supply chain",{OPS:3}],["Spécialiste de la finance durable",{IMP:3}],["Responsable grands comptes",{SALES:3}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Dans un projet, le moment que tu préfères",o:[
["Le début, quand tout est possible",{ENT:2,C:1}],["La préparation du planning",{OPS:3}],["La vérification finale",{AUD:3}],["La présentation",{SALES:1,CONS:2}],["Le bilan avec l'équipe",{RH:3}]]},
{s:"Ton style",modes:"ge",q:"On te donne un dossier de 80 pages pour demain…",o:[
["Je relève le défi, même tard le soir",{CF:2,VIE:-1}],["Je cherche l'essentiel",{CONS:2}],["Je le partage avec d'autres",{RH:1,O:1}],["Je demande un délai",{VIE:1}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Ce qui te fatigue vite",o:[
["Refaire la même chose",{CONS:1,ENT:1}],["Parler toute la journée",{AUD:1,TECH:1}],["Les tableaux de chiffres",{MKG:1,RH:1}],["Le flou, l'imprévu",{AUD:2,OPS:1}],["Les projets trop lents",{MKTS:1,SALES:1}]]},
{s:"Ton style",modes:"ge",multi:true,q:"Pour convaincre, ton arme, c'est…",o:[
["Les chiffres",{CF:1,A:1,AUD:1}],["L'émotion",{MKG:2}],["L'écoute",{RH:2,SALES:1}],["La logique",{CONS:2}],["L'enthousiasme",{SALES:2,ENT:1}]]},
{b:1,s:"Ton style",modes:"ge",multi:true,q:"Ton bureau idéal",o:[
["Une tour dans un quartier d'affaires",{CF:1,MKTS:1,AUD:1}],["Un espace ouvert de start-up",{TECH:2,ENT:1}],["Chez les clients, en déplacement",{CONS:2,SALES:1}],["Près des équipes, sur un site",{OPS:3}],["Chez moi, une partie de la semaine",{VIE:1,TECH:1}],["Un lieu créatif",{MKG:2}]]},
{b:1,s:"Ton style",modes:"ge",multi:true,q:"Deux amis se disputent. Tu…",o:[
["Écoutes chacun",{RH:3}],["Cherches un accord",{SALES:1,CF:1}],["Analyses d'où vient le problème",{CONS:2}],["Attends que ça passe",{}]]},
{b:1,s:"Ton style",modes:"ge",multi:true,q:"Tu prépares un voyage entre amis. Ton rôle, c'est…",o:[
["Tenir le budget",{AUD:3}],["Organiser le trajet et les horaires",{OPS:3}],["Trouver les plus beaux endroits",{MKG:2}],["Mettre tout le monde d'accord",{RH:2}],["Négocier les prix",{SALES:2}],["Trouver la bonne appli",{TECH:2}]]},
{b:1,s:"Ton style",modes:"ge",q:"Une décision à prendre sans toutes les informations…",o:[
["Je me lance",{ENT:2,MKTS:1}],["Je calcule les chances",{MKTS:1,A:2}],["J'attends d'en savoir plus",{AUD:2}],["Je demande à des gens d'expérience",{CONS:1,R:1}]]},
{b:1,s:"Ton style",modes:"ge",multi:true,q:"Les remarques qu'on te fait souvent",o:[
["« Tu parles à tout le monde »",{SALES:2,R:1}],["« Tu vois toutes les erreurs »",{AUD:3}],["« Tu as toujours une idée »",{ENT:1,MKG:1,C:1}],["« Tu es très organisé »",{OPS:2,O:1}],["« Tu restes calme »",{MKTS:1,CF:1}],["« On peut se confier à toi »",{RH:3}]]},
{b:1,s:"Ton style",modes:"ge",q:"Perdre une compétition, pour toi…",o:[
["Ça me donne envie de recommencer",{SALES:2,MKTS:1}],["J'analyse ce qui n'a pas marché",{CONS:1,A:1}],["Ce n'est pas grave, on s'est amusés",{VIE:1,RH:1}]]},
{b:1,s:"Ton style",modes:"ge",multi:true,q:"Les outils que tu prendrais plaisir à maîtriser",o:[
["Un tableur",{AUD:2,CF:1}],["Un langage de programmation",{TECH:2,MKTS:1}],["Un logiciel de création",{MKG:2,C:1}],["Un logiciel de présentation",{CONS:2}],["Un fichier clients",{SALES:2}],["Un outil de planning",{OPS:2}]]},
{s:"Ta vie",modes:"ge",multi:true,q:"Ce que tu attends de ton premier emploi",o:[
["Un bon salaire",{SAL:2}],["Apprendre vite",{CONS:1,CF:1}],["Une bonne équipe",{RH:1,VIE:1}],["Partir à l'étranger",{INTL:2}],["Être utile",{IMP:2}],["Des horaires raisonnables",{VIE:2}]]},
{b:1,s:"Ta vie",modes:"ge",multi:true,q:"À 40 ans, tu seras fier si…",o:[
["Tu diriges une grande équipe",{CONS:1,OPS:1,O:1}],["Tu as créé des emplois",{ENT:2,RH:1}],["Tu es à l'abri financièrement",{SAL:2}],["Tu as du temps pour tes proches",{VIE:2}],["Tu as changé quelque chose dans la société",{IMP:3}]]},
{b:1,s:"Ta vie",modes:"ge",q:"Répondre à un message de travail le soir…",o:[
["Oui, si c'est important",{CF:1,CONS:1}],["Rarement",{VIE:1}],["Jamais, le soir c'est pour moi",{VIE:2}]]},
{b:1,s:"Ta vie",modes:"ge",q:"Deux offres d'emploi. Tu choisis…",o:[
["La mieux payée, avec plus d'heures",{SAL:2,CF:1,VIE:-1}],["La moins payée, avec plus de temps libre",{VIE:2}],["La plus utile aux autres",{IMP:2}],["Celle où tu apprendras le plus",{CONS:1,TECH:1}]]},
{b:1,s:"Ta vie",modes:"ge",multi:true,q:"Les avantages qui te feraient choisir une entreprise",o:[
["Le télétravail",{VIE:1,TECH:1}],["Les missions à l'étranger",{INTL:2}],["Les primes",{SAL:2,SALES:1}],["Évoluer vite",{CONS:1,CF:1}],["Ses engagements pour la planète",{IMP:2}],["Les formations",{RH:1}]]},
{b:1,s:"Ton parcours",modes:"ge",multi:true,q:"Ce qui t'attire dans une grande école",o:[
["Le réseau d'anciens élèves",{SALES:1,CONS:1}],["Les séjours à l'étranger",{INTL:2}],["Les associations étudiantes",{MKG:1,RH:1}],["Les stages",{CONS:1}],["Le nom sur le CV",{PREPA:1}],["Rien de spécial",{UNI:1}]]},
{b:1,s:"Ton parcours",modes:"ge",q:"Travailler beaucoup pendant deux ans pour viser une très bonne école…",o:[
["Je suis prêt",{PREPA:2}],["Peut-être, si on m'accompagne",{PREPA:1}],["Je préfère un rythme plus équilibré",{PB:1,UNI:1}]]},
{b:1,s:"Ton parcours",modes:"ge",q:"Les concours…",o:[
["Ça me motive",{PREPA:1}],["Ça me stresse, mais je peux le faire",{}],["Je préfère être jugé sur mon dossier",{UNI:1,PB:1}]]},
{b:1,s:"Ton parcours",modes:"ge",q:"Être entouré d'élèves très forts…",o:[
["Ça me pousse vers le haut",{PREPA:1}],["Ça m'est égal",{}],["Ça me ferait douter",{PB:1}]]},
{b:1,s:"Ton parcours",modes:"ge",multi:true,q:"Comment tu aimes apprendre",o:[
["Des cours approfondis",{PREPA:1,UNI:1}],["Des projets concrets",{PB:1}],["Directement en entreprise",{ALT:1}],["En petits groupes",{PB:1}],["Seul, à mon rythme",{UNI:1}]]}
);
