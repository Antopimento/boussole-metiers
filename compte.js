// COMPTES ET FAVORIS SYNCHRONISÉS — Firebase (Google), offre gratuite « Spark », sans carte bancaire.
// Les mots de passe ne passent jamais par ce site : Firebase Authentication les stocke chiffrés.
// Seuls l'e-mail (dans Authentication) et la liste des écoles favorites (Firestore, document users/<id>) sont enregistrés.
// Tant que firebase-config.js contient « null », les comptes sont désactivés et les favoris restent sur l'appareil.
(function(){
  const BASE='https://www.gstatic.com/firebasejs/10.14.1/';
  let mods=null,auth=null,db=null,user=null,booting=null;const subs=[];
  const enabled=()=>!!(window.BM_FIREBASE&&window.BM_FIREBASE.apiKey);
  function init(){
    if(mods)return Promise.resolve(mods);if(!enabled())return Promise.reject(new Error('off'));
    return booting||(booting=Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]).then(([a,b,c])=>{
      const app=a.initializeApp(window.BM_FIREBASE);auth=b.getAuth(app);auth.languageCode='fr';db=c.getFirestore(app);mods={b,c};
      return new Promise(res=>{let first=true;b.onAuthStateChanged(auth,u=>{user=u;try{localStorage.setItem('bm-auth',u?'1':'')}catch(e){}subs.forEach(f=>f(u));if(first){first=false;res(mods)}})})
    }).catch(e=>{booting=null;throw e}));
  }
  const MSG={'auth/email-already-in-use':'Un compte existe déjà avec cette adresse : connecte-toi.','auth/invalid-email':'Cette adresse e-mail n\'est pas valide.',
    'auth/weak-password':'Mot de passe trop faible : 8 caractères minimum.','auth/invalid-credential':'E-mail ou mot de passe incorrect.','auth/wrong-password':'E-mail ou mot de passe incorrect.',
    'auth/user-not-found':'Aucun compte avec cette adresse.','auth/missing-password':'Entre ton mot de passe.','auth/too-many-requests':'Trop d\'essais : réessaie dans quelques minutes.',
    'auth/network-request-failed':'Pas de connexion internet.','auth/requires-recent-login':'Par sécurité, reconnecte-toi puis recommence.','permission-denied':'Accès refusé par le serveur.'};
  window.BMAuth={
    enabled,user:()=>user,
    warm(){if(enabled())init().catch(()=>{})},
    start(){try{if(enabled()&&localStorage.getItem('bm-auth'))init().catch(()=>{})}catch(e){}},
    onChange(f){subs.push(f)},
    msg:e=>MSG[e&&e.code]||(e&&/api-key|unauthorized-domain|configuration-not-found|operation-not-allowed/.test(e.code||'')?'Les comptes sont mal configurés : préviens le propriétaire du site.':'')||(e&&e.message==='off'?'Les comptes ne sont pas encore activés.':'Une erreur est survenue, réessaie.'),
    async signUp(email,pw){const {b}=await init();const r=await b.createUserWithEmailAndPassword(auth,email,pw);try{await b.sendEmailVerification(r.user)}catch(e){}return r.user},
    async signIn(email,pw){const {b}=await init();return (await b.signInWithEmailAndPassword(auth,email,pw)).user},
    async reset(email){const {b}=await init();await b.sendPasswordResetEmail(auth,email)},
    async signOut(){const {b}=await init();await b.signOut(auth)},
    async load(){const {c}=await init();if(!user)return null;const s=await c.getDoc(c.doc(db,'users',user.uid));return s.exists()?s.data():null},
    async save(fav){const {c}=await init();if(!user)return;await c.setDoc(c.doc(db,'users',user.uid),{fav:fav.slice(0,500),t:c.serverTimestamp()})},
    async remove(pw){const {b,c}=await init();if(!user)return;await b.reauthenticateWithCredential(user,b.EmailAuthProvider.credential(user.email,pw));
      await c.deleteDoc(c.doc(db,'users',user.uid));await b.deleteUser(user)}
  };
})();
