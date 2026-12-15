// Relie les métiers aux formations de formations.json (parcours Stage et Master), et ajoute les lycées maritimes.
// À lancer après avoir ajouté un métier dans metiers.js ou metiers_master.js :
//   node outils/relier_metiers.js
// Seuls les métiers qui n'ont encore aucun lien sont reliés, grâce à leur motif (dernier champ de la ligne).
// Pour recalculer un métier : node outils/relier_metiers.js "Nom exact du métier"
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..'), file = path.join(SITE, 'formations.json');
eval(fs.readFileSync(path.join(SITE, 'metiers.js'), 'utf8') + ';global.J=J');
eval(fs.readFileSync(path.join(SITE, 'metiers_master.js'), 'utf8') + ';global.JM=JM');
const nrm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const F = JSON.parse(fs.readFileSync(file, 'utf8')), force = process.argv.slice(2);

// Lycées professionnels maritimes : liste du ministère chargé de la Mer (brochure « La formation initiale maritime », 2025).
// Le CAP conchyliculture et le bac pro Cultures marines ne sont proposés que par certains d'entre eux.
const LM = 'CAP et bacs pro des formations maritimes (spécialités à vérifier auprès du lycée)', CM = 'Bac pro Cultures marines', CC = 'CAP maritime Conchyliculture';
const LYC = [
  ['Lycée maritime de Boulogne', 'Le Portel', 50.72, 1.586, [LM]], ['Lycée maritime Anita Conti', 'Fécamp', 49.762, .375, [LM]],
  ['Lycée maritime de Cherbourg', 'Cherbourg-en-Cotentin', 49.634, -1.616, [LM, CM]], ['Lycée maritime Florence Arthaud', 'Saint-Malo', 48.656, -1.968, [LM, CM]],
  ['Lycée maritime Pierre Loti', 'Paimpol', 48.784, -3.047, [LM]], ['Lycée maritime du Guilvinec', 'Treffiagat', 47.799, -4.27, [LM]],
  ['Lycée maritime Jacques de Thézac', 'Étel', 47.662, -3.201, [LM, CM]], ['Lycée maritime Jacques Cassard', 'Nantes', 47.241, -1.545, [LM]],
  ['Lycée maritime et aquacole', 'La Rochelle', 46.159, -1.18, [LM, CM, CC]], ['Lycée maritime de Ciboure', 'Ciboure', 43.385, -1.668, [LM]],
  ['Lycée de la mer Paul Bousquet', 'Sète', 43.419, 3.673, [LM, CM, CC]], ['Lycée maritime et aquacole Jacques Faggianelli', 'Bastia', 42.693, 9.453, [LM]]
];
const R = new Set(F.R.split(' '));
for (const [nom, ville, la, lo, dip] of LYC) {
  let e = F.E.findIndex(x => x[1] === ville && /maritime|de la mer/i.test(x[0]) && !/nationale|GRETA|CFA/.test(x[0]));
  if (e < 0) e = F.E.push([nom, ville, la, lo]) - 1;
  for (const d of dip) { let l = F.L.indexOf(d); if (l < 0) l = F.L.push(d) - 1; R.add([l, e, 0].join('.')); }
}
F.R = [...R].join(' ');

const L = F.L.map(nrm), bac5 = /^(master|mastere|msc|mba|magistere|mastere spe)\b/, court = /^(bts|btsa|btsm|but|licence|bachelor|dn|cap|bac|bp|titre|classe|cpge|cycle|parcours|deust|fp|fcil|bpjeps|dejeps)\b/;
const lie = (P, liste, garder) => {
  for (const j of liste) {
    if (P[j[0]] && !force.includes(j[0])) continue;
    const re = new RegExp(j[7]), m = L.map((t, i) => re.test(t) && garder(t) ? i : -1).filter(i => i >= 0);
    if (m.length) P[j[0]] = m;
  }
  const noms = new Set(liste.map(j => j[0]));
  for (const k in P) if (!noms.has(k)) { delete P[k]; console.log('retiré :', k); }
};
lie(F.P, J, t => !bac5.test(t)); lie(F.Mm, JM, t => !court.test(t));
fs.writeFileSync(file, JSON.stringify(F));
console.log('stage, sans formation :', J.filter(j => !F.P[j[0]]).map(j => j[0]).join(' / '));
console.log('master, sans formation :', JM.filter(j => !F.Mm[j[0]]).map(j => j[0]).join(' / '));
