"use strict";
const { useState, useEffect, useRef } = React;
const { Link, useLocation, HashRouter } = ReactRouterDOM;
const { ChevronDown, Globe, Menu, MessageSquareText, X } = LucideReact;
const MEGA_MENUS = [
    {
        id: 'produits',
        label: 'Produits',
        columns: [
            {
                title: 'Process et fluides',
                links: [
                    { label: 'Pompes et eau', to: '/products-supply' },
                    { label: 'Vannes, tuyaux et flexibles', to: '/products-supply' },
                    { label: 'Filtration et lubrification', to: '/products-supply' },
                ],
            },
            {
                title: 'Maintenance',
                links: [
                    { label: 'MRO et équipements tournants', to: '/products-supply' },
                    { label: 'Atelier et outillage', to: '/products-supply' },
                    { label: 'Levage et manutention', to: '/products-supply' },
                ],
            },
            {
                title: 'Énergie et sécurité',
                links: [
                    { label: 'Électricité et puissance', to: '/products-supply' },
                    { label: 'Solutions énergétiques', to: '/products-supply' },
                    { label: 'EPI, HSE et environnement', to: '/products-supply' },
                ],
            },
            {
                title: 'Flotte et site',
                links: [
                    { label: 'Flotte, pneus et engins', to: '/products-supply' },
                    { label: 'Fournitures industrielles et de site', to: '/products-supply' },
                    { label: 'Sourcing spécialisé', to: '/request-a-quote' },
                ],
            },
        ],
    },
    {
        id: 'solutions',
        label: 'Solutions',
        columns: [
            {
                title: 'Verticale sectorielle',
                links: [{ label: 'SmartWays Mining Solutions', to: '/mining-solutions' }],
            },
            {
                title: 'Capacités du groupe',
                links: [
                    { label: 'SmartServe', to: '/capabilities#smartserve' },
                    { label: 'SmartLogistics', to: '/capabilities#smartlogistics' },
                    { label: 'SmartConstruct', to: '/capabilities#smartconstruct' },
                    { label: 'SmartEnergy', to: '/capabilities#smartenergy' },
                    { label: 'DigitalWay', to: '/capabilities#digitalway' },
                ],
            },
        ],
    },
    {
        id: 'industries',
        label: 'Industries',
        columns: [
            {
                title: 'Industries',
                links: [
                    { label: 'Vue d’ensemble', to: '/industries' },
                    { label: 'Mines', to: '/mining-solutions' },
                    { label: 'Énergie, pétrole et gaz', to: '/industries' },
                    { label: 'Industrie manufacturière', to: '/industries' },
                ],
            },
            {
                title: ' ',
                links: [
                    { label: 'FMCG et distribution', to: '/industries' },
                    { label: 'Télécommunications', to: '/industries' },
                    { label: 'Construction et infrastructures', to: '/industries' },
                ],
            },
        ],
    },
];
const RIGHT_LINKS = [
    { label: 'Demander un devis', to: '/request-a-quote' },
    { label: 'Références', to: '/projects-references' },
    { label: 'Contact', to: '/contact' },
];
function NvHeader() {
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileSection, setMobileSection] = useState(null);
    const { pathname } = useLocation();
    const headerRef = useRef(null);
    useEffect(() => {
        setOpenMenu(null);
        setMobileOpen(false);
    }, [pathname]);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape')
                setOpenMenu(null);
        };
        const onClick = (e) => {
            if (headerRef.current && !headerRef.current.contains(e.target))
                setOpenMenu(null);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('mousedown', onClick);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('mousedown', onClick);
        };
    }, []);
    const active = MEGA_MENUS.find((m) => m.id === openMenu);
    return (React.createElement("header", { className: "nv-header", ref: headerRef },
        React.createElement("a", { className: "nv-skip", href: "#main-content" }, "Aller au contenu principal"),
        React.createElement("div", { className: "nv-bar" },
            React.createElement(Link, { to: "/", className: "nv-logo", "aria-label": "SmartWays Group, accueil" },
                React.createElement("img", { src: "images/logo-smartways.png", alt: "SmartWays Group", width: 154, height: 28 })),
            React.createElement("nav", { className: "nv-primary", "aria-label": "Navigation principale" }, MEGA_MENUS.map((m) => (React.createElement("button", { key: m.id, type: "button", className: `nv-primary-link ${openMenu === m.id ? 'is-open' : ''}`, "aria-expanded": openMenu === m.id, "aria-controls": "nv-mega", onClick: () => setOpenMenu((cur) => (cur === m.id ? null : m.id)) }, m.label)))),
            React.createElement("div", { className: "nv-right" },
                React.createElement("nav", { className: "nv-secondary", "aria-label": "Liens rapides" }, RIGHT_LINKS.map((l) => (React.createElement(Link, { key: l.to, to: l.to, className: "nv-secondary-link" }, l.label)))),
                React.createElement("button", { type: "button", className: "nv-tool nv-locale", "aria-label": "Langue : fran\u00E7ais" },
                    React.createElement(Globe, { size: 20, strokeWidth: 1.5 }),
                    React.createElement("span", null, "FR")),
                React.createElement(Link, { to: "/request-a-quote", className: "nv-account" },
                    React.createElement(MessageSquareText, { size: 22, strokeWidth: 1.5 }),
                    React.createElement("span", null, "RFQ")),
                React.createElement("button", { type: "button", className: "nv-burger", "aria-label": mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu', "aria-expanded": mobileOpen, onClick: () => setMobileOpen((v) => !v) }, mobileOpen ? React.createElement(X, { size: 22 }) : React.createElement(Menu, { size: 22 })))),
        active && (React.createElement("div", { className: "nv-mega", id: "nv-mega", role: "region", "aria-label": active.label },
            React.createElement("div", { className: "nv-mega-inner" }, active.columns.map((col, i) => (React.createElement("div", { key: i, className: "nv-mega-col" },
                React.createElement("div", { className: "nv-mega-title" }, col.title),
                React.createElement("ul", null, col.links.map((l) => (React.createElement("li", { key: l.label },
                    React.createElement(Link, { to: l.to, onClick: () => setOpenMenu(null) }, l.label))))))))))),
        mobileOpen && (React.createElement("div", { className: "nv-drawer" },
            MEGA_MENUS.map((m) => (React.createElement("div", { key: m.id, className: "nv-drawer-group" },
                React.createElement("button", { type: "button", className: "nv-drawer-head", "aria-expanded": mobileSection === m.id, onClick: () => setMobileSection((cur) => (cur === m.id ? null : m.id)) },
                    m.label,
                    React.createElement(ChevronDown, { size: 18, className: mobileSection === m.id ? 'rot' : '' })),
                mobileSection === m.id && (React.createElement("ul", null, m.columns.flatMap((c) => c.links).map((l) => (React.createElement("li", { key: l.label },
                    React.createElement(Link, { to: l.to }, l.label))))))))),
            RIGHT_LINKS.map((l) => (React.createElement(Link, { key: l.to, to: l.to, className: "nv-drawer-link" }, l.label)))))));
}
const SLIDES = [
    {
        tab: 'À la une',
        tabTitle: 'Partenaire en approvisionnement industriel et opérations intégrées en RDC',
        eyebrow: 'SmartWays Group  |  Kinshasa, RDC',
        title: 'Partenaire en approvisionnement industriel et opérations intégrées en RDC',
        text: 'SmartWays Group aide les opérateurs des mines, de l’énergie, de l’industrie, des biens de grande consommation, des télécoms et des infrastructures à sourcer, livrer et déployer en RDC les équipements et solutions dont ils ont besoin.',
        cta: { label: 'Demander un devis', to: '/request-a-quote' },
        tiles: [
            { src: 'images/hero-industrial.jpg', caption: 'Approvisionnement' },
            { src: 'images/mining-hero.jpg', caption: 'Mines' },
            { src: 'images/logistics-execution.jpg', caption: 'Logistique' },
            { src: 'images/cat-electrical-energy.jpg', caption: 'Énergie' },
        ],
    },
    {
        tab: 'Mines',
        tabTitle: 'Fourniture intégrée, MRO et support de site pour les mines',
        eyebrow: 'SmartWays Mining Solutions',
        title: 'Fourniture intégrée, MRO et support de site pour les exploitations minières',
        text: 'Six plateformes de solutions pour l’eau, l’usine et le process, les engins et l’atelier, l’énergie, l’HSE et le laboratoire. Commencez par un seul problème opérationnel.',
        cta: { label: 'Explorer Mining Solutions', to: '/mining-solutions' },
        tiles: [
            { src: 'images/mining-hero.jpg', caption: 'Gestion de l’eau' },
            { src: 'images/cat-pumps-valves.jpg', caption: 'Usine et process' },
            { src: 'images/cat-electrical-energy.jpg', caption: 'Énergie et électricité' },
            { src: 'images/cat-ppe-lifting.jpg', caption: 'HSE et environnement' },
        ],
    },
    {
        tab: 'Sourcing',
        tabTitle: 'Southern Africa Desk à Johannesburg',
        eyebrow: 'Sourcing mondial. Exécution locale.',
        title: 'Un desk à Johannesburg, des circuits qualifiés jusqu’en Asie',
        text: 'Engagement fournisseurs, vérification sur le marché, visites et suivi logistique depuis Johannesburg. Sourcing par l’Afrique du Sud et Dubaï, complété par la Turquie, l’Europe et l’Asie.',
        cta: { label: 'Voir notre réseau', to: '/about' },
        tiles: [
            { src: 'images/logistics-execution.jpg', caption: 'Kinshasa, RDC' },
            { src: 'images/hero-industrial.jpg', caption: 'Johannesburg' },
            { src: 'images/cat-pumps-valves.jpg', caption: 'Afrique du Sud' },
            { src: 'images/cat-ppe-lifting.jpg', caption: 'Dubaï, Europe, Asie' },
        ],
    },
    {
        tab: 'Méthode',
        tabTitle: 'Six étapes, un interlocuteur responsable',
        eyebrow: 'Modèle d’exécution',
        title: 'Six étapes, un interlocuteur responsable',
        text: 'Identifier, qualifier, spécifier, sourcer, livrer, accompagner : chaque besoin suit le même parcours, du recueil technique jusqu’à la preuve de livraison et au réapprovisionnement.',
        cta: { label: 'Voir le modèle', to: '/products-supply' },
        tiles: [
            { src: 'images/cat-pumps-valves.jpg', caption: 'Spécifier' },
            { src: 'images/hero-industrial.jpg', caption: 'Sourcer' },
            { src: 'images/logistics-execution.jpg', caption: 'Livrer' },
            { src: 'images/cat-electrical-energy.jpg', caption: 'Accompagner' },
        ],
    },
    {
        tab: 'Capacités',
        tabTitle: 'Au-delà de la fourniture, nous exécutons',
        eyebrow: 'Un groupe. Une exécution coordonnée.',
        title: 'Au-delà de la fourniture, nous exécutons',
        text: 'SmartServe, SmartLogistics, SmartConstruct, SmartEnergy et DigitalWay prennent le relais pour transporter, installer, maintenir et suivre les solutions sur le terrain.',
        cta: { label: 'Nos capacités', to: '/capabilities' },
        tiles: [
            { src: 'images/cat-ppe-lifting.jpg', caption: 'SmartServe' },
            { src: 'images/logistics-execution.jpg', caption: 'SmartLogistics' },
            { src: 'images/hero-industrial.jpg', caption: 'SmartConstruct' },
            { src: 'images/cat-electrical-energy.jpg', caption: 'SmartEnergy' },
        ],
    },
    {
        tab: 'Devis',
        tabTitle: 'Envoyez votre RFQ avec vos documents',
        eyebrow: 'Demande de devis',
        title: 'Dites-nous ce dont votre exploitation a besoin',
        text: 'Joignez votre RFQ, fiche technique, nomenclature, plan ou photos. Plus la demande est complète, plus vite nous qualifions le besoin et coordonnons une réponse conforme.',
        cta: { label: 'Envoyer une RFQ', to: '/request-a-quote' },
        tiles: [
            { src: 'images/cat-pumps-valves.jpg', caption: 'Pompes et vannes' },
            { src: 'images/cat-ppe-lifting.jpg', caption: 'EPI et levage' },
            { src: 'images/cat-electrical-energy.jpg', caption: 'Électricité' },
            { src: 'images/mining-hero.jpg', caption: 'Équipements miniers' },
        ],
    },
];
const DURATION = 8000;
function SpotlightHero() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        if (paused)
            return;
        const t = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
        return () => window.clearTimeout(t);
    }, [index, paused]);
    const slide = SLIDES[index];
    return (React.createElement("section", { className: "nv-hero", "aria-roledescription": "carrousel", "aria-label": "\u00C0 la une", id: "main-content" },
        React.createElement("div", { className: "nv-hero-bg", "aria-hidden": "true" },
            React.createElement("svg", { className: "nv-hero-hex", viewBox: "0 0 1440 640", preserveAspectRatio: "xMidYMid slice" },
                React.createElement("polygon", { points: "250,0 1190,0 1300,320 1190,640 250,640 140,320" }))),
        React.createElement("div", { className: "nv-hero-stage", key: index },
            React.createElement("p", { className: "nv-hero-eyebrow" }, slide.eyebrow),
            React.createElement("h1", { className: "nv-hero-title" }, slide.title),
            React.createElement("p", { className: "nv-hero-text" }, slide.text),
            React.createElement(Link, { to: slide.cta.to, className: "nv-btn" }, slide.cta.label),
            React.createElement("div", { className: "nv-hero-tiles" }, slide.tiles.map((t) => (React.createElement("figure", { key: t.caption, className: "nv-tile" },
                React.createElement("img", { src: t.src, alt: t.caption }),
                React.createElement("figcaption", null, t.caption)))))),
        React.createElement("div", { className: "nv-tabs", role: "tablist", "aria-label": "Diapositives" }, SLIDES.map((s, i) => (React.createElement("button", { key: s.tab, type: "button", role: "tab", "aria-selected": i === index, className: `nv-tab ${i === index ? 'is-active' : ''}`, onClick: () => setIndex(i) },
            React.createElement("span", { className: "nv-tab-bar" },
                React.createElement("span", { className: "nv-tab-fill", style: i === index ? { animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined })),
            React.createElement("span", { className: "nv-tab-label" }, s.tab),
            React.createElement("span", { className: "nv-tab-title" }, s.tabTitle))))),
        React.createElement("button", { type: "button", className: "nv-pause", onClick: () => setPaused((p) => !p), "aria-label": paused ? 'Lecture' : 'Pause' }, paused ? 'Lecture' : 'Pause')));
}
function PreviewApp() { return (React.createElement(HashRouter, null,
    React.createElement(NvHeader, null),
    React.createElement("main", null,
        React.createElement(SpotlightHero, null),
        React.createElement("div", { style: { height: 400, background: '#f2f2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontFamily: 'Inter,Arial' } }, "Suite de la page d\u2019accueil (sections suivantes)")))); }
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(PreviewApp, null));
