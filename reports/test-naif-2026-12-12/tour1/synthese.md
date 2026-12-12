# Synthèse du tour 1 (commit bfd22a3) — ebikesaver.co.uk

Notes : testeur 1 8 / 8 / 7 ; testeur 2 8 / 8 / 7 ; testeur 3 6 / 6 / 8. Moyennes Clarté 7,3 · Facilité 7,3 · Utilité 7,3 ; aucune note sous 6. Seuil atteint, mais les difficultés relevées par au moins deux testeurs sont corrigées et un tour 2 repasse avec trois nouveaux testeurs.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Le coût affiché ne compte pas le rachat par défaut ; libellé « At the end » obscur | 1, 2 | corrigé : libellé « Keep the bike after the hire? », option « No: hand it back or keep hiring it », ligne sous le détail qui donne le coût pour garder le vélo à 12 mois et après 4 ans |
| Comparatif par budget : « none yet: raise the budget », phrase mal formée, impasse | 1, 2, 3 | corrigé : phrase complète qui nomme le modèle le moins cher et son coût réel ; sans fiche du type, phrase dédiée |
| « FCA authorisation » inquiétant, « certificate » flou, rien pour savoir si l'employeur participe | 1, 2 | corrigé : « approved scheme provider », « Ask HR: Do we have Cycle to Work? », « voucher (some providers call it a certificate) » |
| Accueil : pas de chiffre en haut tant que c'est l'exemple | 1, 2 | non retenu : règle de la trame (§17.1, kit.tsx) : pas de ligne de rappel pendant l'exemple, pour ne pas montrer le chiffre d'exemple comme le sien ; le résultat d'exemple est dans la carte, marqué « not your result » |
| Fiches de l'accueil calculées sur 32 000 £ et non sur le salaire tapé | 1 | non retenu : les cartes sont statiques et le disent (« on a £32,000 salary ») ; la fiche de chaque modèle a le calculateur avec son prix |
| Photo Brompton avec texte allemand et « as you go » | 1, 2 | corrigé : photo recadrée (mention « cropped by us ») ; Tern : slogan du stand gardé, sinon le vélo serait coupé |
| Noms de modèles qui varient (« Tern GSD » / « GSD S10 », « Turbo Tero ») | 2 | corrigé : « Tern GSD S10 », « Specialized Turbo Tero 4.0 EQ » partout |
| Pas de réponse « rentable en Écosse à mon salaire ? » ; question seulement sur l'accueil | 2 | corrigé : ligne dans le résultat qui donne le coût en Angleterre au même salaire ; question déplacée sur la page Écosse avec les seuils |
| Aucune porte vers la loi sur l'accueil | 3 | corrigé : lien « Is your e-bike road-legal? » sous le calculateur de l'accueil |
| « roads only, as a motor vehicle » se lit comme un oui | 3 | corrigé : « not on roads, cycle lanes or paths unless registered, taxed and insured like a moped » |
| Étape suivante commerciale après un verdict négatif | 3 | corrigé : conseil d'achat sans lien Cycle to Work ; le lien n'apparaît que pour un EAPC |
| Champ puissance : doute puissance continue / de pointe, il n'a qu'une annonce | 3 | corrigé : libellé « Motor power, from the plate or the advert », aide sur la puissance continue |
| « 25 km/h = 15.5 mph. » cryptique | 3 | corrigé : « The legal limit is 15.5 mph (25 km/h). » |
| Sigles et « Pedals that can move it » | 1, 3 | corrigé en partie : « Can it be pedalled like a normal bike? » ; « EAPC » gardé dans le texte car c'est le terme officiel, toujours développé |
| Âge prérempli à 30 | 3 | corrigé en partie : aide « Riders must be 14 or over. » ; valeur gardée (un champ vide bloquerait le verdict) |
| Page des règles dépliée qui déborde à droite à 390 px | 3 | non retenu : sonde Playwright à 390 px, tous les replis ouverts : largeur de page 390, aucun élément au-delà (scratchpad probe.mjs) ; check-layout et check-rendu à 0 ; artefact de la capture « -replis » |
| Photos des Specialized blanches sur l'accueil | dispositif | non retenu : image non chargée au moment de la capture (dit aux testeurs) ; images présentes et servies |
| « A dearer bike makes the scheme's saving larger in pounds » incite à dépenser | 1 | non retenu : constat chiffré exact, sur une fiche de vélo cargo |
