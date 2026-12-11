import {DOCUMENT} from '@angular/common';
import {computed, inject, Injectable, signal} from '@angular/core';
import {NavigationEnd, Router} from '@angular/router';
import {filter} from 'rxjs';
import {Lang} from '../models/cms.models';

export interface UiDictionary {
  nav: {
    home: string;
    services: string;
    portfolio: string;
    products: string;
    insights: string;
    about: string;
    contact: string;
    startProject: string;
    searchPlaceholder: string;
    searchLabel: string;
    menu: string;
    close: string;
    admin: string;
  };
  home: {
    scrollCue: string;
    statYearsLabel: string;
    statYearsSub: string;
    statProjectsLabel: string;
    statProjectsSub: string;
    statProductsLabel: string;
    statProductsSub: string;
    statUptimeLabel: string;
    statUptimeSub: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesSub: string;
    viewAllServices: string;
    portfolioEyebrow: string;
    portfolioHeading: string;
    viewAllProjects: string;
    productsEyebrow: string;
    productsHeading: string;
    productsSub: string;
    viewAllProducts: string;
    partnersEyebrow: string;
    partnersHeading: string;
    partnersSub: string;
    partnersCta: string;
    whyEyebrow: string;
    whyCta: string;
    processEyebrow: string;
    processHeading: string;
    processCta: string;
    techEyebrow: string;
    techHeading: string;
    techCta: string;
    insightsEyebrow: string;
    insightsHeading: string;
    viewAllInsights: string;
    faqEyebrow: string;
    faqHeading: string;
    viewAllFaq: string;
    reviewsEyebrow: string;
    reviewsHeading: string;
    reviewsSub: string;
    reviewsVerifiedLabel: string;
    leaveReviewBtn: string;
    cancelReviewBtn: string;
    reviewFormTitle: string;
    reviewNameLabel: string;
    reviewCompanyLabel: string;
    reviewRoleLabel: string;
    reviewProjectLabel: string;
    reviewRatingLabel: string;
    reviewQuoteLabel: string;
    reviewQuotePlaceholder: string;
    reviewSubmitBtn: string;
    reviewSuccessTitle: string;
    reviewSuccessBody: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    learnMore: string;
    whatIs: string;
    problemsSolved: string;
    ourSolutions: string;
    capabilities: string;
    methodology: string;
    technologies: string;
    relatedProjects: string;
    faq: string;
    ctaTitle: string;
    ctaButton: string;
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuredHeading: string;
    allHeading: string;
    allFilter: string;
    overview: string;
    objective: string;
    challenge: string;
    approach: string;
    solution: string;
    features: string;
    technologies: string;
    visualShowcase: string;
    results: string;
    projectInfo: string;
    period: string;
    type: string;
    category: string;
    role: string;
    status: string;
    related: string;
    ctaTitle: string;
    ctaSub: string;
    ctaButton: string;
    share: string;
    copied: string;
    empty: string;
    visitExternal: string;
    viewOnPlatform: string;
  };
  products: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuredHeading: string;
    allHeading: string;
    whyEyebrow: string;
    whyHeading: string;
    whyBody: string;
    visitProduct: string;
    viewOnPlatform: string;
    requestDemo: string;
    overview: string;
    problem: string;
    solution: string;
    keyFeatures: string;
    screenshots: string;
    whoIsItFor: string;
    howItWorks: string;
    availability: string;
    pricing: string;
    faq: string;
    related: string;
    ctaTitle: string;
    ctaButton: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    storyHeading: string;
    storyP1: string;
    storyP2: string;
    principlesHeading: string;
    ctaTitle: string;
    ctaButton: string;
  };
  insights: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    minRead: string;
    backToInsights: string;
    shareArticle: string;
    relatedArticles: string;
  };
  forms: {
    contactEyebrow: string;
    contactHeading: string;
    contactSubtitle: string;
    startEyebrow: string;
    startHeading: string;
    startSubtitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    phoneLabel: string;
    companyLabel: string;
    serviceLabel: string;
    budgetLabel: string;
    timelineLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    homeContactEyebrow: string;
    homeContactHeading: string;
    homeContactSubtitle: string;
    homeContactSuccessTitle: string;
    homeContactSuccessBody: string;
    sendAnother: string;
    submitError: string;
    submitContact: string;
    submitProject: string;
    submitting: string;
    requiredError: string;
    emailError: string;
    messageMinError: string;
    thankYouHeading: string;
    thankYouBody: string;
    backHome: string;
    exploreWork: string;
  };
  footer: {
    explore: string;
    services: string;
    contact: string;
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterDone: string;
    privacy: string;
    terms: string;
    cookies: string;
    faq: string;
    adminLink: string;
    copyright: string;
  };
  common: {
    backToHome: string;
    backToTop: string;
    whatsappTooltip: string;
    noResults: string;
    loading: string;
    cookieText: string;
    cookieAccept: string;
    cookiePolicyLink: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
    languageUnavailable: string;
    breadcrumbsHome: string;
  };
}

