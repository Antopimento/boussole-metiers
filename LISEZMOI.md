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
| `questions.js` | Les 20 questions (stage/après bac et master), les secteurs et leurs descriptions |
| `metiers.js` | 157 métiers (stage et après bac) |
| `metiers_master.js` | 70 métiers niveau master |
| `index.html` | L'apparence et la logique de la page |
| `formations.json`, `communes.txt` | Données des écoles et des communes (ne pas modifier à la main) |

Chaque modification est gardée dans l'historique de GitHub : tu peux toujours revenir en arrière.

## Tester sur ton ordinateur avant de publier

    python -m http.server 8000

Puis ouvre http://localhost:8000 dans ton navigateur.

## Être trouvé sur Google

Le site est indexable par Google. Pour accélérer : va sur https://search.google.com/search-console,
ajoute l'adresse de ton site, et demande l'indexation. Google met en général quelques jours
à quelques semaines pour l'afficher dans ses résultats.
