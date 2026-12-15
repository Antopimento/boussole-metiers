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
{s:"Tes matières",modes:"st pb",q:"Quand un prof te félicite, c'est le plus souvent pour…",o:[
["Ta rigueur, ton travail soigné",{A:1,O:1,FIN:1}],["Tes idées originales",{C:2}],["Ta participation à l'oral",{R:2,COM:1}],["L'aide que tu apportes aux autres",{R:1,SOC:1,SAN:1}],["Ton habileté en TP ou en atelier",{M:2,IND:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Un sujet d'exposé que tu choisirais avec plaisir",o:[
["Comment marche une voiture électrique ou une fusée",{IND:2,SCI:1}],["Le cerveau et les émotions",{SAN:1,SCI:1,SOC:1}],["Les réseaux sociaux et l'intelligence artificielle",{NUM:2,MED:1}],["Un procès célèbre",{DRO:3}],["Le changement climatique",{ENV:2,SCI:1}],["Le succès d'une grande marque",{COM:2,FIN:1}],["Un artiste ou un film que tu aimes",{ART:1,MED:2,C:1}],["Un grand sportif",{SPO:2}],["La cuisine d'un pays",{HOT:2}],["Les océans ou les éoliennes en mer",{MER:2,ENV:1}]]},
{s:"Tes matières",modes:"st pb",q:"Les maths, pour toi, ça sert surtout à…",o:[
["Comprendre comment le monde fonctionne",{A:2,SCI:2}],["Gérer l'argent, les budgets",{FIN:2,A:1}],["Mesurer, construire, fabriquer",{M:1,BTP:1,IND:1}],["Pas grand-chose pour l'instant",{R:1,C:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Si tu avais 2 heures de cours en plus par semaine, tu choisirais…",o:[
["Plus d'expériences en labo",{SCI:2,SAN:1}],["Un atelier de fabrication",{IND:1,ART:1,M:2}],["Des débats, de l'éloquence",{DRO:2,R:1}],["De la programmation",{NUM:2}],["Du sport",{SPO:2}],["Du théâtre ou de la musique",{ART:1,MED:1,C:1}],["De la gestion d'entreprise",{FIN:1,COM:1,ADM:1}],["Des langues et des échanges à l'étranger",{HOT:1,COM:1}]]},
{s:"Tes matières",modes:"st pb",q:"Écrire (rédactions, dissertations), pour toi…",o:[
["J'adore, je pourrais écrire des pages",{MED:2,DRO:1,C:1}],["Ça va, sans plus",{}],["Je préfère les schémas et les calculs",{A:1,SCI:1}],["Je préfère montrer en faisant",{M:2}]]},
{s:"Tes matières",modes:"st pb",q:"En TP de sciences, tu es celui ou celle qui…",o:[
["Manipule le matériel",{M:2,SCI:1}],["Note les mesures et fait les calculs",{A:2}],["Explique aux autres",{R:1,SOC:1}],["Se demande toujours pourquoi",{SCI:2,A:1}]]},
// ---------- Tes loisirs ----------
{s:"Tes loisirs",multi:true,q:"Une sortie qui te ferait vraiment plaisir",o:[
["Un match ou une compétition",{SPO:2}],["Un musée, une exposition",{ART:1,MED:1}],["Un salon de l'auto, du jeu vidéo ou de la tech",{NUM:1,IND:1}],["Un concert, un festival",{MED:1,ART:1,HOT:1}],["Une rando, une ferme, un zoo",{ENV:2}],["Un escape game",{A:1,SCI:1}],["La visite d'un chantier ou d'une usine",{BTP:1,IND:1}],["Un bon restaurant",{HOT:2}],["Une sortie en mer, un aquarium",{MER:2}]]},
{s:"Tes loisirs",multi:true,q:"Les applis que tu ouvres le plus sur ton téléphone",o:[
["Messagerie, réseaux sociaux",{R:1,MED:1}],["Jeux",{NUM:1}],["Montage photo ou vidéo",{MED:2,C:1}],["Sport, course à pied",{SPO:1}],["Bourse, cryptos, budget",{FIN:2}],["Apprendre une langue",{HOT:1}],["Actualités",{DRO:1,MED:1}],["Musique",{ART:1}]]},
{s:"Tes loisirs",q:"Si tu pouvais suivre un professionnel pendant une journée",o:[
["Une chirurgienne",{SAN:3}],["Un pilote d'avion",{TRA:3}],["Un chef cuisinier",{HOT:3}],["Une avocate",{DRO:3}],["Un ingénieur sur un chantier géant",{BTP:2,IND:1}],["Une développeuse de jeux vidéo",{NUM:3}],["Un journaliste",{MED:3}],["Une directrice d'entreprise",{COM:1,FIN:1,ADM:1,O:1}],["Un vétérinaire",{ENV:2,SAN:1}],["Une pompière",{SEC:3}],["Un marin-pêcheur ou une ostréicultrice",{MER:3}]]},
{s:"Tes loisirs",multi:true,q:"Tes séries et films préférés parlent souvent de…",o:[
["Hôpital, médecine",{SAN:2}],["Enquêtes policières",{SEC:2,DRO:1}],["Procès, avocats",{DRO:2}],["Science-fiction",{SCI:1,NUM:1}],["Concours de cuisine",{HOT:2}],["Sport",{SPO:2}],["Business, argent",{FIN:1,COM:1}],["Histoires vraies, documentaires",{MED:1,SCI:1}]]},
{s:"Tes loisirs",q:"Pendant les vacances, pour gagner un peu d'argent, tu choisirais…",o:[
["Garder des enfants",{SOC:2}],["Aider dans un magasin",{COM:2}],["Travailler dans un camping ou un restaurant",{HOT:2}],["Aider un artisan",{ART:1,BTP:1,M:1}],["La cueillette, une ferme",{ENV:2,M:1}],["Donner des cours particuliers",{SOC:1,A:1}]]},
{s:"Tes loisirs",multi:true,q:"Ce que tu sais déjà bien faire",o:[
["Réparer un vélo, un objet",{M:2,IND:1}],["Cuisiner pour plusieurs personnes",{HOT:2}],["Monter une vidéo",{MED:2}],["Consoler un ami",{R:2,SOC:1}],["Gérer ton argent de poche",{FIN:2,O:1}],["Organiser une sortie",{O:2,HOT:1}],["Coder un petit programme",{NUM:2}],["Dessiner",{ART:2,C:1}]]},
{s:"Tes loisirs",q:"Ton dimanche pluvieux idéal",o:[
["Construire, bricoler",{M:2,IND:1}],["Lire, regarder des documentaires",{SCI:1,A:1}],["Jouer en ligne avec des amis",{NUM:1,R:1}],["Cuisiner",{HOT:2}],["Écrire, dessiner, faire de la musique",{ART:1,C:2}],["Regarder du sport",{SPO:1}]]},
{s:"Tes loisirs",q:"Les animaux, dans ta vie…",o:[
["J'en ai et je m'en occupe beaucoup",{ENV:3}],["J'aime bien",{ENV:1}],["Pas spécialement",{}]]},
{s:"Tes loisirs",multi:true,q:"Dans ta ville, ce que tu aimerais améliorer",o:[
["La saleté, la pollution",{ENV:2}],["La sécurité",{SEC:2}],["Les transports",{TRA:2}],["Le manque d'activités pour les jeunes",{SOC:2,SPO:1}],["Les bâtiments abîmés",{BTP:2}],["Les commerces qui ferment",{COM:2}],["Les personnes âgées isolées",{SOC:1,SAN:1}]]},
{s:"Tes loisirs",q:"Quand tu joues à un jeu, ce que tu préfères, c'est…",o:[
["Gagner",{SPO:1,COM:1}],["Trouver la stratégie parfaite",{A:2}],["Construire ton propre monde",{C:1,BTP:1}],["Jouer avec les autres",{R:1}]]},
// ---------- Ta personnalité ----------
{s:"Ta personnalité",q:"Avant un contrôle important, tu…",o:[
["Révises encore plus",{O:1,A:1}],["Te rassures en parlant avec quelqu'un",{R:1}],["Vas bouger, faire du sport",{SPO:1,M:1}],["Restes calme",{SEC:1,SAN:1}]]},
{s:"Ta personnalité",q:"Tes amis te décriraient comme…",o:[
["Le meneur ou la meneuse",{O:2,COM:1}],["Le ou la confidente",{R:2,SOC:1}],["Le cerveau du groupe",{A:2,SCI:1}],["L'artiste",{C:2,ART:1}],["Le débrouillard",{M:2}],["Celui ou celle qui met l'ambiance",{R:1,HOT:1,MED:1}]]},
{s:"Ta personnalité",q:"Quand une règle te paraît injuste, tu…",o:[
["La contestes avec des arguments",{DRO:2,R:1}],["La respectes quand même",{ADM:1,O:1}],["Cherches une autre solution",{C:1}],["Aides ceux qu'elle pénalise",{SOC:2}]]},
{s:"Ta personnalité",q:"Pour prendre une décision importante, tu…",o:[
["Décides vite, à l'instinct",{SEC:1,COM:1}],["Analyses tout avant",{A:2,FIN:1}],["Demandes conseil",{R:1}],["Repousses le plus longtemps possible",{}]]},
{s:"Ta personnalité",multi:true,q:"Ce qui t'a rendu fier ces derniers temps",o:[
["Une bonne note sur un sujet difficile",{A:1,SCI:1}],["Un objet que tu as fabriqué",{M:2}],["Avoir aidé quelqu'un",{SOC:1,SAN:1,R:1}],["Une performance sportive",{SPO:2}],["Une création à toi",{C:2,ART:1}],["Avoir gagné ton propre argent",{COM:1,FIN:1}],["Avoir organisé un événement",{O:2}]]},
{s:"Ta personnalité",q:"Passer tout un après-midi seul…",o:[
["J'adore",{A:1,C:1}],["Ça va",{}],["Je m'ennuie vite",{R:2}]]},
{s:"Ta personnalité",q:"Toi et le risque…",o:[
["J'aime prendre des risques",{SEC:1,SPO:1,COM:1}],["Des risques calculés",{A:1,FIN:1}],["Je suis plutôt prudent",{ADM:1}]]},
{s:"Ta personnalité",q:"Quand tu ne comprends pas quelque chose, tu…",o:[
["Cherches seul jusqu'à trouver",{A:1,SCI:1}],["Demandes à quelqu'un",{R:1}],["Regardes un tuto",{NUM:1}],["Essaies en pratique",{M:2}]]},
{s:"Ta personnalité",q:"Diriger un groupe, pour toi, c'est…",o:[
["Naturel",{O:2,COM:1}],["Quelque chose que j'aimerais apprendre",{O:1}],["Pas mon truc, je préfère suivre",{M:1}],["Pas mon truc, je préfère travailler seul",{A:1}]]},
{s:"Ta personnalité",q:"Ta chambre ressemble plutôt à…",o:[
["Un endroit rangé au millimètre",{O:2,ADM:1}],["Un chaos organisé",{C:1}],["Un atelier plein d'objets démontés",{M:2,IND:1}],["Une galerie de dessins et d'affiches",{ART:1,C:1}]]},
{s:"Ta personnalité",q:"Tu vois quelqu'un pleurer dans la rue…",o:[
["Je m'arrête pour l'aider",{SOC:2,SAN:1}],["Je lui demande si ça va",{R:1}],["Je ne sais pas trop quoi faire",{}]]},
{s:"Ta personnalité",q:"La routine…",o:[
["Me rassure",{ADM:1,O:1}],["Ça va si le travail me plaît",{}],["M'ennuie vite",{C:1,COM:1,SEC:1}]]},
{s:"Ta personnalité",q:"On te confie le budget du voyage de classe…",o:[
["Je fais le tableau des dépenses",{FIN:2,O:1}],["Je négocie les prix",{COM:2}],["Je trouve les activités",{HOT:2,C:1}],["Je préfère laisser quelqu'un d'autre",{}]]},
{s:"Ta personnalité",q:"Ta plus grande force",o:[
["La patience",{SOC:1,SAN:1}],["L'énergie",{SPO:1,SEC:1}],["L'imagination",{C:2}],["La logique",{A:2}],["Le contact",{R:2}],["La précision",{O:1,M:1}]]},
// ---------- Ton futur travail ----------
{s:"Ton futur travail",q:"Plus tard, avoir des responsabilités (diriger, décider), ça te tente ?",h:"Ces postes sont ouverts à tout le monde, quel que soit le métier de tes parents.",o:[
["Oui, un poste important",{O:2,L:.5}],["Oui, une petite équipe",{O:1}],["Non, je veux être expert de mon métier",{A:1}],["Je ne sais pas encore",{}]]},
{s:"Ton futur travail",q:"Si l'argent n'existait pas, tu passerais tes journées à…",o:[
["Soigner",{SAN:3}],["Créer",{ART:2,MED:1,C:1}],["Construire",{BTP:2,IND:1}],["Enseigner, aider",{SOC:3}],["Être dans la nature",{ENV:3}],["Chercher, découvrir",{SCI:3}],["Faire du sport",{SPO:3}],["Voyager, accueillir des gens",{HOT:2,TRA:1}],["Défendre des causes",{DRO:2,SOC:1}],["Vivre au bord de la mer, naviguer",{MER:3}]]},
{s:"Ton futur travail",q:"Un métier qui t'intrigue, même si tu ne le connais pas bien",o:[
["Data scientist",{NUM:2,A:1}],["Ingénieur en énergies renouvelables",{ENV:1,IND:1,SCI:1}],["Avocat d'affaires",{DRO:2,FIN:1}],["Designer",{ART:2,C:1}],["Kinésithérapeute",{SAN:2}],["Trader",{FIN:3}],["Architecte",{BTP:2,C:1}],["Commissaire de police",{SEC:2,DRO:1}],["Pilote de ligne",{TRA:3}],["Technicien d'éoliennes en mer",{MER:3}],["Aucun en particulier",{}]]},
{s:"Ton futur travail",q:"Que les gens soient impressionnés par ton métier…",o:[
["C'est important pour moi",{L:.5,FIN:1,DRO:1,SAN:1}],["Un peu",{}],["Pas du tout",{SOC:1}]]},
{s:"Ton futur travail",multi:true,q:"Les problèmes du monde que tu aimerais aider à résoudre",o:[
["Les maladies",{SAN:2,SCI:1}],["Le climat",{ENV:2,SCI:1}],["La pauvreté, les inégalités",{SOC:2}],["L'insécurité",{SEC:2,DRO:1}],["Les cyberattaques, les fausses infos",{NUM:2,MED:1}],["Le logement",{BTP:2}],["La solitude des personnes âgées",{SAN:1,SOC:1}],["Le chômage",{ADM:1,COM:1}],["La pollution des océans",{MER:2,ENV:1}]]},
{s:"Ton futur travail",q:"Ton futur métier doit avant tout…",o:[
["Te passionner",{C:1}],["Bien payer",{FIN:1,COM:1}],["Être stable",{ADM:2}],["Être utile",{SOC:1,SAN:1}]]},
{s:"Ton futur travail",q:"Travailler la nuit ou le week-end…",o:[
["Aucun problème",{SAN:1,SEC:1,HOT:1,TRA:1}],["De temps en temps",{}],["Jamais",{ADM:1}]]},
{s:"Ton futur travail",multi:true,q:"Les outils que tu aimerais utiliser au travail",o:[
["Un stéthoscope",{SAN:2}],["Un ordinateur pour coder",{NUM:2}],["Des outils, des machines",{IND:2,M:1}],["Une caméra, un micro",{MED:2}],["Des couteaux de cuisine",{HOT:2}],["Des engins de chantier",{BTP:2}],["Un microscope",{SCI:2}],["Des dossiers, des textes de loi",{DRO:2}],["Un ballon, un chrono",{SPO:2}],["Un tableur",{FIN:2}],["Une barre de bateau, des filets, une combinaison de plongée",{MER:2}]]},
{s:"Ton futur travail",q:"Créer ta propre entreprise un jour…",o:[
["Oui, sûrement",{COM:2,O:1}],["Peut-être",{COM:1}],["Non",{ADM:1}]]},
{s:"Ton futur travail",q:"Dans ton travail, tu préfères voir…",o:[
["Un résultat concret tout de suite",{M:2,BTP:1,HOT:1}],["Les gens progresser",{SOC:2,SAN:1}],["Des chiffres qui montent",{COM:1,FIN:1}],["Une découverte après des mois de recherche",{SCI:2}]]},
{s:"Ton futur travail",q:"Porter un uniforme ou une tenue de travail…",o:[
["Ça me plairait",{SEC:2,SAN:1,HOT:1}],["Ça m'est égal",{}],["Je préfère mes propres vêtements",{MED:1,ART:1}]]},
{s:"Ton futur travail",q:"Vivre quelques années à l'étranger…",o:[
["J'adorerais",{HOT:1,COM:1}],["Pourquoi pas",{}],["Je préfère rester en France",{ADM:1}]]},
{s:"Ton futur travail",q:"Tu préfères un métier où…",o:[
["On te dit précisément quoi faire",{ADM:1,M:1}],["Tu as des objectifs mais tu t'organises",{O:1,COM:1}],["Tu inventes tout",{C:2}]]},
{s:"Ton futur travail",q:"Parler devant 100 personnes…",o:[
["J'adore",{R:2,MED:1,COM:1}],["J'y arrive",{R:1}],["Mon pire cauchemar",{A:1}]]},
{s:"Ton futur travail",q:"Ton métier idéal se passe…",o:[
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
// ---------- Programme Grande École ----------
{s:"Tes cours",modes:"ge",multi:true,q:"Le cours où tu participes le plus",o:[
["Maths",{MATH:1,A:1,MKTS:1}],["SES",{CONS:1,IMP:1}],["Langues",{INTL:2}],["Histoire, géopolitique",{IMP:1,CONS:1}],["Philo",{CONS:1,C:1}],["NSI",{TECH:2}],["Aucun en particulier",{}]]},
{s:"Tes cours",modes:"ge",q:"Un exposé en SES : tu choisis…",o:[
["La crise financière de 2008",{MKTS:2,CF:1}],["Comment une marque devient géante",{MKG:2,TECH:1}],["Les inégalités",{IMP:2}],["Le rachat d'une entreprise célèbre",{CF:3}],["Le télétravail et l'avenir du travail",{RH:2,CONS:1}]]},
{s:"Tes envies",modes:"ge",q:"Le livre ou la vidéo qui te tente le plus",o:[
["La vie d'un grand patron",{ENT:2,CONS:1}],["Comment investir en Bourse",{MKTS:2,CF:1}],["Les secrets des marques de luxe",{MKG:3}],["Comment créer une appli",{TECH:2,ENT:1}],["Une ONG qui change le monde",{IMP:3}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Un job étudiant qui te plairait",o:[
["Vendeur dans une boutique",{SALES:2,MKG:1}],["Assistant dans un cabinet comptable",{AUD:2}],["Community manager",{MKG:2}],["Aide dans une start-up",{TECH:1,ENT:1}],["Conseiller dans une agence bancaire",{MKTS:1,CF:1,SALES:1}],["Assistant recrutement",{RH:2}],["Logistique dans un entrepôt",{OPS:2}]]},
{s:"Tes envies",modes:"ge",q:"Tu gagnes 10 000 € demain…",o:[
["Je les investis",{MKTS:2,CF:1}],["Je lance un projet",{ENT:3}],["Je les mets de côté",{AUD:1,VIE:1}],["Je voyage",{INTL:2}],["J'en donne une partie",{IMP:2}]]},
{s:"Tes envies",modes:"ge",q:"Le dirigeant que tu admires ressemble à…",o:[
["Un fondateur de start-up",{ENT:2,TECH:1}],["Un grand banquier",{CF:2,MKTS:1}],["Une créatrice de marque",{MKG:2}],["Une dirigeante d'ONG",{IMP:2}],["Un patron adoré de ses équipes",{RH:2}]]},
{s:"Tes envies",modes:"ge",multi:true,q:"Ce que tu aimerais comprendre",o:[
["Comment une entreprise peut valoir des milliards",{CF:2}],["Pourquoi un produit se vend",{MKG:2,SALES:1}],["Comment les données prédisent tout",{TECH:2,MKTS:1}],["Comment faire travailler 1 000 personnes ensemble",{RH:1,OPS:1,CONS:1}],["Comment fabriquer et livrer à temps",{OPS:2}]]},
{s:"Ton style",modes:"ge",q:"Tu organises un anniversaire…",o:[
["Je fais le budget",{AUD:2}],["Je m'occupe du thème et de la déco",{MKG:2,C:1}],["Je négocie avec la salle",{SALES:2}],["Je répartis les tâches",{OPS:1,O:2}]]},
{s:"Ton style",modes:"ge",q:"Dans un débat, tu…",o:[
["Argumentes avec des chiffres",{A:2,CONS:1}],["Racontes une histoire qui touche",{MKG:1,R:1}],["Cherches le compromis",{RH:1,R:1}],["Défends tes idées jusqu'au bout",{SALES:1,ENT:1}]]},
{s:"Ton style",modes:"ge",q:"Excel et les tableurs…",o:[
["J'adore",{AUD:2,CF:1}],["Je me débrouille",{}],["Jamais utilisé, mais curieux",{A:1}],["Pas pour moi",{MKG:1,C:1}]]},
{s:"Ton style",modes:"ge",q:"Convaincre un prof de repousser un devoir…",o:[
["Je prépare mes arguments",{CONS:1,SALES:1}],["J'y vais au feeling",{SALES:2,R:1}],["Je laisse quelqu'un d'autre y aller",{}]]},
{s:"Ton style",modes:"ge",q:"Tu travailles le mieux…",o:[
["Sous pression, au dernier moment",{CF:1,MKTS:1}],["Avec un planning régulier",{AUD:1,VIE:1}],["En équipe",{RH:1,CONS:1}],["Seul, au calme",{TECH:1,A:1}]]},
{s:"Ton style",modes:"ge",q:"Une erreur dans un dossier important…",o:[
["Je relis trois fois pour l'éviter",{AUD:2,CF:1}],["Je corrige vite et j'avance",{SALES:1,ENT:1}],["Ça arrive, ce n'est pas grave",{MKG:1}]]},
{s:"Ta vie",modes:"ge",q:"Réussir, à 30 ans, ce serait…",o:[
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