const EN_DICT: UiDictionary = {
  nav: {
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    products: 'Digital Products',
    insights: 'Insights',
    about: 'About',
    contact: 'Contact',
    startProject: 'Start a Project',
    searchPlaceholder: 'Search services, projects, products, articles...',
    searchLabel: 'Search',
    menu: 'Menu',
    close: 'Close',
    admin: 'Admin',
  },
  home: {
    scrollCue: 'Scroll to explore',
    statYearsLabel: 'Year(s) in Operation',
    statYearsSub: 'Established Nov 2025',
    statProjectsLabel: 'Delivered Projects',
    statProjectsSub: 'Custom web, mobile & ERP',
    statProductsLabel: 'Digital Products',
    statProductsSub: 'In-house software platforms',
    statUptimeLabel: 'Systems Uptime',
    statUptimeSub: 'Monitored cloud SLA',
    servicesEyebrow: 'Capabilities',
    servicesHeading: 'What We Do.',
    servicesSub:
      'Dedicated engineering disciplines built to solve operational problems cleanly.',
    viewAllServices: 'Explore all services',
    portfolioEyebrow: 'Selected Work',
    portfolioHeading: 'Engineering in Practice.',
    viewAllProjects: 'View full portfolio',
    productsEyebrow: 'Digital Products',
    productsHeading: 'Products Built to Make a Difference.',
    productsSub:
      'Independent software platforms designed, owned, and maintained by Synkron IS.',
    viewAllProducts: 'Browse digital products',
    partnersEyebrow: 'Ecosystem',
    partnersHeading: 'Trusted Partners & Collaborations.',
    partnersSub:
      'Working alongside enterprise leaders, infrastructure providers, and institutional innovators.',
    partnersCta: 'Become a Partner',
    whyEyebrow: 'Standards',
    whyCta: 'Explore our standards',
    processEyebrow: 'Methodology',
    processHeading: 'How We Deliver.',
    processCta: 'Start your project',
    techEyebrow: 'Engineering Stack',
    techHeading: 'Proven Technologies.',
    techCta: 'Explore capabilities',
    insightsEyebrow: 'Journal',
    insightsHeading: 'Insights & Perspectives.',
    viewAllInsights: 'Read all articles',
    faqEyebrow: 'Questions',
    faqHeading: 'Frequently Asked.',
    viewAllFaq: 'View full FAQ',
    reviewsEyebrow: 'Client Feedback',
    reviewsHeading: 'What Our Clients Say.',
    reviewsSub: 'Verified feedback from organizations and founders who build with Synkron IS.',
    reviewsVerifiedLabel: 'verified client reviews',
    leaveReviewBtn: 'Leave a Review',
    cancelReviewBtn: 'Close Form',
    reviewFormTitle: 'Share Your Experience with Synkron IS',
    reviewNameLabel: 'Full Name',
    reviewCompanyLabel: 'Company / Organization',
    reviewRoleLabel: 'Job Title / Role',
    reviewProjectLabel: 'Project or Service',
    reviewRatingLabel: 'Rating',
    reviewQuoteLabel: 'Your Review',
    reviewQuotePlaceholder: 'Share how Synkron IS helped your team or project...',
    reviewSubmitBtn: 'Submit Review',
    reviewSuccessTitle: 'Review Published',
    reviewSuccessBody: 'Thank you for your feedback! Your review has been saved and is now live.',
  },
  services: {
    eyebrow: 'Services',
    heading: 'Engineering & Consulting Services.',
    subtitle:
      'From bespoke business software to integrated cloud infrastructure, we build technology aligned with real operational goals.',
    learnMore: 'View service details',
    whatIs: 'Overview',
    problemsSolved: 'Problems We Solve',
    ourSolutions: 'Solutions We Deliver',
    capabilities: 'Key Capabilities',
    methodology: 'Delivery Methodology',
    technologies: 'Core Technologies',
    relatedProjects: 'Related Portfolio Work',
    faq: 'Service Questions',
    ctaTitle: 'Need this expertise for your organization?',
    ctaButton: 'Start a Project',
  },
  portfolio: {
    eyebrow: 'Portfolio',
    heading: 'Selected Work & Case Studies.',
    subtitle:
      'Explore the enterprise platforms, web portals, mobile applications, and integrations delivered by Synkron IS.',
    featuredHeading: 'Featured Case Studies',
    allHeading: 'All Projects',
    allFilter: 'All Projects',
    overview: 'Project Overview',
    objective: 'Primary Objective',
    challenge: 'The Challenge',
    approach: 'Our Approach',
    solution: 'The Solution',
    features: 'Key Features',
    technologies: 'Technologies Used',
    visualShowcase: 'Visual Showcase',
    results: 'Outcomes & Impact',
    projectInfo: 'Project Information',
    period: 'Period',
    type: 'Project Type',
    category: 'Category',
    role: 'Synkron IS Role',
    status: 'Status',
    related: 'Related Case Studies',
    ctaTitle: 'Have a Similar Project?',
    ctaSub: 'Share your requirements and our architects will outline a structured build plan.',
    ctaButton: 'Start a Project',
    share: 'Copy Share Link',
    copied: 'Link copied',
    empty: 'No projects match the selected category yet.',
    visitExternal: 'Visit Project',
    viewOnPlatform: 'View on Platform',
  },
  products: {
    eyebrow: 'Digital Products',
    heading: 'Software Products Developed by Synkron IS.',
    subtitle:
      'Alongside custom client engineering, we build modular digital products designed for clarity, operational rigor, and fast adoption.',
    featuredHeading: 'Featured Products',
    allHeading: 'Product Catalog',
    whyEyebrow: 'Product Philosophy',
    whyHeading: 'Why Our Digital Products?',
    whyBody:
      'Each product originates from recurring real-world operational challenges solved across our engineering practice—packaged into reliable, supported software.',
    visitProduct: 'Visit Product',
    viewOnPlatform: 'View on Platform',
    requestDemo: 'Request Access / Demo',
    overview: 'Product Overview',
    problem: 'The Problem',
    solution: 'The Solution',
    keyFeatures: 'Key Features',
    screenshots: 'Interface Gallery',
    whoIsItFor: 'Who Is It For?',
    howItWorks: 'How It Works',
    availability: 'Availability & Release Stage',
    pricing: 'Commercial Licensing',
    faq: 'Product FAQ',
    related: 'More Synkron IS Products',
    ctaTitle: 'Interested in deploying this product?',
    ctaButton: 'Request Product Briefing',
  },
  about: {
    eyebrow: 'About Synkron IS',
    heading: 'Engineering Calm, Dependable Software.',
    subtitle:
      'Synkron Informatics Services combines disciplined systems architecture with refined interface craft.',
    storyHeading: 'Who We Are',
    storyP1:
      'Synkron Informatics Services was founded to close the gap between brittle off-the-shelf software and overly complex enterprise consulting. We believe business technology should be fast, secure, and immediately understandable.',
    storyP2:
      'Working across custom software development, web and mobile engineering, UI/UX systems, and original digital products, our team prioritizes lasting architectural integrity over short-lived trends.',
    principlesHeading: 'Operating Principles',
    ctaTitle: 'Ready to build together?',
    ctaButton: 'Start a Project',
  },
  insights: {
    eyebrow: 'Insights',
    heading: 'Engineering & Product Perspectives.',
    subtitle:
      'Notes on software architecture, interface clarity, bilingual governance, and digital infrastructure.',
    minRead: 'min read',
    backToInsights: 'Back to Insights',
    shareArticle: 'Share Article',
    relatedArticles: 'Further Reading',
  },
  forms: {
    contactEyebrow: 'Contact',
    contactHeading: 'Let’s Start a Conversation.',
    contactSubtitle:
      'Reach out for general inquiries, partnerships, or product questions. We reply directly.',
    startEyebrow: 'Project Scoping',
    startHeading: 'Start a Project.',
    startSubtitle:
      'Provide key details about what you are building so our team can prepare a thoughtful technical response.',
    nameLabel: 'Full Name',
    emailLabel: 'Work Email',
    subjectLabel: 'Subject',
    phoneLabel: 'Phone / WhatsApp (optional)',
    companyLabel: 'Company / Organization',
    serviceLabel: 'Service or Product of Interest',
    budgetLabel: 'Estimated Scope / Budget',
    timelineLabel: 'Target Timeline',
    messageLabel: 'Message',
    namePlaceholder: 'Jean-Marc Kabongo',
    emailPlaceholder: 'you@company.com',
    subjectPlaceholder: 'Custom software, partnership, or quote request',
    messagePlaceholder: 'Tell us about your project, goals, or question...',
    homeContactEyebrow: 'Direct Contact',
    homeContactHeading: 'Ready to Discuss Your Project?',
    homeContactSubtitle:
      'Send our engineering team a message directly. We respond promptly with clear next steps.',
    homeContactSuccessTitle: 'Message Sent Successfully',
    homeContactSuccessBody:
      'Thank you for reaching out. Our team has received your inquiry and will reply shortly.',
    sendAnother: 'Send Another Message',
    submitError: 'Unable to send your message right now. Please try again.',
    submitContact: 'Send Message',
    submitProject: 'Submit Project Request',
    submitting: 'Submitting...',
    requiredError: 'Please complete all required fields.',
    emailError: 'Please enter a valid email address.',
    messageMinError: 'Please enter at least 10 characters.',
    thankYouHeading: 'Thank You. Request Received.',
    thankYouBody:
      'Your message has been logged in our system. A Synkron IS representative will review your details and follow up shortly.',
    backHome: 'Return Home',
    exploreWork: 'Explore Portfolio',
  },
  footer: {
    explore: 'Explore',
    services: 'Services',
    contact: 'Contact',
    newsletterTitle: 'Engineering Updates',
    newsletterPlaceholder: 'you@company.com',
    newsletterButton: 'Subscribe',
    newsletterDone: 'Subscribed.',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    cookies: 'Cookie Policy',
    faq: 'FAQ',
    adminLink: 'Admin Portal',
    copyright: 'Synkron Informatics Services. All rights reserved.',
  },
  common: {
    backToHome: 'Back to Home',
    backToTop: 'Back to top',
    whatsappTooltip: 'Chat on WhatsApp',
    noResults: 'No matching entries found.',
    loading: 'Loading...',
    cookieText:
      'Synkron IS uses strictly necessary technical storage and privacy-respecting page metrics.',
    cookieAccept: 'Acknowledge',
    cookiePolicyLink: 'Cookie Policy',
    notFoundTitle: 'Page Not Found',
    notFoundBody:
      'The requested page could not be found or has moved.',
    notFoundCta: 'Return to Homepage',
    languageUnavailable:
      'This entry is currently published in the alternate language only.',
    breadcrumbsHome: 'Home',
  },
};

