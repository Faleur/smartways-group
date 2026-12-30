# Newsletter LinkedIn de SmartWays Group : lancement et premier numéro

LinkedIn ne permet de créer une newsletter que depuis un compte administrateur de la page entreprise SmartWays Group. Elle ne peut pas être créée depuis le site. Tout ce qu'il faut est prêt ci-dessous, à copier-coller.

## Articles publiés sur le site

- Page Insights : https://smartways-group-test.netlify.app/insights
- Article en anglais : https://smartways-group-test.netlify.app/insights/local-content-drc
- Article en français : https://smartways-group-test.netlify.app/insights/contenu-local-rdc
- Image de couverture LinkedIn (1200 × 627) : https://smartways-group-test.netlify.app/images/insights/local-content-drc-og.jpg

Quand le site passera sur smartwayscongo.com (OVH), remplacez le début des liens par `https://smartwayscongo.com`. Pour cela, compilez avec `VITE_SITE_URL=https://smartwayscongo.com npm run build`.

## 1. Créer la newsletter

Il faut être administrateur de la page SmartWays Group.

1. Sur LinkedIn, ouvrez la page **SmartWays Group** en mode administrateur.
2. Cliquez sur **Créer**, puis **Écrire un article**.
3. Dans l'éditeur, en haut, choisissez de publier en tant que **SmartWays Group**, puis **Créer une newsletter**.
4. Remplissez les champs :
   - **Titre** : `SmartWays Insights`
   - **Fréquence** : Mensuelle
   - **Description** (300 caractères max.) :
     > Réflexions de SmartWays Group sur les enjeux industriels et les perspectives de développement en RDC : contenu local, chaînes d'approvisionnement, compétences et partenariats. En français et en anglais.
   - **Logo** : le logo carré SmartWays (au moins 300 × 300).
5. Cliquez sur **Terminé**.

## 2. Publier le premier numéro (version française)

- **Image de couverture** : `local-content-drc-og.jpg`, au lien ci-dessus.
- **Titre** : `Contenu local en RDC — Au-delà des quotas, construire des capacités industrielles`
- **Corps** : copiez le texte depuis https://smartways-group-test.netlify.app/insights/contenu-local-rdc, ou depuis le fichier Word de Glody Bisongo.
  - Gardez les intertitres en « Titre ».
  - Mettez la phrase « La préférence nationale attirera l'attention. La fiabilité fera la différence. » en citation.
- **Fin de l'article** :
  > Retrouvez cet article en français et en anglais sur notre site : https://smartways-group-test.netlify.app/insights/contenu-local-rdc
- **Texte d'accompagnement du post**, à saisir au moment de « Publier » :

> 📰 Premier numéro de SmartWays Insights, notre newsletter sur les enjeux industriels et les perspectives de développement en RDC.
>
> La loi sur le contenu local peut ouvrir à une entreprise congolaise les portes d'un premier marché industriel. Qu'est-ce qui conduira le client à lui confier le deuxième ?
>
> Glody Bisongo, directeur général de SmartWays Group, partage sa lecture de la loi n° 26/018 et des partenariats à construire entre industriels, fabricants et entreprises congolaises.
>
> Abonnez-vous pour recevoir les prochains numéros.
>
> #RDC #ContenuLocal #Industrie #Mines #ChaîneDApprovisionnement #Partenariats

## 3. Version anglaise

LinkedIn permet une seule langue par article. Deux options :

1. **Recommandée** : partagez l'article anglais du site dans un post séparé de la page, quelques heures plus tard. Le texte proposé :

> Our first issue of SmartWays Insights is now available in English.
>
> The law can help a Congolese company win its first industrial contract. What will make the customer come back for a second one? Glody Bisongo, Managing Director of SmartWays Group, on local content in the DRC and the partnerships it calls for.
>
> 👉 https://smartways-group-test.netlify.app/insights/local-content-drc
>
> #DRC #LocalContent #Mining #Industry #SupplyChain

2. Publiez une deuxième édition de la newsletter avec le texte anglais.

## 4. Relier le site à la newsletter

Une fois la newsletter publiée, copiez son adresse. Elle ressemble à `https://www.linkedin.com/newsletters/smartways-insights-7xxxxxxxxxxxx/`. Envoyez-la à l'équipe du site.

Elle sera ajoutée comme variable de compilation `VITE_LINKEDIN_NEWSLETTER_URL`. Les boutons « S'abonner sur LinkedIn » apparaîtront alors sur la page Insights et à la fin de chaque article.
