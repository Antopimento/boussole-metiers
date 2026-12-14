# Boussole Métiers

Test d'orientation gratuit, sans compte, sans paiement.
Hébergé gratuitement sur GitHub Pages : toi seul peux modifier le site (il faut être connecté à ton compte GitHub).

## Mettre le site en « en cours de modification »

1. Sur github.com, ouvre ton dépôt, puis le fichier `config.json`.
2. Clique sur le crayon ✏️ (« Edit this file »).
3. Remplace `"maintenance": false` par `"maintenance": true`.
4. Clique sur **Commit changes**. En une à deux minutes, tous les visiteurs voient
   « Site en cours de modification ».
5. Toi, tu continues à voir le vrai site en ajoutant `?apercu` à la fin de l'adresse,
   par exemple `https://antopimento.github.io/boussole-metiers/?apercu`.
6. Quand tu as fini tes modifications, remets `"maintenance": false` et valide.
   Le site redevient accessible à tout le monde.

Tu peux aussi changer le texte affiché aux visiteurs dans `"message"`.

## Ce que tu peux modifier facilement

| Fichier | Contenu |
|---|---|
| `config.json` | Mode maintenance et son message |
| `questions.js` | Les 50+ questions (parties, choix multiples, parcours concernés) et les secteurs |
| `questions2.js` | Deuxième série de questions. À chaque test, le site mélange les deux séries (voir `FIXES` dans index.html pour les questions toujours posées) |
| `metiers.js` | 168 métiers (stage et après bac) |
| `metiers_master.js` | 70 métiers niveau master |
| `ecoles.js` | Classements des écoles de commerce (SIGEM, Financial Times) et leurs campus : à mettre à jour chaque année |
| `grandes_ecoles.js` | Parcours « Grandes écoles » : 29 métiers de commerce/finance/conseil avec leurs salaires, et ses 33 questions |
| `index.html` | L'apparence et la logique de la page |
| `erasmus.json` | Onglet Erasmus : les écoles à l'étranger où sont partis les élèves de chaque établissement français (données Erasmus+ 2022-2024), générée par `outils/build_erasmus.py` |
| `carte.json` | Fond de carte du monde de l'onglet Erasmus (Natural Earth, domaine public), généré par `outils/build_carte.py` |
| `compte.js`, `firebase-config.js` | Comptes et favoris synchronisés (Firebase, gratuit). Désactivés tant que `firebase-config.js` contient `null` |
| `outils/firestore.rules` | Règles de sécurité à coller dans Firebase : chacun ne voit que ses propres favoris |
| `parcoursup.json` | Toute l'offre Parcoursup 2026 (25 793 formations, prépas incluses), générée par `outils/build_parcoursup.js` |
| `formations.json`, `communes.txt` | CAP, bac pro, masters et communes (ne pas modifier à la main) |
| `googlee3aff7b70b5c1571.html` | Vérification Google Search Console : **ne jamais supprimer** |

## Mettre à jour les formations Parcoursup (chaque année)

Les instructions sont en haut du fichier `outils/build_parcoursup.js` : on télécharge l'open data
Parcoursup de la nouvelle année, puis on lance `node outils/build_parcoursup.js ps.json`.
Pour relier un métier à d'autres formations, ajoute des mots-clés dans `PSX` dans ce même fichier.

Chaque modification est gardée dans l'historique de GitHub : tu peux toujours revenir en arrière.

## Tester sur ton ordinateur avant de publier

    python -m http.server 8000

Puis ouvre http://localhost:8000 dans ton navigateur.

## Être trouvé sur Google

Le site est indexable par Google. Pour accélérer : va sur https://search.google.com/search-console,
ajoute l'adresse de ton site, et demande l'indexation. Google met en général quelques jours
à quelques semaines pour l'afficher dans ses résultats.

## Mettre à jour l'onglet Erasmus (une fois par an)

1. Sur la page « Downloadable statistics for researchers » du site Erasmus+ (erasmus-plus.ec.europa.eu), télécharge les fichiers
   « Erasmus+ mobility data » (Key Action 1) des dernières années, et sur la page « Higher education institutions holding an ECHE »
   la liste des établissements de la charte Erasmus.
2. Dans un dossier à part, mets les fichiers `ka1_AAAA.xlsx` et lance `python outils/erasmus_extract.py` (adapte la liste des années en haut du script) :
   il produit `fr_learners.csv`.
3. Télécharge aussi `cities5000.zip` sur download.geonames.org/export/dump (coordonnées des villes, gratuit) et décompresse-le.
4. Lance `python outils/build_erasmus.py fr_learners.csv eche.xlsx erasmus.json cities5000.txt` et remplace `erasmus.json` sur le site.
   (La carte `carte.json` n'a pas besoin d'être refaite.)
   Pense à changer les années citées dans `index.html` (cherche « 2022 et 2024 »).

## Activer les comptes (une seule fois, 10 minutes, gratuit)

Sans ça, le site marche quand même : les favoris restent sur l'appareil de chaque visiteur.

1. Va sur console.firebase.google.com et connecte-toi avec ton compte Google (tu tapes ton mot de passe toi-même).
2. « Créer un projet », nom : boussole-metiers. Tu peux refuser Google Analytics. Reste sur l'offre **Spark (gratuite)** :
   ne clique jamais sur « Passer à Blaze » (offre payante).
3. Menu **Authentication** > Commencer > onglet « Mode de connexion » > active **Adresse e-mail/Mot de passe**.
   Puis onglet « Paramètres » > « Domaines autorisés » > ajoute `antopimento.github.io`.
4. Menu **Firestore Database** > Créer une base de données > emplacement `eur3 (europe-west)` > « Démarrer en mode production ».
   Onglet « Règles » : remplace tout par le contenu de `outils/firestore.rules`, puis « Publier ».
5. Roue crantée > Paramètres du projet > « Vos applications » > icône `</>` (Web) > nom : site > Enregistrer.
   Firebase affiche un bloc `const firebaseConfig = { apiKey: ..., ... }`.
6. Copie les valeurs entre accolades dans `firebase-config.js` à la place de `null` :
   `window.BM_FIREBASE={apiKey:"...",authDomain:"...",projectId:"...",storageBucket:"...",messagingSenderId:"...",appId:"..."};`
   Ces valeurs ne sont pas secrètes (elles sont visibles par tous les visiteurs, c'est normal) : la sécurité vient des règles de l'étape 4.

Pour voir les comptes créés ou en supprimer un : Authentication > Utilisateurs.