const FR_DICT: UiDictionary = {
  nav: {
    home: 'Accueil',
    services: 'Services',
    portfolio: 'Portfolio',
    products: 'Produits Numériques',
    insights: 'Actualités',
    about: 'À Propos',
    contact: 'Contact',
    startProject: 'Démarrer un Projet',
    searchPlaceholder: 'Rechercher un service, projet, produit ou article...',
    searchLabel: 'Rechercher',
    menu: 'Menu',
    close: 'Fermer',
    admin: 'Admin',
  },
  home: {
    scrollCue: 'Défiler pour explorer',
    statYearsLabel: 'An(s) d’existence',
    statYearsSub: 'Fondé en nov. 2025',
    statProjectsLabel: 'Projets réalisés',
    statProjectsSub: 'Web, mobile & systèmes métiers',
    statProductsLabel: 'Produits numériques',
    statProductsSub: 'Plateformes développées en interne',
    statUptimeLabel: 'Disponibilité systèmes',
    statUptimeSub: 'Architecture cloud supervisée',
    servicesEyebrow: 'Expertises',
    servicesHeading: 'Ce Que Nous Faisons.',
    servicesSub:
      'Des pôles d’ingénierie dédiés pour résoudre durablement vos enjeux numériques.',
    viewAllServices: 'Voir tous les services',
    portfolioEyebrow: 'Réalisations',
    portfolioHeading: 'Projets Sélectionnés.',
    viewAllProjects: 'Voir tout le portfolio',
    productsEyebrow: 'Produits Numériques',
    productsHeading: 'Des Produits Conçus Pour Durablement Aider.',
    productsSub:
      'Des plateformes logicielles indépendantes développées et maintenues par Synkron IS.',
    viewAllProducts: 'Découvrir nos produits',
    partnersEyebrow: 'Écosystème',
    partnersHeading: 'Nos Partenaires & Collaborations.',
    partnersSub:
      'Nous accompagnons et collaborons avec des groupes industriels, opérateurs cloud et organisations de confiance.',
    partnersCta: 'Devenir Partenaire',
    whyEyebrow: 'Exigence',
    whyCta: 'Découvrir notre approche',
    processEyebrow: 'Méthode',
    processHeading: 'Notre Processus.',
    processCta: 'Lancer votre projet',
    techEyebrow: 'Stack Technique',
    techHeading: 'Technologies Maîtrisées.',
    techCta: 'Explorer nos expertises',
    insightsEyebrow: 'Publication',
    insightsHeading: 'Articles & Perspectives.',
    viewAllInsights: 'Tous les articles',
    faqEyebrow: 'Questions',
    faqHeading: 'Questions Fréquentes.',
    viewAllFaq: 'Consulter toute la FAQ',
    reviewsEyebrow: 'Avis Clients',
    reviewsHeading: 'Ce Que Disent Nos Clients.',
    reviewsSub: 'Retours vérifiés d’entreprises et de dirigeants accompagnés par Synkron IS.',
    reviewsVerifiedLabel: 'avis clients vérifiés',
    leaveReviewBtn: 'Laisser un Avis',
    cancelReviewBtn: 'Fermer',
    reviewFormTitle: 'Partagez Votre Expérience avec Synkron IS',
    reviewNameLabel: 'Nom Complet',
    reviewCompanyLabel: 'Entreprise / Organisation',
    reviewRoleLabel: 'Poste / Fonction',
    reviewProjectLabel: 'Projet ou Service concerné',
    reviewRatingLabel: 'Note',
    reviewQuoteLabel: 'Votre Avis',
    reviewQuotePlaceholder: 'Partagez votre retour sur notre collaboration ou nos solutions...',
    reviewSubmitBtn: 'Publier mon Avis',
    reviewSuccessTitle: 'Avis Enregistré',
    reviewSuccessBody: 'Merci pour votre témoignage ! Votre avis a bien été enregistré et publié.',
  },
  services: {
    eyebrow: 'Services',
    heading: 'Prestations d’Ingénierie & Conseil.',
    subtitle:
      'Du logiciel métier sur mesure à l’infrastructure cloud intégrée, nous concevons des systèmes alignés sur vos objectifs.',
    learnMore: 'Découvrir ce service',
    whatIs: 'Présentation',
    problemsSolved: 'Problématiques Résolues',
    ourSolutions: 'Solutions Déployées',
    capabilities: 'Capacités Clés',
    methodology: 'Méthodologie',
    technologies: 'Technologies Utilisées',
    relatedProjects: 'Réalisations Associées',
    faq: 'Questions Fréquentes',
    ctaTitle: 'Besoin de cette expertise pour votre organisation ?',
    ctaButton: 'Démarrer un Projet',
  },
  portfolio: {
    eyebrow: 'Portfolio',
    heading: 'Réalisations & Études de Cas.',
    subtitle:
      'Découvrez les logiciels métiers, portails web, applications mobiles et intégrations conçus par Synkron IS.',
    featuredHeading: 'Projets Mis en Avant',
    allHeading: 'Toutes les Réalisations',
    allFilter: 'Tous les Projets',
    overview: 'Présentation du Projet',
    objective: 'Objectif Principal',
    challenge: 'Le Défi',
    approach: 'Notre Démarche',
    solution: 'La Solution',
    features: 'Fonctionnalités Clés',
    technologies: 'Technologies Utilisées',
    visualShowcase: 'Galerie Visuelle',
    results: 'Résultats & Impact',
    projectInfo: 'Informations Projet',
    period: 'Période',
    type: 'Type de Projet',
    category: 'Catégorie',
    role: 'Rôle de Synkron IS',
    status: 'Statut',
    related: 'Autres Réalisations',
    ctaTitle: 'Un Projet Similaire ?',
    ctaSub: 'Partagez votre besoin et nos architectes vous proposeront un cadrage précis.',
    ctaButton: 'Démarrer un Projet',
    share: 'Copier le lien',
    copied: 'Lien copié',
    empty: 'Aucun projet dans cette catégorie pour le moment.',
    visitExternal: 'Visiter le projet',
    viewOnPlatform: 'Voir sur la plateforme',
  },
  products: {
    eyebrow: 'Produits Numériques',
    heading: 'Produits Développés par Synkron IS.',
    subtitle:
      'En complément de nos développements sur mesure, nous créons nos propres logiciels modulaires pensés pour la clarté et l’efficacité.',
    featuredHeading: 'Produits Phares',
    allHeading: 'Catalogue Produits',
    whyEyebrow: 'Philosophie Produit',
    whyHeading: 'Pourquoi Nos Produits ?',
    whyBody:
      'Chaque produit naît de problématiques terrain récurrentes, transformées en plateformes fiables, maintenues et prêtes à être déployées.',
    visitProduct: 'Visiter le produit',
    viewOnPlatform: 'Voir sur la plateforme',
    requestDemo: 'Demander une Démo',
    overview: 'Présentation Détaillée',
    problem: 'Le Problème',
    solution: 'Notre Solution',
    keyFeatures: 'Fonctionnalités Principales',
    screenshots: 'Aperçu des Interfaces',
    whoIsItFor: 'Public Cible',
    howItWorks: 'Comment Ça Marche',
    availability: 'Disponibilité',
    pricing: 'Offre Commerciale',
    faq: 'Questions Fréquentes',
    related: 'Autres Produits Synkron IS',
    ctaTitle: 'Vous souhaitez déployer ce produit ?',
    ctaButton: 'Découvrir le Produit',
  },
  about: {
    eyebrow: 'À Propos',
    heading: 'Une Ingénierie Logicielle Sobre et Fiable.',
    subtitle:
      'Synkron Informatics Services réunit rigueur architecturale et design d’interface soigné.',
    storyHeading: 'Qui Sommes-Nous',
    storyP1:
      'Synkron Informatics Services est né d’un constat simple : les entreprises méritent mieux que des outils standard rigides ou des systèmes complexes difficiles à maintenir.',
    storyP2:
      'À travers le développement logiciel sur mesure, le web, le mobile, le design UI/UX et nos propres produits numériques, nous privilégions la solidité technique et la clarté d’usage.',
    principlesHeading: 'Nos Principes',
    ctaTitle: 'Prêt à concrétiser votre projet ?',
    ctaButton: 'Démarrer un Projet',
  },
  insights: {
    eyebrow: 'Actualités & Articles',
    heading: 'Analyses Techniques & Produit.',
    subtitle:
      'Réflexions sur l’architecture logicielle, le design d’interface, le bilinguisme et l’infrastructure.',
    minRead: 'min de lecture',
    backToInsights: 'Retour aux articles',
    shareArticle: 'Partager l’article',
    relatedArticles: 'À lire également',
  },
  forms: {
    contactEyebrow: 'Contact',
    contactHeading: 'Parlons de Votre Besoin.',
    contactSubtitle:
      'Pour toute question générale, demande d’information ou prise de contact directe.',
    startEyebrow: 'Cadrage de Projet',
    startHeading: 'Démarrer un Projet.',
    startSubtitle:
      'Décrivez les grandes lignes de votre besoin afin que notre équipe vous adresse une réponse structurée.',
    nameLabel: 'Nom Complet',
    emailLabel: 'E-mail Professionnel',
    subjectLabel: 'Objet',
    phoneLabel: 'Téléphone / WhatsApp (optionnel)',
    companyLabel: 'Entreprise / Organisation',
    serviceLabel: 'Service ou Produit Souhaité',
    budgetLabel: 'Enveloppe Estimée',
    timelineLabel: 'Échéance Souhaitée',
    messageLabel: 'Message',
    namePlaceholder: 'Jean-Marc Kabongo',
    emailPlaceholder: 'vous@entreprise.com',
    subjectPlaceholder: 'Développement sur mesure, partenariat ou demande de devis',
    messagePlaceholder: 'Décrivez votre besoin, votre projet ou votre question...',
    homeContactEyebrow: 'Contact Direct',
    homeContactHeading: 'Échangeons sur Votre Projet.',
    homeContactSubtitle:
      'Écrivez directement à notre équipe d’ingénierie. Nous vous répondrons rapidement avec une proposition adaptée.',
    homeContactSuccessTitle: 'Message Envoyé avec Succès',
    homeContactSuccessBody:
      'Merci pour votre prise de contact. Notre équipe a bien reçu votre message et vous répondra très prochainement.',
    sendAnother: 'Envoyer un Autre Message',
    submitError: 'Impossible d’envoyer le message pour le moment. Veuillez réessayer.',
    submitContact: 'Envoyer le Message',
    submitProject: 'Envoyer la Demande',
    submitting: 'Envoi en cours...',
    requiredError: 'Veuillez remplir tous les champs obligatoires.',
    emailError: 'Veuillez saisir une adresse e-mail valide.',
    messageMinError: 'Veuillez saisir au moins 10 caractères.',
    thankYouHeading: 'Merci. Demande Enregistrée.',
    thankYouBody:
      'Votre demande a bien été transmise à notre équipe. Un responsable Synkron IS vous répondra rapidement.',
    backHome: 'Retour à l’accueil',
    exploreWork: 'Voir le portfolio',
  },
  footer: {
    explore: 'Navigation',
    services: 'Services',
    contact: 'Contact',
    newsletterTitle: 'Veille & Actualités',
    newsletterPlaceholder: 'vous@entreprise.com',
    newsletterButton: 'S’inscrire',
    newsletterDone: 'Inscription confirmée.',
    privacy: 'Politique de Confidentialité',
    terms: 'Conditions Générales',
    cookies: 'Politique de Cookies',
    faq: 'FAQ',
    adminLink: 'Administration',
    copyright: 'Synkron Informatics Services. Tous droits réservés.',
  },
  common: {
    backToHome: 'Retour à l’accueil',
    backToTop: 'Haut de page',
    whatsappTooltip: 'Discuter sur WhatsApp',
    noResults: 'Aucun résultat trouvé.',
    loading: 'Chargement...',
    cookieText:
      'Synkron IS utilise uniquement des stockages techniques essentiels et une mesure d’audience respectueuse.',
    cookieAccept: 'Accepter',
    cookiePolicyLink: 'Politique de Cookies',
    notFoundTitle: 'Page Introuvable',
    notFoundBody:
      'La page demandée n’existe pas ou a été déplacée.',
    notFoundCta: 'Retour à l’accueil',
    languageUnavailable:
      'Ce contenu est actuellement publié uniquement dans l’autre langue.',
    breadcrumbsHome: 'Accueil',
  },
};

