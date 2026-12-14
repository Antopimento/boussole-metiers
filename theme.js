// Applique le thème clair/sombre choisi avant l'affichage (évite un flash).
try{const t=localStorage.getItem('bm-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
