/* SmartWays Insights: articles published on the site, each in English and French.
   Article text comes from the author's Word files (Glody Bisongo, December 2026); edit here to update the pages.
   html fields are trusted, hand-checked markup (bold, italics, links only). */

export type ArticleBlock = { type: 'p' | 'h2' | 'quote' | 'note' | 'sources'; html: string };

export type Article = {
  slug: string;
  translation: string; // slug of the same article in the other language
  lang: 'en' | 'fr';
  title: string;
  kicker: string;
  author: string;
  role: string;
  authorImage: string; // square portrait, shown on the article card and at the top of the article
  date: string; // ISO date of publication
  readMinutes: number;
  image: string;
  ogImage: string; // 1200x627, used for LinkedIn and other link previews
  imageAlt: string;
  excerpt: string;
  lead: string;
  blocks: ArticleBlock[];
};

export const ARTICLES: Article[] = [
  {
    "slug": "local-content-drc",
    "translation": "contenu-local-rdc",
    "lang": "en",
    "title": "Local content in the DRC: Building industrial capacity beyond quotas",
    "kicker": "Industrial partnerships in the DRC",
    "author": "Glody Bisongo",
    "role": "Managing Director, SmartWays Group",
    "authorImage": "/images/insights/glody-bisongo.webp",
    "readMinutes": 7,
    "excerpt": "The law can help a Congolese company win its first industrial contract. What will make the customer come back for a second one?",
    "date": "2026-12-30",
    "image": "/images/insights/local-content-drc.webp",
    "ogImage": "/images/insights/local-content-drc-author-og.jpg",
    "imageAlt": "Two SmartWays technicians in hard hats reviewing data on a laptop in an industrial plant",
    "lead": "The law can help a Congolese company win its first industrial contract. What will make the customer come back for a second one? That’s the question I had in mind as I read the new local content law.",
    "blocks": [
      {
        "type": "p",
        "html": "When I ran a recruitment firm, I knew how hard it could be to find an experienced electromechanical technician at a few days’ notice. The client needed someone who could get to work on day one. Behind that first day on the job were years of practice and colleagues who had taken the time to pass on their skills."
      },
      {
        "type": "p",
        "html": "Today, as Managing Director of SmartWays Group, I sit on the other side of the table. When we see an opportunity in the industrial sector, I have to decide which skills to develop within our team, whom to hire and where to bring in outside expertise. By the time the invitation to tender lands on my desk, it’s often too late to start making those decisions."
      },
      {
        "type": "p",
        "html": "Much of the debate about local content in the Democratic Republic of the Congo (DRC) centres on what share of contracts will go to Congolese companies. I’d like us to devote just as much attention to what those companies will need to deliver on their commitments."
      },
      {
        "type": "h2",
        "html": "What the law changes for businesses"
      },
      {
        "type": "p",
        "html": "Law No. 26/017 of 30 June 2026 strengthened the rules governing private-sector subcontracting. Law No. 26/018 on local content, enacted on the same day, applies to public and private enterprises across all sectors. Several provisions deserve particular attention from business leaders."
      },
      {
        "type": "p",
        "html": "<strong>Planning.</strong> Each company must submit a three-year local content plan with annual targets, a timetable and a budget, and report on progress each year."
      },
      {
        "type": "p",
        "html": "<strong>Employment.</strong> Unskilled jobs are reserved for Congolese nationals. Joint contractors, subcontractors, service providers and suppliers must set out how they plan to reserve at least 80% of skilled and management positions for Congolese nationals within three years."
      },
      {
        "type": "p",
        "html": "<strong>Sourcing.</strong> Priority goes to goods and services on the official list that meet quality requirements and are produced, manufactured or processed in the DRC. To source these items abroad, a company must show the competent authority that local sources are inaccessible or cannot meet some or all of its needs, and obtain an exemption."
      },
      {
        "type": "p",
        "html": "<strong>Public procurement.</strong> The share reserved for companies with Congolese ownership and management rises from 25% in the first fiscal year following enactment to 51% in the second. This quota does not apply to private procurement."
      },
      {
        "type": "p",
        "html": "<strong>Ownership and technology.</strong> The law sets minimum levels of Congolese equity participation by sector, subject to sector-specific rules. Foreign companies operating in strategic sectors must also submit a technology transfer plan."
      },
      {
        "type": "h2",
        "html": "What’s at stake when a plant shuts down"
      },
      {
        "type": "p",
        "html": "I support the ambition behind this law. But a percentage on its own can’t train a technician or pay for a stock of spare parts."
      },
      {
        "type": "p",
        "html": "Imagine a pump failure brings a production line to a halt at a cement plant. The maintenance manager wants to know whether the spare part is available, when it will arrive and who can get the line running again safely."
      },
      {
        "type": "p",
        "html": "The answers depend on decisions someone made months earlier. Someone had to identify the right part number, negotiate terms with the manufacturer and agree to tie up working capital in a part that, with any luck, will sit on a shelf for a long time."
      },
      {
        "type": "p",
        "html": "This is where the plant operator can make a real difference. Sharing maintenance forecasts, specifying which equipment will need attention and paying on time all help the supplier finance that inventory. For a small Congolese business, knowing when the next orders are likely to come in can matter as much as securing the first one."
      },
      {
        "type": "p",
        "html": "Public authorities have a responsibility here too. A company investing in a workshop or hiring technicians needs to know which rules apply and which authority to approach."
      },
      {
        "type": "p",
        "html": "I’m also concerned about arrangements in which the Congolese partner has a role in name only. To understand how a partnership really works, I would look at who negotiates the contract, who makes investment decisions, who bears the risk of failing to deliver and how the partners share the revenue."
      },
      {
        "type": "h2",
        "html": "What an international partner stands to gain"
      },
      {
        "type": "p",
        "html": "Consider the pump at our cement plant. The manufacturer knows the expected service life of its components and which parts are interchangeable. A Congolese company working directly with plant operators can identify the same pump models across several sites and pool demand from customers who each order small quantities."
      },
      {
        "type": "p",
        "html": "Together, the partners can decide whether it makes commercial sense to hold a shared stock of spares in the DRC, where to keep it and how to finance it. The manufacturer gets a clearer picture of demand and can support its installed base between sales. Customers know whom to call locally."
      },
      {
        "type": "p",
        "html": "Keeping an imported part in Kolwezi shortens delivery times for a nearby plant. The part is still imported. Much of the value we can create here lies in the work of local teams who anticipate demand, manage inventory, diagnose faults and eventually carry out some of the repairs."
      },
      {
        "type": "p",
        "html": "I would start this work well before the first tender. I’d encourage both partners to visit each other’s facilities, meet the teams and see what each can deliver. I want to know from the outset who takes responsibility if the wrong part is supplied, who handles a warranty return and how each partner gets paid."
      },
      {
        "type": "h2",
        "html": "Our responsibility as Congolese business owners"
      },
      {
        "type": "quote",
        "html": "Local preference can get us on the shortlist. Reliability will bring the customer back."
      },
      {
        "type": "p",
        "html": "We need to quote realistic lead times, flag problems early enough for customers to adjust their plans and stand behind the quality of our work. Sometimes that means telling a customer that a particular job is still beyond our team’s capabilities and explaining which partner we can bring in to do it with us."
      },
      {
        "type": "p",
        "html": "I often think about young technicians starting out. Many of us are looking for experienced people. How many of us, when we price a service call, allow for the time a specialist will spend training a colleague?"
      },
      {
        "type": "p",
        "html": "If the manufacturer sends a specialist to get the pump running again, I want a local technician working alongside that specialist to diagnose the fault. On the next visit, the specialist can assess which tasks the technician has mastered and where further supervision is needed. That gives the team a way to take on more responsibility while meeting the site’s safety requirements."
      },
      {
        "type": "h2",
        "html": "The partnerships we want to build"
      },
      {
        "type": "p",
        "html": "At SmartWays Group, we’re expanding our industrial procurement business in the DRC and taking on a greater role in coordinating work on site. When I sit down with a technical partner, I want us to start with a specific customer need and agree on what each of us will be accountable for."
      },
      {
        "type": "p",
        "html": "With a pump manufacturer, for example, I’d suggest starting with a single product line. Our team would work with plant operators to identify the units in service, establish recurring needs and coordinate supplies. Together with the manufacturer, we would identify critical spares, agree on warranty terms and decide which service tasks local technicians could take on as their skills develop."
      },
      {
        "type": "p",
        "html": "We would agree up front on a training budget and how to share the cost of holding stock. After six months, I’d suggest reviewing the results with the customer. Have lead times come down? Which service requests has the local team handled on site? Do the volumes and margins justify further investment by both partners?"
      },
      {
        "type": "p",
        "html": "That’s the conversation I’d like to have with equipment manufacturers and industrial service companies looking to expand in the DRC. Which equipment do your Congolese customers already want you to service locally?"
      },
      {
        "type": "p",
        "html": "That brings me back to the second contract. I’d like the cement plant manager to award it to us because we kept our word on the first one. And a few years down the line, I’d like to see the technician who worked alongside the specialist leading the job, with a younger colleague at their side."
      },
      {
        "type": "note",
        "html": "This article reflects the author’s views and does not constitute legal advice."
      },
      {
        "type": "sources",
        "html": "<strong>Sources in French</strong> <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://armp-rdc.cd/wp-content/uploads/2026/08/Loi-sur-le-contenu-local.pdf\">Law No. 26/018, ARMP</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://arsp.cd/textes-legaux-et-reglementaires\">Official Gazette, 8 July 2026</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://kmc-cabinet.com/fr/insights/contenu-local-rdc.html\">KMC Advice &amp; Partners</a>"
      }
    ]
  },
  {
    "slug": "contenu-local-rdc",
    "translation": "local-content-drc",
    "lang": "fr",
    "title": "Contenu local en RDC : Au-delà des quotas, construire des capacités industrielles",
    "kicker": "Industrie et partenariats en RDC",
    "author": "Glody Bisongo",
    "role": "Directeur général, SmartWays Group",
    "authorImage": "/images/insights/glody-bisongo.webp",
    "readMinutes": 7,
    "excerpt": "La loi peut ouvrir à une entreprise congolaise les portes d’un premier marché industriel. Qu’est-ce qui conduira le client à lui confier le deuxième ?",
    "date": "2026-12-30",
    "image": "/images/insights/local-content-drc.webp",
    "ogImage": "/images/insights/contenu-local-rdc-author-og.jpg",
    "imageAlt": "Deux techniciens SmartWays en casque consultant des données sur un ordinateur portable dans une usine",
    "lead": "La loi peut ouvrir à une entreprise congolaise les portes d’un premier marché industriel. Qu’est-ce qui conduira le client à lui confier le deuxième ? C’est la question que je me pose en lisant la nouvelle loi sur le contenu local.",
    "blocks": [
      {
        "type": "p",
        "html": "Lorsque je dirigeais une société de placement, je mesurais la difficulté de trouver en quelques jours un électromécanicien expérimenté. Le client avait besoin de quelqu’un d’opérationnel dès son arrivée. Pour en arriver là, il avait fallu à ce technicien des années de pratique et des collègues prêts à lui transmettre leur métier."
      },
      {
        "type": "p",
        "html": "Aujourd’hui, à la tête de SmartWays Group, je me retrouve de l’autre côté de la table. Lorsqu’une opportunité se présente dans l’industrie, je dois décider quelles compétences développer dans l’équipe, qui recruter et sur quelle expertise extérieure nous appuyer. Si j’attends de recevoir l’appel d’offres pour trancher, il est souvent déjà trop tard."
      },
      {
        "type": "p",
        "html": "En République démocratique du Congo, le débat sur le contenu local porte beaucoup sur la part des marchés qui reviendra aux entreprises congolaises. J’aimerais que l’on parle tout autant des moyens dont elles disposeront pour tenir leurs engagements."
      },
      {
        "type": "h2",
        "html": "Ce que la loi change pour les entreprises"
      },
      {
        "type": "p",
        "html": "La loi n° 26/017 du 30 juin 2026 a renforcé le cadre de la sous-traitance privée. La loi n° 26/018 sur le contenu local, promulguée le même jour, concerne les entreprises publiques et privées de tous les secteurs. Plusieurs dispositions méritent l’attention des dirigeants."
      },
      {
        "type": "p",
        "html": "<strong>La planification.</strong> Chaque entreprise doit présenter un plan triennal assorti d’objectifs annuels, d’un calendrier et d’un budget, puis rendre compte chaque année de sa mise en œuvre."
      },
      {
        "type": "p",
        "html": "<strong>L’emploi.</strong> Les emplois non qualifiés sont réservés aux Congolais. Pour les emplois qualifiés et les postes de direction, les cotraitants, sous-traitants, prestataires et fournisseurs doivent préciser comment ils comptent en réserver au moins 80 % aux Congolais dans les trois ans."
      },
      {
        "type": "p",
        "html": "<strong>Les achats.</strong> La priorité va aux biens et services de qualité produits, fabriqués ou transformés en RDC et inscrits sur la liste officielle. Pour se fournir à l’étranger, l’entreprise doit démontrer à l’autorité compétente que l’offre locale est inaccessible ou indisponible, en tout ou en partie, et obtenir une dérogation."
      },
      {
        "type": "p",
        "html": "<strong>La commande publique.</strong> La part réservée aux entreprises à capitaux et à direction congolais passe de 25 % la première année budgétaire suivant la promulgation à 51 % dès la deuxième. Ce quota ne s’applique pas aux achats privés."
      },
      {
        "type": "p",
        "html": "<strong>Le capital et la technologie.</strong> La loi fixe des seuils de participation congolaise au capital qui varient selon les secteurs, sous réserve des règles propres à chacun. Les entreprises étrangères actives dans un secteur stratégique doivent également présenter un plan de transfert de technologies."
      },
      {
        "type": "h2",
        "html": "Ce qui se joue quand une usine s’arrête"
      },
      {
        "type": "p",
        "html": "Je soutiens l’ambition de cette loi. Mais un pourcentage, à lui seul, ne forme pas un technicien et ne finance pas un stock de pièces."
      },
      {
        "type": "p",
        "html": "Imaginons qu’une pompe à l’arrêt immobilise une ligne de production dans une cimenterie. Le responsable de la maintenance veut savoir si la pièce est disponible, quand elle arrivera et qui pourra remettre l’installation en service en toute sécurité."
      },
      {
        "type": "p",
        "html": "Pour lui répondre, il a fallu prendre plusieurs décisions des mois auparavant. Quelqu’un a dû identifier la bonne référence, négocier avec le fabricant et accepter d’immobiliser une partie de sa trésorerie dans une pièce qui, avec un peu de chance, restera longtemps sur l’étagère."
      },
      {
        "type": "p",
        "html": "C’est là que le donneur d’ordres peut faire une différence. S’il partage ses prévisions de maintenance, précise les équipements concernés et respecte les délais de paiement convenus, il donne à son fournisseur de meilleures chances de financer ce stock. Pour une PME congolaise, la visibilité sur les prochaines commandes peut peser aussi lourd que la première commande elle-même."
      },
      {
        "type": "p",
        "html": "Les pouvoirs publics ont aussi leur part de responsabilité. Une entreprise qui investit dans un atelier ou engage des techniciens doit pouvoir comprendre les règles qui lui seront appliquées et savoir à quelle autorité s’adresser."
      },
      {
        "type": "p",
        "html": "Je suis tout aussi attentif au risque de voir se multiplier les prête-noms. Pour apprécier la place réelle d’une entreprise congolaise dans un partenariat, je regarderais qui négocie le contrat, qui décide des investissements, qui assume le risque d’exécution et comment les revenus sont répartis."
      },
      {
        "type": "h2",
        "html": "Ce qu’un partenaire international peut y gagner"
      },
      {
        "type": "p",
        "html": "Revenons à la pompe de notre cimenterie. Un fabricant connaît la durée de vie de ses composants et les références compatibles. Une entreprise congolaise qui travaille au contact des industriels peut, de son côté, repérer les mêmes modèles sur plusieurs sites et rapprocher les besoins de clients qui achètent chacun de faibles volumes."
      },
      {
        "type": "p",
        "html": "En mettant ces informations en commun, les deux partenaires peuvent déterminer si un stock partagé en RDC se justifie, où le situer et comment le financer. Le fabricant dispose alors d’une meilleure visibilité sur la demande et peut assurer le suivi de ses équipements entre deux ventes. Son client sait à qui s’adresser sur place."
      },
      {
        "type": "p",
        "html": "Stocker une pièce importée à Kolwezi réduit le délai de livraison pour une usine voisine. Cela ne fait pas de cette pièce un produit congolais. La valeur que nous pouvons créer ici tient aussi au travail des équipes qui anticipent les besoins, gèrent le stock, assurent le diagnostic et, à terme, prennent en charge certaines réparations."
      },
      {
        "type": "p",
        "html": "Ce travail mérite de commencer avant le premier appel d’offres. Je conseillerais aux deux parties de se rendre visite, de rencontrer les équipes et de vérifier les moyens dont chacune dispose. Je préfère savoir dès le départ qui répondra d’une erreur de référence, qui prendra en charge un retour sous garantie et comment chacun sera rémunéré."
      },
      {
        "type": "h2",
        "html": "La part qui nous revient, entrepreneurs congolais"
      },
      {
        "type": "quote",
        "html": "La préférence nationale attirera l’attention. La fiabilité fera la différence."
      },
      {
        "type": "p",
        "html": "Nous devons pouvoir annoncer un délai réaliste, signaler une difficulté assez tôt pour que le client puisse s’organiser et répondre de la qualité du travail livré. Cela suppose aussi de savoir dire à un client qu’une intervention dépasse encore nos compétences et de lui expliquer avec quel partenaire nous pouvons la réaliser."
      },
      {
        "type": "p",
        "html": "Je pense en particulier aux jeunes techniciens. Nous sommes nombreux à chercher des collaborateurs expérimentés. Combien d’entre nous prévoient, dans le prix d’une intervention, le temps qu’un spécialiste consacrera à former un collègue ?"
      },
      {
        "type": "p",
        "html": "Si le fabricant dépêche un expert pour remettre la pompe en service, je souhaite qu’un technicien de l’équipe locale puisse participer au diagnostic à ses côtés. À la visite suivante, le spécialiste pourra évaluer les tâches que ce technicien maîtrise et celles qui nécessitent encore son accompagnement. C’est ainsi que l’on peut élargir progressivement les responsabilités de l’équipe, dans le respect des exigences de sécurité du site."
      },
      {
        "type": "h2",
        "html": "Les partenariats que nous voulons construire"
      },
      {
        "type": "p",
        "html": "Chez SmartWays Group, nous développons nos activités d’approvisionnement industriel et de coordination des opérations en RDC. Dans nos discussions avec un partenaire technique, je tiens à ce que nous partions d’un besoin précis du client et que chacun sache de quoi il répondra."
      },
      {
        "type": "p",
        "html": "Avec un fabricant de pompes, par exemple, je proposerais de commencer par une seule gamme. Notre équipe travaillerait avec les exploitants pour recenser les installations, identifier les besoins récurrents et organiser l’approvisionnement. Avec le fabricant, nous définirions les pièces critiques, les conditions de garantie et les interventions à confier progressivement aux techniciens sur place."
      },
      {
        "type": "p",
        "html": "Nous conviendrions dès le départ du budget de formation et du partage des coûts du stock. Après six mois, je proposerais de faire le point avec le client. Les délais de livraison ont-ils diminué ? Quelles demandes l’équipe a-t-elle pu traiter sur place ? Les volumes et les marges permettent-ils aux deux partenaires de poursuivre l’investissement ?"
      },
      {
        "type": "p",
        "html": "Voilà le type de discussion que je souhaite avoir avec les fabricants d’équipements et les entreprises de services techniques qui envisagent de développer leur présence en RDC. Si c’est votre cas, sur quels équipements vos clients congolais vous demandent-ils déjà un service de proximité ?"
      },
      {
        "type": "p",
        "html": "Je reviens à la question du deuxième marché. J’aimerais que le directeur de la cimenterie nous le confie parce que, la première fois, nous avons tenu parole. Et que, quelques années plus tard, le technicien qui accompagnait le spécialiste dirige lui-même l’intervention, avec un jeune collègue à ses côtés."
      },
      {
        "type": "note",
        "html": "Cette tribune exprime le point de vue de son auteur et ne constitue pas un avis juridique."
      },
      {
        "type": "sources",
        "html": "<strong>Références</strong> <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://armp-rdc.cd/wp-content/uploads/2026/08/Loi-sur-le-contenu-local.pdf\">Loi n° 26/018, ARMP</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://arsp.cd/textes-legaux-et-reglementaires\">Journal officiel du 8 juillet 2026, ARSP</a> · <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://kmc-cabinet.com/fr/insights/contenu-local-rdc.html\">KMC Advice &amp; Partners</a>"
      }
    ]
  }
];

export const findArticle = (slug?: string) => ARTICLES.find((a) => a.slug === slug);

/* Articles shown in listings: one entry per piece, in the language given (falls back to English). */
export const articlesIn = (lang: 'en' | 'fr') => ARTICLES.filter((a) => a.lang === lang);

export const formatDate = (iso: string, lang: 'en' | 'fr') =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