@Injectable({providedIn: 'root'})
export class I18nService {
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);

  readonly lang = signal<Lang>('en');
  readonly dict = computed(() => (this.lang() === 'fr' ? FR_DICT : EN_DICT));

  constructor() {
    this.syncFromUrl(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncFromUrl(event.urlAfterRedirects);
      });
  }

  private syncFromUrl(url: string): void {
    if (url.startsWith('/fr')) {
      this.lang.set('fr');
      this.doc.documentElement.lang = 'fr';
    } else if (url.startsWith('/en')) {
      this.lang.set('en');
      this.doc.documentElement.lang = 'en';
    }
  }

  link(subPath: string): string {
    const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
    return `/${this.lang()}${clean === '/' ? '' : clean}`;
  }

  switchLanguage(targetLang: Lang): void {
    const currentUrl = this.router.url || '/en';
    this.lang.set(targetLang);
    this.doc.documentElement.lang = targetLang;
    if (currentUrl.startsWith('/en')) {
      this.router.navigateByUrl(currentUrl.replace(/^\/en/, `/${targetLang}`));
    } else if (currentUrl.startsWith('/fr')) {
      this.router.navigateByUrl(currentUrl.replace(/^\/fr/, `/${targetLang}`));
    } else {
      this.router.navigateByUrl(`/${targetLang}`);
    }
  }
}
