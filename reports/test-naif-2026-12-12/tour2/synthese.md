# Synthèse du tour 2 (commit 4e04d3c) — ebikesaver.co.uk

Notes : testeur 1 8 / 7 / 7 ; testeur 2 8 / 7 / 8 ; testeur 3 6 / 6 / 8. Moyennes Clarté 7,3 · Facilité 6,7 · Utilité 7,7 : Facilité sous 7, corrections puis tour 3 avec trois nouveaux testeurs.
(Premier lancement du tour 2 perdu : le scratchpad qui portait les consignes a été vidé ; consignes refaites dans `tour2/consignes.*`, trois nouveaux agents.)

| Difficulté | Testeurs | Décision |
|---|---|---|
| Prêt étudiant laissé à « No student loan » sans le savoir | 1, 2 | corrigé : aide « Your plan is on your payslip. » et ligne dans le résultat « Student loan? Choose your plan above: it can add 9% to the saving. » |
| Options de rachat obscures (« keep hiring it », « extended hire »), location de 24 mois mais rachat à 3-5 ans | 1, 2 | corrigé : « No, I will hand it back » / « Yes, buy it at 12 months » / « Yes, keep hiring it, buy it at 4 years » ; aide « Most schemes let you keep hiring it after the first hire, then buy it for less. » ; ligne « if you keep hiring it to year 4 » |
| Rachat hors du grand chiffre | 1 | non retenu : le grand chiffre suit le choix « Keep the bike after the hire? » ; la ligne de rachat chiffrée est juste sous le détail |
| Comparaison Écosse / Angleterre noyée, sans écart | 2 | corrigé : ligne juste sous le grand chiffre avec l'écart (« Scotland saves you £18 more ») |
| Taux d'impôt non affiché | 2 | corrigé : « Income tax you no longer pay (21% on this slice) » |
| « (the big ones are) » obscur | 2 | corrigé : « Over £1,000? Fine with any large scheme provider. Not sure your employer has the scheme? Ask HR. » |
| Accueil : ni l'Écosse ni la loi au premier écran | 2, 3 | corrigé : chapeau de l'accueil avec liens « Scottish rates » et « E-bike rules » |
| Comparatif à 4 modèles | 1, 2 | non retenu : seuls les modèles avec une photo libre sûre ont une fiche (consigne de l'éditeur) ; la page le dit et donne le prix boutique que le budget achète |
| Cartes de l'accueil à 32 000 £ | 1 | non retenu : cartes statiques annoncées comme telles ; chaque fiche a son calculateur |
| « Next step » hors sujet quand le vélo est légal | 3 | corrigé : « Anyone aged 14 or over can ride it on roads and cycle lanes… » ; lien Cycle to Work renommé « Buying it through your work? » |
| Âge, permis, casque absents du résultat | 3 | corrigé : lignes « Rider aged 30: fine: 14 or over », « Licence, registration, road tax: none needed », « Helmet: not required by law, recommended » |
| « EAPC » brut dans le résultat et le menu | 3 | corrigé : « an electrically assisted pedal cycle (EAPC) » ; sous-titre du menu « Is it legal? Throttle, insurance » |
| Aide puissance de pointe / continue inquiétante | 3 | corrigé : « If the advert says 250 W, that is usually the legal figure. If it says 500 W or more, ask the seller for the continuous power: the limit is 250 W. » |
| Débordement des captures « -replis » | 3 | non retenu : sonde Playwright tous replis ouverts à 390 px sans débordement (tour 1) ; check-layout et check-rendu à 0 |
| Mots non développés (speed pedelecs, type approval, nidirect, NI) | 3 | non retenu pour ce tour : termes officiels expliqués dans le texte de la page ; le résultat n'en contient plus |
