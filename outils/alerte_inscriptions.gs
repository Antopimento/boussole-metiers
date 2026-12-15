/**
 * ALERTE PRIVÉE À CHAQUE INSCRIPTION — à coller dans script.google.com (compte Google propriétaire du projet Firebase).
 * Toutes les 5 minutes, ce script demande à Firebase la liste des nouveaux comptes et t'envoie leurs adresses par e-mail.
 *
 * Pourquoi c'est privé : il tourne dans TON compte Google, pas sur le site. Il n'y a ni clé ni adresse dans le site,
 * donc aucun visiteur ne peut le voir, le lire ou le déclencher. Ne le déploie jamais en « application Web »
 * et ne partage ce projet Apps Script avec personne.
 *
 * Écris tes deux valeurs dans ta copie sur script.google.com SEULEMENT.
 * Ne les écris jamais dans ce fichier-ci : il est public sur GitHub.
 */
const PROJET = 'ID-DE-TON-PROJET-FIREBASE';
const MON_EMAIL = 'TON-ADRESSE-OUTLOOK';

/** À lancer une seule fois : active la vérification automatique et envoie un e-mail de test. */
function installer() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  lireComptes_(0, 1); // s'arrête ici avec une erreur claire si l'accès à Firebase ne marche pas
  ScriptApp.newTrigger('verifierInscriptions').timeBased().everyMinutes(5).create();
  MailApp.sendEmail(MON_EMAIL, 'Boussole Métiers : alertes activées', 'Tu recevras un e-mail ici à chaque nouvelle inscription.');
}

function verifierInscriptions() {
  const verrou = LockService.getScriptLock();
  if (!verrou.tryLock(1000)) return;
  try {
    const memoire = PropertiesService.getScriptProperties();
    const dernier = Number(memoire.getProperty('dernier') || 0);
    const nouveaux = [];
    let total = 0;
    for (let debut = 0; debut < 5000; debut += 500) {
      const page = lireComptes_(debut, 500);
      if (!debut) total = compterComptes_();
      const recents = page.filter(u => Number(u.createdAt) > dernier);
      nouveaux.push(...recents);
      if (page.length < 500 || recents.length < page.length) break;
    }
    if (!nouveaux.length) return;
    nouveaux.reverse();
    const lignes = nouveaux.map(u => '- ' + (u.email || '(sans e-mail)') + '  |  '
      + Utilities.formatDate(new Date(Number(u.createdAt)), 'Europe/Paris', 'dd/MM/yyyy HH:mm')
      + (u.emailVerified ? '  |  adresse validée' : '  |  adresse pas encore validée'));
    const n = nouveaux.length;
    MailApp.sendEmail(MON_EMAIL,
      n > 1 ? n + ' nouvelles inscriptions sur Boussole Métiers' : 'Nouvelle inscription sur Boussole Métiers',
      lignes.join('\n') + '\n\nTotal : ' + total + ' compte(s).'
      + '\n\nCes adresses sont des données personnelles : ne les transmets à personne.');
    // mémorisé après l'envoi : si l'e-mail échoue, on réessaie au prochain passage
    memoire.setProperty('dernier', String(Math.max(...nouveaux.map(u => Number(u.createdAt)))));
  } finally {
    verrou.releaseLock();
  }
}

function lireComptes_(debut, nombre) {
  return appel_({ returnUserInfo: true, sortBy: 'CREATED_AT', order: 'DESC', offset: String(debut), limit: String(nombre) }).userInfo || [];
}
function compterComptes_() {
  return Number(appel_({ returnUserInfo: false }).recordsCount || 0);
}
function appel_(corps) {
  const rep = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/projects/' + encodeURIComponent(PROJET) + '/accounts:query', {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(corps), muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJET }
  });
  if (rep.getResponseCode() !== 200) throw new Error('Firebase a répondu ' + rep.getResponseCode() + ' : ' + rep.getContentText().slice(0, 300));
  return JSON.parse(rep.getContentText());
}
