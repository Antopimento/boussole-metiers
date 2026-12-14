// CLASSEMENTS DES ÉCOLES DE COMMERCE (parcours « Programme Grande École ») — à mettre à jour chaque année.
//
// Sources (rangs publiés, recopiés tels quels) :
//   SIGEM 2026  : classement des écoles post-prépa d'après les choix des admis (Thotis, juillet 2026)
//   FT finance  : Financial Times, Masters in Finance (pre-experience) 2026, rang MONDIAL (juin 2026)
//   FT management : Financial Times, Masters in Management 2026, rang MONDIAL (septembre 2026)
// null = l'école n'apparaît pas dans ce classement.
// Campus : [ville, latitude, longitude] (position approximative, à l'échelle de la ville).
const ECO_SRC={sigem:"SIGEM 2026",mif:"Financial Times Masters in Finance 2026",mim:"Financial Times Masters in Management 2026"};
const PREPA="Après une prépa ECG/ECT (concours), ou en admission parallèle après un bac+2/3";
// [nom, rang SIGEM, rang FT finance, rang FT management, admission, campus]
const ECO=[
["HEC Paris",1,7,5,PREPA,[["Jouy-en-Josas",48.761,2.172]]],
["ESSEC",2,4,13,PREPA,[["Cergy",49.034,2.076]]],
["ESCP",3,1,6,PREPA,[["Paris",48.866,2.383]]],
["EDHEC",4,5,17,PREPA,[["Lille",50.683,3.166],["Nice",43.673,7.216],["Paris",48.894,2.244]]],
["emlyon business school",5,11,12,PREPA,[["Lyon (Écully)",45.784,4.770],["Paris",48.846,2.370],["Saint-Étienne",45.434,4.390]]],
["SKEMA",6,2,13,PREPA,[["Sophia Antipolis",43.616,7.070],["Lille",50.629,3.057],["Paris",48.892,2.238]]],
["NEOMA",7,27,37,PREPA,[["Reims",49.240,4.063],["Rouen",49.462,1.088],["Paris",48.876,2.345]]],
["Audencia",8,43,36,PREPA,[["Nantes",47.243,-1.556]]],
["Grenoble EM (GEM)",9,28,39,PREPA,[["Grenoble",45.188,5.733],["Paris",48.884,2.320]]],
["KEDGE",10,null,60,PREPA,[["Bordeaux",44.800,-0.606],["Marseille",43.231,5.438]]],
["TBS Education",11,null,81,PREPA,[["Toulouse",43.603,1.444]]],
["IMT Business School",12,null,68,PREPA,[["Évry",48.624,2.443]]],
["Rennes School of Business",13,35,94,PREPA,[["Rennes",48.125,-1.656]]],
["Montpellier BS",14,null,60,PREPA,[["Montpellier",43.615,3.875]]],
["BSB (Burgundy)",15,null,78,PREPA,[["Dijon",47.322,5.041],["Lyon",45.743,4.842]]],
["EM Strasbourg",16,null,75,PREPA,[["Strasbourg",48.580,7.765]]],
["Excelia",17,null,45,PREPA,[["La Rochelle",46.148,-1.155],["Tours",47.394,0.689]]],
["ICN Business School",18,null,null,PREPA,[["Nancy",48.692,6.184],["Paris",48.892,2.238]]],
["INSEEC Grande École",19,null,null,PREPA,[["Paris",48.830,2.370],["Lyon",45.750,4.850],["Bordeaux",44.840,-0.570]]],
["Clermont School of Business",20,null,null,PREPA,[["Clermont-Ferrand",45.770,3.087]]],
["ISC Paris",21,null,null,PREPA,[["Paris",48.884,2.307]]],
["Brest Business School",22,null,null,PREPA,[["Brest",48.404,-4.498]]],
["South Champagne BS",23,null,null,PREPA,[["Troyes",48.297,4.074]]],
["IÉSEG",null,22,24,"Directement après le bac (programme en 5 ans), ou en admission parallèle",[["Lille",50.633,3.048],["Paris (La Défense)",48.892,2.238]]],
["Paris School of Business",null,null,17,"Après le bac ou en admission parallèle : voir le site de l'école",[["Paris",48.840,2.320]]],
["ESSCA",null,null,83,"Directement après le bac (programme en 5 ans), ou en admission parallèle",[["Angers",47.470,-0.549],["Paris",48.835,2.240],["Lyon",45.750,4.830]]],
["ESDES",null,null,77,"Après le bac ou en admission parallèle : voir le site de l'école",[["Lyon",45.750,4.825]]],
["IAE Aix-Marseille",null,null,74,"Université publique : licence, puis master (frais universitaires)",[["Aix-en-Provence",43.530,5.447]]],
["Toulouse School of Management",null,49,null,"Université publique : licence, puis master (frais universitaires)",[["Toulouse",43.606,1.450]]]
];
