import {count} from 'drizzle-orm';
import {db} from './index';
import {
  articles,
  clientReviews,
  mediaAssets,
  products,
  projects,
  services,
  siteConfigs,
  teamMembers,
  users,
} from './schema';

const IMG_HERO = '/src/assets/images/hero_synkron_architecture_1795465447035.jpg';
const IMG_ERP = '/src/assets/images/portfolio_enterprise_erp_1795465446844.jpg';
const IMG_MOBILE = '/src/assets/images/portfolio_fintech_mobile_1795465448237.jpg';
const IMG_PRODUCT = '/src/assets/images/product_synkron_pulse_1795465448038.jpg';
const IMG_STUDIO = '/src/assets/images/about_studio_workspace_1795465448383.jpg';
const IMG_SUPERCAR = '/src/assets/images/project_supercar_motors_1796390624129.jpg';
const IMG_MOZ_MARKET = '/src/assets/images/product_moz_market_1796390624481.jpg';
const IMG_MOZ_LEARN = '/src/assets/images/product_moz_learn_1796390626422.jpg';
const IMG_EVENT_MASTER = '/src/assets/images/product_event_master_1796390625736.jpg';
const IMG_PHARMA_GEST = '/src/assets/images/product_pharma_gest_1796390625862.jpg';
const IMG_PHOTO_VIDEO = '/src/assets/images/service_photo_video_1796390626719.jpg';

let seededPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seededPromise) {
    seededPromise = runSeed().catch((err) => {
      seededPromise = null;
      throw err;
    });
  }
  return seededPromise;
}

async function seedClientReviewsIfEmpty(): Promise<void> {
  const [{value: reviewCount}] = await db.select({value: count()}).from(clientReviews);
  if (Number(reviewCount) > 0) return;
  await db.insert(clientReviews).values([
    {
      clientName: 'Jean-Luc Mbuyi',
      company: 'My Supercar Motors',
      roleEn: 'Managing Director',
      roleFr: 'Directeur Général',
      projectOrService: 'Web Applications',
      rating: 5,
      quoteEn:
        'Synkron IS delivered a fast, structured export platform connecting our inventory in Japan and Dubai directly with buyers across Central Africa. Communication and technical execution were exemplary.',
      quoteFr:
        'Synkron IS a livré une plateforme d’exportation rapide et structurée reliant nos stocks au Japon et à Dubaï directement aux acheteurs en Afrique centrale. La réactivité et la qualité technique ont été exemplaires.',
      avatarUrl: '',
      published: true,
      featured: true,
      sortOrder: 1,
    },
    {
      clientName: 'Sarah Kanku',
      company: 'Kora Distribution Group',
      roleEn: 'Operations Director',
      roleFr: 'Directrice des Opérations',
      projectOrService: 'Software Development',
      rating: 5,
      quoteEn:
        'Our multi-warehouse inventory and invoicing used to rely on disconnected spreadsheets. The custom ERP built by Synkron IS cut reconciliation delays dramatically and gave leadership real-time visibility.',
      quoteFr:
        'Notre gestion multi-entrepôts reposait sur des fichiers dispersés. L’ERP sur mesure conçu par Synkron IS a considérablement réduit nos délais et offert une visibilité en temps réel à la direction.',
      avatarUrl: '',
      published: true,
      featured: true,
      sortOrder: 2,
    },
    {
      clientName: 'David Mutombo',
      company: 'NovaPay Financial',
      roleEn: 'Head of Product',
      roleFr: 'Responsable Produit',
      projectOrService: 'Mobile App Development',
      rating: 5,
      quoteEn:
        'From UI/UX prototyping to production release, their engineering discipline stood out. Our mobile wallet adoption accelerated right after launch thanks to the clean, intuitive interface.',
      quoteFr:
        'Du prototypage UI/UX au déploiement en production, leur rigueur d’ingénierie a fait la différence. L’adoption de notre portefeuille mobile a décollé dès le lancement grâce à une interface fluide.',
      avatarUrl: '',
      published: true,
      featured: true,
      sortOrder: 3,
    },
    {
      clientName: 'Nadia Tshimanga',
      company: 'Atlas Freight Systems',
      roleEn: 'Logistics Coordinator',
      roleFr: 'Coordinatrice Logistique',
      projectOrService: 'Systems Integration',
      rating: 5,
      quoteEn:
        'Integrating customs tracking with client notifications transformed our daily workflow. Synkron IS listens closely to operational realities and ships dependable software.',
      quoteFr:
        'L’intégration du suivi douanier avec les notifications clients a transformé notre quotidien. Synkron IS comprend les réalités terrain et livre des systèmes fiables.',
      avatarUrl: '',
      published: true,
      featured: true,
      sortOrder: 4,
    },
  ]);
}

async function runSeed(): Promise<void> {
  await seedClientReviewsIfEmpty();
  const [{value: serviceCount}] = await db.select({value: count()}).from(services);
  if (Number(serviceCount) > 0) {
    return;
  }

  await db
    .insert(users)
    .values({
      uid: 'owner-bootstrap-placeholder',
      email: 'magik4080@gmail.com',
      name: 'Synkron Founder',
      role: 'super_admin',
      active: true,
    })
    .onConflictDoNothing();

  await db.insert(services).values([
    {
      slug: 'software-development',
      category: 'Software Engineering',
      icon: 'terminal',
      coverImage: IMG_ERP,
      technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Python', 'Docker'],
      relatedProjectSlugs: ['kora-enterprise-erp', 'helios-iot-gateway'],
      sortOrder: 1,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Software Development',
          tagline: 'Bespoke enterprise software engineered for operational clarity.',
          summary:
            'Custom desktop, cloud, and internal business systems tailored around your exact operational rules and compliance needs.',
          whatIs:
            'We design and build resilient custom software applications when off-the-shelf tools force your teams into slow workarounds. Every architecture is built for maintainability, strict security, and measurable productivity.',
          problemsSolved: [
            'Fragmented spreadsheets and manual data re-entry across departments',
            'Legacy monolithic software slowing down daily execution',
            'Rigid SaaS subscriptions that fail to match proprietary workflows',
            'Lack of real-time auditability and role-based governance',
          ],
          solutions: [
            {
              title: 'Management & Administrative Systems',
              description:
                'Unified back-office platforms centralizing operations, approvals, inventory, and reporting.',
            },
            {
              title: 'Custom ERP & CRM Platforms',
              description:
                'Modular business software designed around your customer lifecycle, billing rules, and team permissions.',
            },
            {
              title: 'Workflow & Process Automation',
              description:
                'Deterministic pipelines connecting approvals, document generation, and automated notifications.',
            },
            {
              title: 'Data Management Systems',
              description:
                'High-integrity relational databases with strict access controls, audit logs, and export tooling.',
            },
          ],
          capabilities: [
            'Domain-Driven System Architecture',
            'Role-Based Access Control & Audit Trails',
            'High-Availability Cloud & On-Premise Deployment',
            'Automated Test Suites & CI/CD Pipelines',
          ],
          methodology: [
            {
              step: '01. Operational Discovery',
              description:
                'Shadowing key workflows to map bottlenecks, edge cases, and compliance requirements.',
            },
            {
              step: '02. System Blueprint',
              description:
                'Defining data models, security boundaries, and interface wireframes before writing code.',
            },
            {
              step: '03. Iterative Engineering',
              description:
                'Two-week delivery milestones with staged test environments and transparent reviews.',
            },
            {
              step: '04. Hardening & Handover',
              description:
                'Load testing, team onboarding, documentation, and long-term technical maintenance.',
            },
          ],
          faqs: [
            {
              question: 'Do we own the source code of custom software?',
              answer:
                'Yes. Upon project completion, full intellectual property and repository ownership are transferred to your organization.',
            },
            {
              question: 'Can you modernize an existing legacy application?',
              answer:
                'Yes. We perform incremental migrations so your daily operations continue without disruption while modules are upgraded.',
            },
          ],
          seoTitle: 'Custom Software Development — Synkron IS',
          seoDescription:
            'Enterprise software development, custom ERP/CRM systems, and business workflow automation by Synkron Informatics Services.',
        },
        fr: {
          title: 'Développement Logiciel',
          tagline:
            'Des logiciels métiers sur mesure conçus pour la performance opérationnelle.',
          summary:
            'Conception et développement de logiciels personnalisés répondant précisément aux processus des entreprises et organisations.',
          whatIs:
            'Nous concevons des logiciels robustes lorsque les solutions standard imposent des compromis coûteux. Chaque architecture privilégie la maintenabilité, la sécurité et l’efficacité réelle des équipes.',
          problemsSolved: [
            'Dispersion des données dans des tableurs et saisies manuelles répétitives',
            'Logiciels anciens ralentissant l’exécution quotidienne',
            'Outils SaaS rigides inadaptés aux règles métier spécifiques',
            'Absence de traçabilité et de contrôle granulaire des accès',
          ],
          solutions: [
            {
              title: 'Logiciels de Gestion & Systèmes Administratifs',
              description:
                'Plateformes unifiées centralisant les opérations, validations, stocks et tableaux de bord.',
            },
            {
              title: 'ERP et CRM Personnalisés',
              description:
                'Systèmes modulaires alignés sur votre cycle client, votre facturation et vos permissions.',
            },
            {
              title: 'Automatisation des Processus',
              description:
                'Chaînes de traitement fiables reliant validations, génération documentaire et alertes.',
            },
            {
              title: 'Systèmes de Gestion de Données',
              description:
                'Bases relationnelles sécurisées avec journaux d’audit et outils d’exportation.',
            },
          ],
          capabilities: [
            'Architecture Orientée Domaine',
            'Contrôle d’Accès par Rôles & Audit',
            'Déploiement Cloud ou Sur Site Haute Disponibilité',
            'Tests Automatisés & Intégration Continue',
          ],
          methodology: [
            {
              step: '01. Audit Opérationnel',
              description:
                'Analyse détaillée des flux existants, points de friction et exigences réglementaires.',
            },
            {
              step: '02. Architecture & Modélisation',
              description:
                'Définition des schémas de données, de la sécurité et des maquettes fonctionnelles.',
            },
            {
              step: '03. Développement Itératif',
              description:
                'Livraisons régulières sur environnement de préproduction avec validation continue.',
            },
            {
              step: '04. Déploiement & Accompagnement',
              description:
                'Tests de charge, formation des équipes, documentation et maintenance évolutive.',
            },
          ],
          faqs: [
            {
              question: 'Sommes-nous propriétaires du code source ?',
              answer:
                'Oui. L’intégralité du code source et de la propriété intellectuelle vous est transférée.',
            },
            {
              question: 'Pouvez-vous moderniser un logiciel existant ?',
              answer:
                'Oui. Nous procédons par migration progressive afin de préserver la continuité de vos activités.',
            },
          ],
          seoTitle: 'Développement Logiciel Sur Mesure — Synkron IS',
          seoDescription:
            'Conception de logiciels de gestion, ERP/CRM personnalisés et automatisation des processus par Synkron IS.',
        },
      },
    },
    {
      slug: 'web-development',
      category: 'Web Engineering',
      icon: 'language',
      coverImage: IMG_HERO,
      technologies: ['Angular', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
      relatedProjectSlugs: ['atlas-logistics-portal', 'atelier-vanguard-studio'],
      sortOrder: 2,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Web Development',
          tagline: 'Fast, accessible web platforms built for conversion and scale.',
          summary:
            'Institutional websites, client portals, e-commerce architectures, and complex SaaS web applications.',
          whatIs:
            'Your web presence is often the first operational touchpoint between your organization and clients. We engineer modern web platforms combining editorial clarity, sub-second rendering, and rock-solid backend reliability.',
          problemsSolved: [
            'Slow, bloated websites losing search visibility and mobile visitors',
            'Generic templates failing to communicate institutional credibility',
            'Disconnected web portals lacking real-time database synchronization',
            'Security vulnerabilities and fragile third-party plugin stacks',
          ],
          solutions: [
            {
              title: 'Institutional & Corporate Platforms',
              description:
                'Bilingual, SEO-engineered digital flagships with full CMS control.',
            },
            {
              title: 'Interactive Web Applications',
              description:
                'Client portals, booking engines, and real-time collaborative dashboards.',
            },
            {
              title: 'E-Commerce Architectures',
              description:
                'Secure checkout flows, inventory synchronization, and payment gateway integration.',
            },
            {
              title: 'Performance & Security Audits',
              description:
                'Core Web Vitals optimization, SSR caching, and strict OWASP hardening.',
            },
          ],
          capabilities: [
            'Server-Side Rendering & Technical SEO',
            'Responsive Multi-Viewport Layouts',
            'Headless & Integrated CMS Systems',
            'Hardened Authentication & Payment Flows',
          ],
          methodology: [
            {
              step: '01. Content & Information Architecture',
              description:
                'Structuring user journeys, bilingual routes, and conversion funnels.',
            },
            {
              step: '02. Interface & Motion Craft',
              description:
                'Translating brand identity into clean responsive layouts and subtle transitions.',
            },
            {
              step: '03. Full-Stack Implementation',
              description:
                'Building frontend components, APIs, and database persistence.',
            },
            {
              step: '04. Launch & Search Indexing',
              description:
                'Lighthouse verification, XML sitemaps, analytics instrumentation, and rollout.',
            },
          ],
          faqs: [
            {
              question: 'Will we be able to edit pages without a developer?',
              answer:
                'Yes. Our platforms include a dedicated administration portal to manage text, media, projects, and translations.',
            },
          ],
          seoTitle: 'Web Development & Portals — Synkron IS',
          seoDescription:
            'High-performance corporate websites, SaaS web applications, and e-commerce engineering by Synkron IS.',
        },
        fr: {
          title: 'Développement Web',
          tagline: 'Des plateformes web rapides, accessibles et conçues pour durer.',
          summary:
            'Sites institutionnels, portails clients, architectures e-commerce et applications web complexes.',
          whatIs:
            'Votre plateforme web est le point de rencontre principal avec vos clients et partenaires. Nous développons des sites et applications web rapides, sécurisés et administrables.',
          problemsSolved: [
            'Sites lents pénalisés sur Google et sur mobile',
            'Modèles génériques ne reflétant pas le sérieux de l’entreprise',
            'Portails web déconnectés des systèmes internes',
            'Dépendances fragiles et failles de sécurité',
          ],
          solutions: [
            {
              title: 'Sites Institutionnels & Commerciaux',
              description:
                'Vitrines bilingues optimisées pour le référencement et pilotées par CMS.',
            },
            {
              title: 'Applications Web Interactives',
              description:
                'Portails clients, espaces de réservation et tableaux de bord temps réel.',
            },
            {
              title: 'Solutions E-Commerce',
              description:
                'Parcours d’achat fluides, gestion des stocks et intégration de paiements sécurisés.',
            },
            {
              title: 'Performance & Sécurité',
              description:
                'Rendu serveur optimisé, accessibilité et protection applicative stricte.',
            },
          ],
          capabilities: [
            'Rendu Serveur (SSR) & SEO Technique',
            'Design Responsive Multi-Écrans',
            'Systèmes CMS Sur Mesure',
            'Sécurité Web & Intégration Paiement',
          ],
          methodology: [
            {
              step: '01. Architecture de l’Information',
              description:
                'Organisation des parcours utilisateurs, langues et objectifs commerciaux.',
            },
            {
              step: '02. Design & Ergonomie',
              description:
                'Création d’interfaces claires, élégantes et adaptées à chaque format d’écran.',
            },
            {
              step: '03. Développement Full-Stack',
              description:
                'Réalisation du frontend, des API et du stockage de données.',
            },
            {
              step: '04. Mise en Ligne & Indexation',
              description:
                'Contrôle qualité, sitemaps XML, mesure d’audience et déploiement.',
            },
          ],
          faqs: [
            {
              question: 'Pouvons-nous modifier les contenus sans toucher au code ?',
              answer:
                'Oui. Chaque plateforme inclut une interface d’administration claire pour gérer textes, médias et traductions.',
            },
          ],
          seoTitle: 'Développement Web Professionnel — Synkron IS',
          seoDescription:
            'Création de sites institutionnels, applications web et solutions e-commerce performantes par Synkron IS.',
        },
      },
    },
    {
      slug: 'mobile-app-development',
      category: 'Mobile Engineering',
      icon: 'smartphone',
      coverImage: IMG_MOBILE,
      technologies: ['Kotlin', 'Swift', 'Flutter', 'React Native', 'Firebase'],
      relatedProjectSlugs: ['novapay-mobile-wallet'],
      sortOrder: 3,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Mobile App Development',
          tagline: 'Native and cross-platform mobile experiences users rely on daily.',
          summary:
            'Android, iOS, and cross-platform applications built with fluid gestures, offline resilience, and secure synchronization.',
          whatIs:
            'Mobile software demands disciplined ergonomics, battery efficiency, and reliable offline-first behavior. We craft iOS and Android applications that feel natural in the hand and integrate seamlessly with your backend.',
          problemsSolved: [
            'Clunky mobile web wrappers with sluggish navigation',
            'Data loss when field teams operate in low-connectivity environments',
            'Inconsistent experience between iOS and Android releases',
            'High App Store rejection risk due to compliance gaps',
          ],
          solutions: [
            {
              title: 'Native Android & iOS Applications',
              description:
                'Platform-specific engineering leveraging hardware biometrics, camera, and push notifications.',
            },
            {
              title: 'Cross-Platform Apps',
              description:
                'Shared codebase architectures delivering 60fps performance across both mobile ecosystems.',
            },
            {
              title: 'Offline-First Synchronization',
              description:
                'Local persistence with deterministic conflict resolution once connectivity resumes.',
            },
          ],
          capabilities: [
            'Biometric & Token Security',
            'Real-Time Push & Background Sync',
            'App Store & Play Store Publishing',
            'Mobile Telemetry & Crash Diagnostics',
          ],
          methodology: [
            {
              step: '01. Mobile Flow Mapping',
              description: 'Optimizing thumb zones, onboarding speed, and offline scenarios.',
            },
            {
              step: '02. Interactive Prototype',
              description: 'Validating touch ergonomics on physical devices early.',
            },
            {
              step: '03. Native / Cross-Platform Build',
              description: 'Clean modular engineering with automated UI verification.',
            },
            {
              step: '04. Store Release & Monitoring',
              description: 'Store compliance review, phased rollout, and active updates.',
            },
          ],
          faqs: [
            {
              question: 'Should we choose native or cross-platform?',
              answer:
                'We recommend cross-platform for unified feature velocity and native Kotlin/Swift when deep hardware or ultra-low-latency demands exist.',
            },
          ],
          seoTitle: 'Mobile App Development — Synkron IS',
          seoDescription:
            'iOS, Android, and cross-platform mobile engineering designed for speed and reliability by Synkron IS.',
        },
        fr: {
          title: 'Développement Mobile',
          tagline: 'Applications iOS et Android fluides, fiables et pensées pour le terrain.',
          summary:
            'Applications natives et multiplateformes dotées d’une ergonomie soignée et d’une synchronisation sécurisée.',
          whatIs:
            'Une application mobile réussie exige réactivité, sobriété énergétique et tolérance aux coupures réseau. Nous concevons des applications iOS et Android adaptées aux usages réels.',
          problemsSolved: [
            'Interfaces mobiles lentes ou peu ergonomiques',
            'Perte de données lorsque les équipes travaillent hors connexion',
            'Écarts de qualité entre versions iOS et Android',
            'Complexité de publication sur les stores officiels',
          ],
          solutions: [
            {
              title: 'Applications Natives Android & iOS',
              description:
                'Exploitation optimale de la biométrie, de la caméra et des notifications système.',
            },
            {
              title: 'Développement Cross-Platform',
              description:
                'Base de code unifiée offrant une fluidité native sur les deux plateformes.',
            },
            {
              title: 'Mode Hors-Ligne & Synchronisation',
              description:
                'Stockage local sécurisé et resynchronisation automatique dès le retour du réseau.',
            },
          ],
          capabilities: [
            'Authentification Biométrique',
            'Notifications Push & Temps Réel',
            'Publication App Store & Google Play',
            'Maintenance & Suivi de Stabilité',
          ],
          methodology: [
            {
              step: '01. Parcours Mobiles',
              description: 'Optimisation des gestes, de la lisibilité et des cas hors connexion.',
            },
            {
              step: '02. Prototypage Tactile',
              description: 'Validation directe sur smartphones iOS et Android.',
            },
            {
              step: '03. Développement & Tests',
              description: 'Architecture modulaire et tests sur multiples résolutions.',
            },
            {
              step: '04. Déploiement Stores',
              description: 'Préparation des fiches stores, validation et suivi post-lancement.',
            },
          ],
          faqs: [
            {
              question: 'Natif ou cross-platform : que recommandez-vous ?',
              answer:
                'Le cross-platform offre un excellent ratio coût/vitesse pour la majorité des besoins, tandis que le natif s’impose pour les usages matériels avancés.',
            },
          ],
          seoTitle: 'Développement d’Applications Mobiles — Synkron IS',
          seoDescription:
            'Création d’applications Android, iOS et multiplateformes par Synkron Informatics Services.',
        },
      },
    },
    {
      slug: 'ui-ux-design',
      category: 'Product Design',
      icon: 'design_services',
      coverImage: IMG_PRODUCT,
      technologies: ['Figma', 'Design Systems', 'WCAG AA', 'Prototyping'],
      relatedProjectSlugs: ['medisync-clinical-ux', 'atelier-vanguard-studio'],
      sortOrder: 4,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'UI/UX Design',
          tagline: 'Human-centered interfaces uniting visual restraint and effortless clarity.',
          summary:
            'User research, wireframing, interactive prototyping, interface craft, and scalable design systems.',
          whatIs:
            'Great software fails when users cannot immediately understand how to act. Our design practice turns complex workflows into calm, self-evident interfaces inspired by timeless industrial design principles.',
          problemsSolved: [
            'High user drop-off during onboarding or checkout',
            'Inconsistent screens created ad-hoc without a design system',
            'Cognitive overload on data-heavy enterprise tools',
            'Accessibility barriers excluding users or failing audits',
          ],
          solutions: [
            {
              title: 'User Research & Journey Audits',
              description:
                'Identifying friction points through task analysis and heuristic evaluations.',
            },
            {
              title: 'Wireframing & Interactive Prototypes',
              description:
                'Rapid clickable architectures tested before engineering investment begins.',
            },
            {
              title: 'Interface Design & Design Systems',
              description:
                'Tokenized typography, spacing, and reusable component libraries ready for code.',
            },
          ],
          capabilities: [
            'Information Architecture',
            'Multi-Theme Design Tokens',
            'WCAG AA Accessibility Compliance',
            'Developer-Ready Component Specs',
          ],
          methodology: [
            {
              step: '01. Research & Alignment',
              description: 'Clarifying user goals, domain constraints, and success criteria.',
            },
            {
              step: '02. Structural Wireframes',
              description: 'Locking hierarchy and navigation before visual styling.',
            },
            {
              step: '03. High-Fidelity Visual Craft',
              description: 'Refining contrast, typography, states, and micro-interactions.',
            },
            {
              step: '04. Design System Handover',
              description: 'Documenting tokens, variants, and responsive behaviors for engineering.',
            },
          ],
          faqs: [
            {
              question: 'Can you redesign an existing product without breaking user habits?',
              answer:
                'Yes. We preserve familiar mental models while systematically removing friction and elevating visual hierarchy.',
            },
          ],
          seoTitle: 'UI/UX Product Design — Synkron IS',
          seoDescription:
            'User research, design systems, prototyping, and refined interface design by Synkron IS.',
        },
        fr: {
          title: 'Design UI/UX',
          tagline: 'Des interfaces épurées alliant rigueur esthétique et simplicité d’usage.',
          summary:
            'Recherche utilisateur, wireframing, prototypage interactif, design d’interface et design systems durables.',
          whatIs:
            'Un logiciel performant perd sa valeur s’il reste difficile à prendre en main. Notre équipe transforme des processus complexes en parcours intuitifs, lisibles et agréables.',
          problemsSolved: [
            'Abandons élevés lors de l’inscription ou des formulaires',
            'Incohérence visuelle entre les différents écrans d’un produit',
            'Surcharge cognitive sur les outils métiers riches en données',
            'Défauts d’accessibilité et de lisibilité mobile',
          ],
          solutions: [
            {
              title: 'Recherche Utilisateur & Audits UX',
              description:
                'Identification des points de blocage par l’analyse des tâches réelles.',
            },
            {
              title: 'Wireframing & Prototypage',
              description:
                'Maquettes interactives testées en amont pour sécuriser les choix fonctionnels.',
            },
            {
              title: 'Design Systems & Interfaces',
              description:
                'Systèmes de composants cohérents, documentés et prêts pour le développement.',
            },
          ],
          capabilities: [
            'Architecture de l’Information',
            'Bibliothèques de Composants Réutilisables',
            'Conformité Accessibilité WCAG AA',
            'Direction Artistique Numérique',
          ],
          methodology: [
            {
              step: '01. Compréhension des Usages',
              description: 'Étude des profils utilisateurs et des objectifs métier.',
            },
            {
              step: '02. Zonage & Wireframes',
              description: 'Validation de la structure et de la hiérarchie des contenus.',
            },
            {
              step: '03. Direction Visuelle',
              description: 'Travail typographique, contrastes, états interactifs et responsive.',
            },
            {
              step: '04. Transmission Technique',
              description: 'Spécifications détaillées et accompagnement des développeurs.',
            },
          ],
          faqs: [
            {
              question: 'Pouvez-vous refondre une interface sans perturber nos utilisateurs actuels ?',
              answer:
                'Oui. Nous conservons les repères essentiels tout en simplifiant les étapes et en modernisant l’ergonomie.',
            },
          ],
          seoTitle: 'Design UI/UX & Design Systems — Synkron IS',
          seoDescription:
            'Conception d’interfaces modernes, prototypage et design systems par Synkron IS.',
        },
      },
    },
    {
      slug: 'it-solutions',
      category: 'Infrastructure & Advisory',
      icon: 'dns',
      coverImage: IMG_STUDIO,
      technologies: ['Google Cloud', 'Linux', 'Docker', 'Nginx', 'Zero-Trust'],
      relatedProjectSlugs: ['kora-enterprise-erp'],
      sortOrder: 5,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'IT Solutions',
          tagline: 'Reliable digital infrastructure, cloud architecture, and technical advisory.',
          summary:
            'Technology consulting, cloud migration, security hardening, and continuous technical operations.',
          whatIs:
            'Sustainable digital transformation requires dependable foundations. We advise organizations on technology choices, deploy cloud infrastructure, and establish resilient backup and monitoring practices.',
          problemsSolved: [
            'Unpredictable server downtime and lack of automated backups',
            'Overprovisioned cloud bills without architectural governance',
            'Unclear technical roadmaps when scaling teams or systems',
            'Delayed incident resolution with no dedicated technical partner',
          ],
          solutions: [
            {
              title: 'Technology Consulting',
              description:
                'Vendor-neutral architecture reviews, stack selection, and digital transformation roadmaps.',
            },
            {
              title: 'Cloud & Digital Infrastructure',
              description:
                'Containerized deployments, automated backups, SSL/TLS, and private networking.',
            },
            {
              title: 'Technical Implementation & Support',
              description:
                'Structured maintenance, security patching, and responsive engineering assistance.',
            },
          ],
          capabilities: [
            'Cloud Architecture & Cost Governance',
            'Automated Backup & Disaster Recovery',
            'Security Hardening & Access Auditing',
            'Managed Technical Support',
          ],
          methodology: [
            {
              step: '01. Infrastructure Audit',
              description: 'Evaluating uptime risks, costs, and security posture.',
            },
            {
              step: '02. Modernization Plan',
              description: 'Defining pragmatic upgrades with zero unscheduled downtime.',
            },
            {
              step: '03. Deployment & Automation',
              description: 'Codifying environments for repeatable, verifiable builds.',
            },
            {
              step: '04. Ongoing Stewardship',
              description: 'Proactive updates, health checks, and capacity planning.',
            },
          ],
          faqs: [
            {
              question: 'Do you support hybrid cloud and on-premise environments?',
              answer:
                'Yes. We design architectures spanning cloud providers and local enterprise infrastructure.',
            },
          ],
          seoTitle: 'IT Solutions & Consulting — Synkron IS',
          seoDescription:
            'Technology consulting, digital infrastructure, cloud deployment, and IT support by Synkron IS.',
        },
        fr: {
          title: 'Solutions IT',
          tagline: 'Conseil technologique, infrastructure fiable et accompagnement continu.',
          summary:
            'Audit technique, déploiement d’infrastructure numérique, sécurisation cloud et support opérationnel.',
          whatIs:
            'La performance numérique repose sur des fondations solides. Nous accompagnons les organisations dans leurs choix d’architecture, la mise en place d’infrastructures cloud et la continuité de service.',
          problemsSolved: [
            'Pannes imprévues et absence de sauvegardes automatisées',
            'Coûts cloud mal maîtrisés faute de gouvernance technique',
            'Manque de visibilité sur les évolutions technologiques à prioriser',
            'Temps de réponse trop lents lors d’incidents critiques',
          ],
          solutions: [
            {
              title: 'Conseil Technologique',
              description:
                'Audits d’architecture, choix d’outils durables et feuilles de route techniques.',
            },
            {
              title: 'Infrastructure Numérique & Cloud',
              description:
                'Déploiements conteneurisés, sauvegardes vérifiées et sécurisation réseau.',
            },
            {
              title: 'Support & Maintenance Technique',
              description:
                'Mises à jour préventives, supervision et assistance réactive.',
            },
          ],
          capabilities: [
            'Architecture Cloud & Optimisation des Coûts',
            'Sauvegardes & Plans de Reprise',
            'Sécurisation des Accès & Certificats',
            'Support Technique Dédié',
          ],
          methodology: [
            {
              step: '01. Diagnostic Technique',
              description: 'Évaluation de la fiabilité, des risques et des coûts existants.',
            },
            {
              step: '02. Plan de Modernisation',
              description: 'Priorisation des actions sans interruption de service.',
            },
            {
              step: '03. Mise en Œuvre',
              description: 'Déploiement automatisé et documentation complète.',
            },
            {
              step: '04. Suivi Continu',
              description: 'Maintenance évolutive, veille sécurité et accompagnement.',
            },
          ],
          faqs: [
            {
              question: 'Intervenez-vous aussi sur des infrastructures hybrides ?',
              answer:
                'Oui, nous gérons aussi bien les environnements cloud que les serveurs locaux d’entreprise.',
            },
          ],
          seoTitle: 'Solutions IT & Infrastructure — Synkron IS',
          seoDescription:
            'Conseil informatique, infrastructure cloud et support technique professionnel par Synkron IS.',
        },
      },
    },
    {
      slug: 'systems-integration',
      category: 'Connectivity & Data',
      icon: 'hub',
      coverImage: IMG_PRODUCT,
      technologies: ['REST / GraphQL', 'Webhooks', 'PostgreSQL', 'OAuth 2.0', 'Queues'],
      relatedProjectSlugs: ['atlas-logistics-portal', 'helios-iot-gateway'],
      sortOrder: 6,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Systems Integration',
          tagline: 'Unifying your applications, APIs, and databases into one coherent flow.',
          summary:
            'API integration, bidirectional data synchronization, legacy connectors, and reliable event pipelines.',
          whatIs:
            'Modern businesses rely on multiple specialized tools—accounting, CRM, logistics, payments, and internal databases. We eliminate manual bridges by engineering secure, fault-tolerant integrations.',
          problemsSolved: [
            'Isolated software silos causing conflicting customer or stock records',
            'Fragile manual CSV imports breaking daily reporting',
            'Delayed order or payment reconciliation across platforms',
            'Unsecured point-to-point scripts with no error recovery',
          ],
          solutions: [
            {
              title: 'API & Webhook Engineering',
              description:
                'Clean REST and event-driven interfaces with idempotency, retries, and signature verification.',
            },
            {
              title: 'Application & ERP Integration',
              description:
                'Connecting accounting, CRM, payment providers, and operational portals seamlessly.',
            },
            {
              title: 'Database Synchronization',
              description:
                'Consistent schema mapping and deterministic sync pipelines across distributed data stores.',
            },
          ],
          capabilities: [
            'Idempotent Webhook Processing',
            'Dead-Letter Queues & Recovery',
            'OAuth 2.0 & Mutual TLS Security',
            'Real-Time & Scheduled Sync Pipelines',
          ],
          methodology: [
            {
              step: '01. Data Contract Mapping',
              description: 'Cataloging schemas, rate limits, and source-of-truth rules.',
            },
            {
              step: '02. Connector Architecture',
              description: 'Designing fault-tolerant queues with full payload auditability.',
            },
            {
              step: '03. Sandbox Verification',
              description: 'Testing edge cases, timeouts, and duplicate event handling.',
            },
            {
              step: '04. Production Rollout',
              description: 'Observable deployment with alerting on anomaly thresholds.',
            },
          ],
          faqs: [
            {
              question: 'What happens if a third-party API goes temporarily offline?',
              answer:
                'Our integration pipelines queue failed deliveries safely and retry with exponential backoff so no transaction is lost.',
            },
          ],
          seoTitle: 'Systems & API Integration — Synkron IS',
          seoDescription:
            'Enterprise API integration, database synchronization, and connected software ecosystems by Synkron IS.',
        },
        fr: {
          title: 'Intégration de Systèmes',
          tagline: 'Connectez vos applications, API et bases de données en toute fiabilité.',
          summary:
            'Intégration d’API, synchronisation de bases de données, connecteurs ERP et flux événementiels sécurisés.',
          whatIs:
            'Les organisations utilisent de nombreux outils spécialisés qui doivent communiquer sans friction. Nous supprimons les ressaisies manuelles grâce à des intégrations robustes et traçables.',
          problemsSolved: [
            'Silos logiciels provoquant des données contradictoires',
            'Imports CSV manuels fragiles et chronophages',
            'Délais de rapprochement entre paiements, stocks et facturation',
            'Scripts ponctuels non sécurisés sans reprise sur erreur',
          ],
          solutions: [
            {
              title: 'Intégration d’API & Webhooks',
              description:
                'Interfaces REST et événementielles fiables avec vérification de signature et reprise automatique.',
            },
            {
              title: 'Connexion d’Applications & ERP',
              description:
                'Liaison fluide entre comptabilité, CRM, passerelles de paiement et portails métiers.',
            },
            {
              title: 'Synchronisation de Données',
              description:
                'Mapping rigoureux et cohérence garantie entre bases de données distribuées.',
            },
          ],
          capabilities: [
            'Traitement Idempotent des Événements',
            'Files de Reprise sur Erreur',
            'Sécurité OAuth 2.0 & Chiffrement',
            'Synchronisation Temps Réel ou Planifiée',
          ],
          methodology: [
            {
              step: '01. Cartographie des Flux',
              description: 'Identification des sources de vérité et contraintes techniques.',
            },
            {
              step: '02. Architecture de Connecteurs',
              description: 'Conception de pipelines résilients et auditables.',
            },
            {
              step: '03. Tests en Environnement Isolé',
              description: 'Validation des cas limites, coupures réseau et doublons.',
            },
            {
              step: '04. Mise en Production',
              description: 'Déploiement supervisé avec alertes en cas d’anomalie.',
            },
          ],
          faqs: [
            {
              question: 'Que se passe-t-il si une API partenaire est temporairement indisponible ?',
              answer:
                'Les messages sont mis en file d’attente sécurisée puis réémis automatiquement sans perte de données.',
            },
          ],
          seoTitle: 'Intégration de Systèmes & API — Synkron IS',
          seoDescription:
            'Interconnexion d’applications, API et synchronisation de bases de données par Synkron IS.',
        },
      },
    },
    {
      slug: 'photography-videography',
      category: 'Creative & Media Production',
      icon: 'photo_camera',
      coverImage: IMG_PHOTO_VIDEO,
      technologies: ['4K Cinema', 'DaVinci Resolve', 'Lightroom', 'Adobe Premiere', 'Drone FPV'],
      relatedProjectSlugs: ['my-supercar-motors'],
      sortOrder: 7,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Photography & Videography',
          tagline: 'High-impact commercial visuals, corporate film production, and event coverage.',
          summary:
            'Professional photography, 4K promotional videos, product shoots, and corporate storytelling tailored for modern brands.',
          whatIs:
            'Strong engineering and products deserve visual storytelling at the same standard. Our creative production team directs commercial photo shoots, executive portraits, product films, and event coverage designed for web, social, and corporate communication.',
          problemsSolved: [
            'Generic stock imagery that weakens brand trust and recognition',
            'Low-engagement product launches without dedicated video assets',
            'Inconsistent visual quality across digital platforms and print materials',
            'Lack of cohesive coverage for corporate summits, showrooms, and brand events',
          ],
          solutions: [
            {
              title: 'Commercial & Product Photography',
              description:
                'Studio and on-location photography for vehicles, retail catalogs, teams, and corporate spaces.',
            },
            {
              title: '4K Brand & Promotional Videography',
              description:
                'Scripted brand films, product teasers, testimonials, and vertical formats optimized for social reach.',
            },
            {
              title: 'Event Coverage & Post-Production',
              description:
                'Multi-camera capture for conferences and launches with color grading, sound design, and motion graphics.',
            },
          ],
          capabilities: [
            '4K Video Production & Color Grading',
            'Commercial & Automotive Photography',
            'Corporate & Executive Portraiture',
            'Motion Graphics & Social Video Cuts',
          ],
          methodology: [
            {
              step: '01. Creative Brief & Shot List',
              description: 'Defining visual mood, locations, key messages, and deliverables.',
            },
            {
              step: '02. Production & Direction',
              description: 'On-site lighting, multi-angle filming, and guided photography sessions.',
            },
            {
              step: '03. Editing & Color Grading',
              description: 'Precision retouching, audio mastering, and cinematic finishing.',
            },
            {
              step: '04. Multi-Format Delivery',
              description: 'Delivering web, social, and print-ready exports organized for immediate use.',
            },
          ],
          faqs: [
            {
              question: 'Do you handle both filming and post-production editing?',
              answer:
                'Yes. Synkron IS manages the entire workflow from creative direction and shooting to editing, color grading, and final exports.',
            },
          ],
          seoTitle: 'Photography & Videography — Synkron IS',
          seoDescription:
            'Commercial photography, 4K brand videography, and event production services by Synkron IS.',
        },
        fr: {
          title: 'Photographie & Vidéographie',
          tagline: 'Des productions visuelles percutantes pour valoriser votre marque et vos produits.',
          summary:
            'Reportages photo professionnels, vidéos promotionnelles 4K, shooting produits et couverture événementielle.',
          whatIs:
            'Une offre technologique ou commerciale d’excellence mérite une image à la hauteur. Notre pôle média réalise des séances photo professionnelles, films d’entreprise, présentations produits et captations événementielles prêts pour le web et les réseaux sociaux.',
          problemsSolved: [
            'Visuels génériques qui nuisent à la crédibilité et à l’identité de marque',
            'Lancements de produits ou services sans supports vidéo engageants',
            'Manque de cohérence visuelle entre site web, réseaux sociaux et supports print',
            'Absence de couverture professionnelle lors de conférences et événements d’entreprise',
          ],
          solutions: [
            {
              title: 'Photographie Commerciale & Corporate',
              description:
                'Prises de vue en studio ou sur site pour vos équipes, locaux, véhicules et catalogues.',
            },
            {
              title: 'Vidéographie 4K & Films de Marque',
              description:
                'Spots publicitaires, présentations produits, interviews clients et formats courts dynamiques.',
            },
            {
              title: 'Couverture Événementielle & Montage',
              description:
                'Captation multi-caméras, étalonnage cinéma, mixage audio et habillage graphique.',
            },
          ],
          capabilities: [
            'Production Vidéo 4K & Étalonnage',
            'Shooting Produits & Automobile',
            'Portraits Corporate & Reportages',
            'Montage, Sound Design & Formats Sociaux',
          ],
          methodology: [
            {
              step: '01. Brief & Repérage',
              description: 'Définition de la ligne artistique, du découpage et des objectifs.',
            },
            {
              step: '02. Tournage & Prises de Vue',
              description: 'Mise en lumière soignée, cadrage multi-angles et direction sur site.',
            },
            {
              step: '03. Post-Production',
              description: 'Retouche photo, montage rythmé, étalonnage et sound design.',
            },
            {
              step: '04. Livraison Multi-Formats',
              description: 'Remise des visuels optimisés pour votre site web, campagnes et écrans.',
            },
          ],
          faqs: [
            {
              question: 'Prenez-vous en charge le tournage ainsi que le montage complet ?',
              answer:
                'Oui. Nous assurons toute la chaîne de production, de la préparation créative jusqu’aux exports finaux prêts à diffuser.',
            },
          ],
          seoTitle: 'Photographie & Vidéographie — Synkron IS',
          seoDescription:
            'Services professionnels de photographie, production vidéo 4K et couverture événementielle par Synkron IS.',
        },
      },
    },
    {
      slug: 'digital-marketing',
      category: 'Growth & Digital Strategy',
      icon: 'campaign',
      coverImage: IMG_PRODUCT,
      technologies: ['Google Ads', 'Meta Ads', 'SEO/Analytics', 'CRM Funnels', 'Content Strategy'],
      relatedProjectSlugs: ['my-supercar-motors'],
      sortOrder: 8,
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Digital Marketing',
          tagline: 'Data-driven acquisition, brand visibility, and measurable customer growth.',
          summary:
            'SEO optimization, paid media campaigns, social media management, and conversion-focused digital strategy.',
          whatIs:
            'Building a great website or product is only half the journey—customers need to find and trust you. We design structured acquisition campaigns, search visibility strategies, and conversion funnels aligned with measurable commercial objectives.',
          problemsSolved: [
            'Strong products and websites receiving low qualified traffic',
            'Ad spend wasted on poorly targeted campaigns with unclear ROI',
            'Inconsistent social media presence that fails to convert inquiries',
            'Lack of analytics visibility across acquisition channels',
          ],
          solutions: [
            {
              title: 'Search Engine Optimization (SEO)',
              description:
                'Technical audits, keyword positioning, and structured content for sustainable organic visibility.',
            },
            {
              title: 'Targeted Paid Media (Meta & Google Ads)',
              description:
                'Audience segmentation, ad creative testing, and conversion tracking to lower acquisition costs.',
            },
            {
              title: 'Social Media & Content Strategy',
              description:
                'Editorial calendars, brand storytelling, and lead-capture workflows connected to WhatsApp and CRM.',
            },
          ],
          capabilities: [
            'SEO & Local Search Positioning',
            'Paid Acquisition & Retargeting',
            'Editorial & Social Media Management',
            'Conversion Analytics & Funnel Optimization',
          ],
          methodology: [
            {
              step: '01. Market & Audience Audit',
              description: 'Analyzing competitors, buyer intent, and existing conversion paths.',
            },
            {
              step: '02. Campaign & Funnel Setup',
              description: 'Structuring landing pages, tracking pixels, and ad creatives.',
            },
            {
              step: '03. Launch & Optimization',
              description: 'Continuous A/B testing, bid refinement, and budget allocation.',
            },
            {
              step: '04. Transparent Reporting',
              description: 'Clear monthly KPI reviews focused on leads, cost per acquisition, and growth.',
            },
          ],
          faqs: [
            {
              question: 'Can digital marketing campaigns connect directly to WhatsApp or our website?',
              answer:
                'Yes. We structure landing pages and ad campaigns to drive qualified leads directly to your site forms or WhatsApp business desk.',
            },
          ],
          seoTitle: 'Digital Marketing — Synkron IS',
          seoDescription:
            'SEO, paid advertising, social media growth, and conversion strategy by Synkron IS.',
        },
        fr: {
          title: 'Marketing Numérique',
          tagline: 'Visibilité ciblée, acquisition qualifiée et croissance mesurable de votre activité.',
          summary:
            'Référencement SEO, campagnes publicitaires Meta & Google Ads, stratégie réseaux sociaux et tunnels de conversion.',
          whatIs:
            'Concevoir un excellent site ou produit ne suffit pas : il faut attirer les bons clients et transformer leur intérêt en demandes concrètes. Nous pilotons votre présence digitale avec des campagnes structurées, un suivi analytique rigoureux et des contenus orientés conversion.',
          problemsSolved: [
            'Sites web performants mais manquant de trafic qualifié et de visibilité',
            'Budgets publicitaires dépensés sans ciblage précis ni retour mesurable',
            'Communication irrégulière sur les réseaux sociaux sans génération de prospects',
            'Absence d’indicateurs clairs pour suivre l’origine des ventes et contacts',
          ],
          solutions: [
            {
              title: 'Référencement Naturel (SEO)',
              description:
                'Optimisation technique, sémantique et locale pour positionner durablement vos services sur Google.',
            },
            {
              title: 'Publicité Ciblée (Meta & Google Ads)',
              description:
                'Création de campagnes performantes avec tests visuels et suivi précis du coût par prospect.',
            },
            {
              title: 'Gestion des Réseaux Sociaux & Contenu',
              description:
                'Calendriers éditoriaux, création de contenus visuels et conversion directe vers WhatsApp ou votre site.',
            },
          ],
          capabilities: [
            'Stratégie SEO & Visibilité Locale',
            'Campagnes Sponsorisées & Retargeting',
            'Social Media & Marketing de Contenu',
            'Tracking Analytique & Optimisation Conversion',
          ],
          methodology: [
            {
              step: '01. Audit & Positionnement',
              description: 'Analyse de votre marché, de vos concurrents et des requêtes clients.',
            },
            {
              step: '02. Mise en Place & Tracking',
              description: 'Configuration des pixels, pages d’atterrissage et visuels publicitaires.',
            },
            {
              step: '03. Pilotage & Optimisation',
              description: 'Ajustements continus des audiences, messages et enchères.',
            },
            {
              step: '04. Reporting Clair',
              description: 'Bilans réguliers centrés sur les contacts générés et le retour sur investissement.',
            },
          ],
          faqs: [
            {
              question: 'Pouvez-vous orienter les campagnes directement vers WhatsApp ou notre site ?',
              answer:
                'Oui. Nos campagnes sont configurées pour générer des prises de contact directes via votre formulaire web ou votre ligne WhatsApp.',
            },
          ],
          seoTitle: 'Marketing Numérique — Synkron IS',
          seoDescription:
            'Stratégie digitale, SEO, publicité en ligne et acquisition client par Synkron IS.',
        },
      },
    },
  ]);

  await db.insert(projects).values([
    {
      slug: 'kora-enterprise-erp',
      category: 'Software & Systems',
      coverImage: IMG_ERP,
      gallery: [IMG_ERP, IMG_STUDIO, IMG_PRODUCT],
      externalUrl: 'https://kora-suite.synkronis.com',
      videoUrl: '',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
      period: '2025 – 2026',
      status: 'Completed',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Kora Enterprise Resource Suite',
          shortDesc:
            'Unified procurement, multi-warehouse inventory, and approval governance software for a regional distribution group.',
          overview:
            'A multi-department internal management suite replacing disconnected spreadsheets and legacy desktop accounting bridges with a single auditable cloud platform.',
          objective:
            'Consolidate purchase requests, stock movements, supplier invoicing, and executive reporting into one role-governed system.',
          challenge:
            'Regional branches operated on inconsistent local files, creating reconciliation delays at month-end and preventing leadership from verifying stock availability in real time.',
          approach:
            'Synkron IS conducted a three-week operational audit across warehouse and finance teams before designing a modular domain schema with strict approval states.',
          solution:
            'We engineered a responsive enterprise web suite backed by PostgreSQL transactional ledgers, barcode scanning workflows, and automated PDF audit exports.',
          features: [
            'Multi-branch real-time inventory ledger',
            'Tiered purchase order approval chains',
            'Automated supplier invoice reconciliation',
            'Granular role permissions and immutable audit trail',
          ],
          results: [
            'Single source of truth deployed across all regional warehouses',
            'Eliminated manual month-end CSV consolidation between branches',
            'Full audit traceability on every stock and procurement action',
          ],
          role: 'Full-Cycle Architecture, UX Design & Engineering',
          projectType: 'Custom Enterprise Software',
          seoTitle: 'Kora Enterprise Resource Suite — Portfolio | Synkron IS',
          seoDescription:
            'Case study of custom ERP and multi-warehouse inventory software engineered by Synkron IS.',
        },
        fr: {
          title: 'Suite ERP Kora Distribution',
          shortDesc:
            'Logiciel unifié d’achats, de gestion multi-entrepôts et de validation financière pour un groupe de distribution.',
          overview:
            'Une plateforme interne remplaçant des fichiers dispersés et d’anciens connecteurs locaux par un système centralisé, auditable et temps réel.',
          objective:
            'Regrouper demandes d’achat, mouvements de stock, facturation fournisseur et pilotage financier dans un outil unique.',
          challenge:
            'Chaque agence travaillait sur ses propres fichiers, retardant les clôtures mensuelles et empêchant toute visibilité fiable des stocks.',
          approach:
            'Synkron IS a mené un audit opérationnel auprès des équipes logistiques et comptables avant de modéliser une architecture modulaire sécurisée.',
          solution:
            'Nous avons développé une application métier adossée à PostgreSQL avec circuits de validation hiérarchiques et exports PDF certifiés.',
          features: [
            'Suivi des stocks multi-entrepôts en temps réel',
            'Circuits d’approbation des commandes par seuils',
            'Rapprochement automatisé des factures fournisseurs',
            'Gestion fine des rôles et journal d’audit complet',
          ],
          results: [
            'Source de vérité unique déployée sur l’ensemble des sites',
            'Suppression des consolidations manuelles en fin de mois',
            'Traçabilité complète de chaque mouvement de stock et validation',
          ],
          role: 'Architecture, Design UX & Développement Complet',
          projectType: 'Logiciel Métier Sur Mesure',
          seoTitle: 'Suite ERP Kora Distribution — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : logiciel ERP et gestion multi-entrepôts conçu par Synkron IS.',
        },
      },
    },
    {
      slug: 'novapay-mobile-wallet',
      category: 'Mobile Applications',
      coverImage: IMG_MOBILE,
      gallery: [IMG_MOBILE, IMG_PRODUCT],
      externalUrl: 'https://novapay.synkronis.com',
      videoUrl: '',
      technologies: ['Flutter', 'TypeScript', 'PostgreSQL', 'OAuth 2.0', 'REST API'],
      period: '2025',
      status: 'Completed',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'NovaPay Merchant Companion',
          shortDesc:
            'Cross-platform mobile application enabling merchants to verify settlements, issue digital receipts, and manage sub-accounts.',
          overview:
            'Designed for high-frequency retail merchants needing instant transaction visibility and secure multi-cashier access on Android and iOS.',
          objective:
            'Deliver a fast, distraction-free mobile companion with biometric authentication and instant payment verification.',
          challenge:
            'Merchants previously waited on desktop portal logins or SMS confirmations during peak store hours, slowing customer checkout.',
          approach:
            'Focused on thumb-reachable primary actions, high-contrast dark mode legibility, and encrypted token caching.',
          solution:
            'Built a unified iOS/Android app featuring biometric unlock, real-time webhook push alerts, QR receipt generation, and cashier role isolation.',
          features: [
            'Biometric sign-in and device-bound sessions',
            'Instant push alerts on settled payments',
            'Cashier sub-accounts with view-only restrictions',
            'Offline receipt queue with automatic sync',
          ],
          results: [
            'Unified release across Android and iOS from one maintainable codebase',
            'Zero exposure of owner administrative privileges on cashier devices',
            'Clear transaction auditing directly from mobile devices',
          ],
          role: 'Mobile Architecture, UI/UX & Backend API',
          projectType: 'Mobile Application',
          seoTitle: 'NovaPay Merchant Companion — Portfolio | Synkron IS',
          seoDescription:
            'Cross-platform merchant mobile application designed and engineered by Synkron IS.',
        },
        fr: {
          title: 'Application Mobile NovaPay Marchand',
          shortDesc:
            'Application mobile Android et iOS permettant aux commerçants de suivre leurs encaissements et gérer leurs caissiers.',
          overview:
            'Conçue pour les commerçants ayant besoin d’une vérification immédiate des paiements et d’un contrôle strict des accès sur smartphone.',
          objective:
            'Offrir un outil mobile rapide, protégé par biométrie et lisible en toute situation.',
          challenge:
            'Les commerçants dépendaient d’accès web sur ordinateur ou de confirmations tardives aux heures d’affluence.',
          approach:
            'Ergonomie centrée sur les actions essentielles à une main, fort contraste visuel et sessions sécurisées.',
          solution:
            'Développement d’une application multiplateforme avec déverrouillage biométrique, notifications temps réel et comptes caissiers cloisonnés.',
          features: [
            'Authentification biométrique et session sécurisée',
            'Alertes instantanées dès confirmation d’encaissement',
            'Sous-comptes caissiers à droits restreints',
            'Génération et partage de reçus numériques',
          ],
          results: [
            'Déploiement simultané sur Android et iOS',
            'Séparation nette entre droits gérant et accès caissier',
            'Consultation claire de l’historique des transactions en mobilité',
          ],
          role: 'Architecture Mobile, UI/UX & API Backend',
          projectType: 'Application Mobile',
          seoTitle: 'NovaPay Marchand — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : application mobile marchande conçue par Synkron IS.',
        },
      },
    },
    {
      slug: 'atlas-logistics-portal',
      category: 'Web Applications',
      coverImage: IMG_STUDIO,
      gallery: [IMG_STUDIO, IMG_ERP],
      externalUrl: 'https://atlas-freight.synkronis.com',
      videoUrl: '',
      technologies: ['Angular', 'Express', 'PostgreSQL', 'REST API', 'Cloud'],
      period: '2025 – 2026',
      status: 'Completed',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Atlas Freight & Client Portal',
          shortDesc:
            'Bilingual B2B shipment tracking, customs document exchange, and automated dispatch portal.',
          overview:
            'A unified client and dispatcher web workspace connecting freight forwarders, customs brokers, and corporate shippers.',
          objective:
            'Replace endless email threads with structured milestone tracking and verified document exchange.',
          challenge:
            'Critical bills of lading and customs certificates were scattered across personal inboxes, causing clearance bottlenecks.',
          approach:
            'Structured every shipment around deterministic lifecycle milestones and permission-scoped document vaults.',
          solution:
            'Delivered a bilingual EN/FR web application integrating carrier webhooks, PDF inspection previews, and automated client milestone updates.',
          features: [
            'Bilingual client portal (EN/FR)',
            'Verified customs document checklist per shipment',
            'Webhook integration with external carrier feeds',
            'Role-scoped visibility for clients and brokers',
          ],
          results: [
            'Centralized shipment documents in one searchable workspace',
            'Standardized client communication across English and French corridors',
            'Auditable document approval timestamps for compliance',
          ],
          role: 'Web Engineering & Systems Integration',
          projectType: 'B2B Web Application',
          seoTitle: 'Atlas Freight & Client Portal — Portfolio | Synkron IS',
          seoDescription:
            'Bilingual B2B logistics web application and API integration by Synkron IS.',
        },
        fr: {
          title: 'Portail Logistique Atlas Freight',
          shortDesc:
            'Portail B2B bilingue de suivi d’expéditions, d’échange documentaire douanier et de coordination logistique.',
          overview:
            'Un espace web centralisé reliant transitaires, courtiers en douane et clients expéditeurs.',
          objective:
            'Remplacer les échanges d’e-mails dispersés par un suivi structuré des étapes et des justificatifs.',
          challenge:
            'Les documents critiques étaient éparpillés dans les messageries, ralentissant les opérations de dédouanement.',
          approach:
            'Modélisation de chaque dossier autour d’étapes claires et de coffres documentaires contrôlés.',
          solution:
            'Application web bilingue EN/FR connectée aux flux transporteurs avec prévisualisation documentaire et alertes automatiques.',
          features: [
            'Interface client bilingue anglais et français',
            'Liste de contrôle documentaire par dossier',
            'Intégration API des statuts transporteurs',
            'Accès cloisonnés pour clients et partenaires',
          ],
          results: [
            'Centralisation complète des dossiers documentaires',
            'Communication homogène sur les corridors anglophones et francophones',
            'Horodatage fiable des validations réglementaires',
          ],
          role: 'Ingénierie Web & Intégration Systèmes',
          projectType: 'Application Web B2B',
          seoTitle: 'Portail Logistique Atlas Freight — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : portail web logistique B2B et intégration API par Synkron IS.',
        },
      },
    },
    {
      slug: 'atelier-vanguard-studio',
      category: 'Websites',
      coverImage: IMG_HERO,
      gallery: [IMG_HERO, IMG_STUDIO],
      externalUrl: 'https://vanguard-arch.synkronis.com',
      videoUrl: '',
      technologies: ['Angular', 'SSR', 'Tailwind CSS', 'PostgreSQL'],
      period: '2025',
      status: 'Completed',
      featured: false,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Vanguard Architectural Group Platform',
          shortDesc:
            'Editorial bilingual corporate showcase and CMS-managed portfolio for an architectural engineering firm.',
          overview:
            'A calm, high-contrast web presence designed to showcase architectural blueprints, urban projects, and technical credentials.',
          objective:
            'Elevate digital credibility while enabling non-technical partners to publish new case studies independently.',
          challenge:
            'Their previous static brochure site could not showcase project galleries cleanly on mobile or support bilingual tenders.',
          approach:
            'Applied editorial grid discipline, generous negative space, and SSR performance optimization.',
          solution:
            'Built an SSR-rendered bilingual corporate site paired with a streamlined content administration console.',
          features: [
            'Bilingual EN/FR route architecture',
            'High-resolution visual showcase galleries',
            'Structured project inquiry intake',
            'Technical SEO and OpenGraph automation',
          ],
          results: [
            'Self-service publishing for partners and communications staff',
            'Consistent responsive layout across desktop, tablet, and mobile',
            'Clean search engine indexing across both languages',
          ],
          role: 'Design Direction & Full-Stack Web Engineering',
          projectType: 'Institutional Website',
          seoTitle: 'Vanguard Architectural Platform — Portfolio | Synkron IS',
          seoDescription:
            'Bilingual corporate showcase and CMS engineered by Synkron IS.',
        },
        fr: {
          title: 'Plateforme Vanguard Architecture',
          shortDesc:
            'Site institutionnel éditorial bilingue et portfolio administrable pour un cabinet d’ingénierie architecturale.',
          overview:
            'Une vitrine numérique sobre et structurée mettant en valeur réalisations urbaines, études techniques et références.',
          objective:
            'Renforcer la crédibilité institutionnelle tout en donnant aux associés une autonomie totale de publication.',
          challenge:
            'L’ancien site statique s’adaptait mal aux mobiles et ne gérait pas les versions bilingues.',
          approach:
            'Grilles éditoriales aérées, typographie hiérarchisée et rendu serveur rapide.',
          solution:
            'Site institutionnel bilingue EN/FR associé à un CMS épuré pour publier projets et actualités.',
          features: [
            'Architecture bilingue EN/FR complète',
            'Galeries haute définition adaptatives',
            'Formulaire qualifié de prise de contact',
            'Optimisation SEO et balises structurées',
          ],
          results: [
            'Autonomie complète des équipes pour publier de nouveaux projets',
            'Expérience homogène sur ordinateur, tablette et smartphone',
            'Indexation propre dans les deux langues',
          ],
          role: 'Direction Artistique & Développement Web',
          projectType: 'Site Institutionnel',
          seoTitle: 'Plateforme Vanguard Architecture — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : site institutionnel bilingue et CMS par Synkron IS.',
        },
      },
    },
    {
      slug: 'medisync-clinical-ux',
      category: 'UI/UX Design',
      coverImage: IMG_PRODUCT,
      gallery: [IMG_PRODUCT, IMG_ERP],
      externalUrl: 'https://medisync.synkronis.com',
      videoUrl: '',
      technologies: ['Figma', 'Design Systems', 'WCAG AA', 'Prototyping'],
      period: '2025',
      status: 'Completed',
      featured: false,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'MediSync Clinical Design System',
          shortDesc:
            'End-to-end UX overhaul and accessible component library for a multi-clinic patient scheduling suite.',
          overview:
            'A complete redesign of appointment scheduling, practitioner calendars, and patient intake workflows across desktop and tablet.',
          objective:
            'Reduce intake friction for reception staff and standardize visual patterns across six clinical modules.',
          challenge:
            'Years of incremental feature additions created inconsistent buttons, low-contrast tables, and multi-step booking errors.',
          approach:
            'Shadowed clinic receptionists, rebuilt information hierarchy from first principles, and established WCAG AA token standards.',
          solution:
            'Delivered a 90-component design system, interactive prototypes, and detailed engineering handoff specs.',
          features: [
            'High-legibility clinical data tables',
            'Keyboard-first appointment scheduling flow',
            'Tokenized light and dark contrast modes',
            'Documented accessibility guidelines',
          ],
          results: [
            'Unified visual language across all six clinical modules',
            'Verified contrast compliance across critical intake views',
            'Accelerated frontend implementation via reusable tokens',
          ],
          role: 'UX Research, Product Design & Design System',
          projectType: 'UI/UX Design & System',
          seoTitle: 'MediSync Clinical Design System — Portfolio | Synkron IS',
          seoDescription:
            'Accessible clinical UX redesign and design system crafted by Synkron IS.',
        },
        fr: {
          title: 'Design System Clinique MediSync',
          shortDesc:
            'Refonte UX complète et bibliothèque de composants accessibles pour une suite de gestion de cliniques.',
          overview:
            'Réorganisation des parcours de prise de rendez-vous, plannings praticiens et accueil patient sur ordinateur et tablette.',
          objective:
            'Fluidifier le travail du secrétariat médical et unifier l’interface de six modules applicatifs.',
          challenge:
            'L’accumulation de fonctionnalités avait créé des tableaux peu lisibles et des écrans incohérents.',
          approach:
            'Observation des équipes d’accueil, refonte de l’architecture d’information et respect strict du standard WCAG AA.',
          solution:
            'Création d’un design system documenté, prototypes interactifs validés et spécifications complètes.',
          features: [
            'Tableaux de données cliniques haute lisibilité',
            'Parcours de planification optimisé au clavier',
            'Tokens visuels contrastés et cohérents',
            'Guide d’accessibilité intégré',
          ],
          results: [
            'Interface unifiée sur l’ensemble de la suite logicielle',
            'Conformité de contraste vérifiée sur les écrans critiques',
            'Intégration frontend accélérée grâce aux composants standards',
          ],
          role: 'Recherche UX, Design Produit & Design System',
          projectType: 'Design UI/UX',
          seoTitle: 'Design System MediSync — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : refonte UI/UX et design system médical par Synkron IS.',
        },
      },
    },
    {
      slug: 'helios-iot-gateway',
      category: 'Other Projects',
      coverImage: IMG_MOBILE,
      gallery: [IMG_MOBILE, IMG_PRODUCT],
      externalUrl: 'https://helios-iot.synkronis.com',
      videoUrl: '',
      technologies: ['Node.js', 'PostgreSQL', 'MQTT', 'Docker', 'TypeScript'],
      period: '2026',
      status: 'Ongoing',
      featured: false,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Helios Telemetry Ingestion Core',
          shortDesc:
            'Resilient middleware ingesting cold-chain sensor readings and triggering compliance alerts.',
          overview:
            'A specialized backend integration layer monitoring temperature-sensitive agricultural and pharmaceutical transit units.',
          objective:
            'Guarantee zero dropped readings and immediate excursion alerting for compliance officers.',
          challenge:
            'Cellular gateways experience intermittent drops along rural corridors, requiring ordered replay and deduplication.',
          approach:
            'Built an idempotent ingestion pipeline with PostgreSQL time-bucketed storage and structured webhook notifications.',
          solution:
            'Deployed a lightweight containerized bridge handling device authentication, threshold rules, and clean API feeds.',
          features: [
            'Authenticated device ingestion endpoints',
            'Idempotent out-of-order reading reconciliation',
            'Configurable excursion alert thresholds',
            'Exportable compliance reports',
          ],
          results: [
            'Reliable ingestion despite intermittent cellular connectivity',
            'Automated audit logs ready for quality inspections',
            'Clean REST feed consumed by client web dashboards',
          ],
          role: 'Backend Architecture & Systems Integration',
          projectType: 'Middleware & Telemetry',
          seoTitle: 'Helios Telemetry Core — Portfolio | Synkron IS',
          seoDescription:
            'Resilient cold-chain ingestion middleware engineered by Synkron IS.',
        },
        fr: {
          title: 'Passerelle Télémétrie Helios',
          shortDesc:
            'Middleware résilient de collecte de capteurs chaîne du froid et d’alertes réglementaires.',
          overview:
            'Couche d’intégration backend supervisant des unités de transport sous température dirigée.',
          objective:
            'Garantir l’absence de perte de mesures et alerter immédiatement en cas d’écart thermique.',
          challenge:
            'Les coupures réseau sur les axes ruraux imposaient une réémission ordonnée et sans doublon.',
          approach:
            'Pipeline d’ingestion idempotent adossé à PostgreSQL et moteur de règles d’alerte.',
          solution:
            'Passerelle conteneurisée assurant l’authentification des capteurs, l’archivage sécurisé et l’exposition API.',
          features: [
            'Points de collecte authentifiés pour capteurs',
            'Dédoublonnage automatique des mesures différées',
            'Seuils d’alerte configurables par lot',
            'Rapports de conformité exportables',
          ],
          results: [
            'Continuité de collecte malgré les coupures cellulaires',
            'Journaux prêts pour les contrôles qualité',
            'Flux API structurés pour les tableaux de bord clients',
          ],
          role: 'Architecture Backend & Intégration Systèmes',
          projectType: 'Middleware & Télémétrie',
          seoTitle: 'Passerelle Helios — Portfolio | Synkron IS',
          seoDescription:
            'Étude de cas : middleware d’ingestion télémétrique par Synkron IS.',
        },
      },
    },
    {
      slug: 'my-supercar-motors',
      category: 'Web Applications',
      coverImage: IMG_SUPERCAR,
      gallery: [IMG_SUPERCAR, IMG_ERP, IMG_STUDIO],
      externalUrl: 'https://mysupercarmotors.com',
      videoUrl: '',
      technologies: ['TypeScript', 'Web Platform', 'CIF Logistics', 'PostgreSQL', 'SEO'],
      period: '2025 – 2026',
      status: 'Completed',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'My Supercar Motors',
          shortDesc:
            'International vehicle and luxury automobile export platform connecting Japan and Dubai hubs with DRC and East/Central Africa.',
          overview:
            'A full-featured digital automotive showcase and export portal built for My Supercar Motors, enabling buyers to browse inspected SUVs, sedans, and supercars with transparent CIF quoting and maritime tracking.',
          objective:
            'Provide an intuitive vehicle catalog, instant proforma and CIF quote requests, and transparent shipping documentation for international buyers.',
          challenge:
            'Cross-border vehicle buyers needed verified inspection data, clear port-to-port pricing, and trusted guidance across corridors such as Matadi, Dar es Salaam, and Mombasa.',
          approach:
            'Synkron IS designed a high-trust automotive interface pairing clean filtering with direct commercial inquiry flows and structured logistics transparency.',
          solution:
            'Delivered a responsive web platform showcasing available inventory, vehicle inspection guarantees, CIF calculations, and direct advisor contact.',
          features: [
            'International vehicle catalog with detailed specifications',
            'CIF quoting and proforma invoice request workflow',
            'Inspection report visibility and powertrain warranty highlights',
            'Port corridor tracking guidance for DRC and neighboring markets',
          ],
          results: [
            'Streamlined vehicle discovery and export inquiries from Japan & Dubai',
            'Higher buyer confidence through clear inspection and shipping transparency',
            'Fast, mobile-ready browsing experience across African corridors',
          ],
          role: 'Web Engineering, UI/UX Design & Platform Delivery',
          projectType: 'Automotive Export Web Platform',
          seoTitle: 'My Supercar Motors — Portfolio | Synkron IS',
          seoDescription:
            'International vehicle export and automotive commerce platform engineered for My Supercar Motors by Synkron IS.',
        },
        fr: {
          title: 'My Supercar Motors',
          shortDesc:
            'Plateforme internationale d’exportation de véhicules et supercars depuis le Japon et Dubaï vers la RDC et l’Afrique Centrale et de l’Est.',
          overview:
            'Un portail automobile complet conçu pour My Supercar Motors, permettant aux acheteurs de consulter des véhicules inspectés (SUV, berlines, pick-ups et modèles haut de gamme) avec devis CIF et suivi logistique transparent.',
          objective:
            'Offrir un catalogue fluide, des demandes de devis CIF / factures proforma rapides et un accompagnement clair jusqu’au dédouanement.',
          challenge:
            'Les acheteurs internationaux avaient besoin d’informations fiables sur l’inspection des véhicules, le fret maritime et l’acheminement vers Matadi, Dar es Salaam ou Mombasa.',
          approach:
            'Synkron IS a conçu une interface claire et rassurante combinant recherche rapide de véhicules, transparence documentaire et prise de contact immédiate.',
          solution:
            'Déploiement d’une plateforme web responsive intégrant catalogue détaillé, rapports d’inspection, garanties et demandes de cotation CIF.',
          features: [
            'Catalogue international de véhicules avec fiches techniques complètes',
            'Parcours de demande de devis CIF et facture proforma',
            'Mise en avant des inspections certifiées et garanties moteur/boîte',
            'Accompagnement maritime vers les ports de RDC et d’Afrique de l’Est',
          ],
          results: [
            'Traitement fluidifié des demandes d’importation depuis le Japon et Dubaï',
            'Confiance client renforcée grâce à la clarté logistique et douanière',
            'Expérience mobile rapide adaptée aux acheteurs en RDC et dans la région',
          ],
          role: 'Développement Web, Design UI/UX & Déploiement',
          projectType: 'Plateforme Web d’Export Automobile',
          seoTitle: 'My Supercar Motors — Portfolio | Synkron IS',
          seoDescription:
            'Plateforme internationale d’exportation automobile réalisée pour My Supercar Motors par Synkron IS.',
        },
      },
    },
  ]);

  await db.insert(products).values([
    {
      slug: 'moz-market',
      category: 'Business Software',
      logoText: 'MM',
      coverImage: IMG_MOZ_MARKET,
      screenshots: [IMG_MOZ_MARKET, IMG_ERP],
      status: 'Under Construction',
      externalUrl: '',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Moz | MARKET',
          tagline: 'Supermarket management platform — Under Construction',
          shortDesc:
            'A supermarket management platform engineered by Synkron IS for multi-register POS checkout, inventory and aisle tracking, supplier orders, and real-time margin control.',
          overview:
            'Moz | MARKET is built to unify supermarket retail operations—connecting front-counter point-of-sale speed with accurate back-office stock, expiry, and supplier reconciliation.',
          problem:
            'Supermarkets frequently suffer from inventory shrinkage, slow checkout queues, manual stock counts, and blind spots between warehouse shelves and daily cash totals.',
          solution:
            'Moz | MARKET provides barcode-first POS billing, automated stock deduction per sale, low-stock and expiry alerts, and consolidated daily closing reports.',
          features: [
            {
              title: 'Fast Multi-Cashier POS',
              description: 'Barcode scanning, split payments, and cashier shift reconciliation.',
            },
            {
              title: 'Real-Time Stock & Expiry Control',
              description: 'Track batches, shelf quantities, and perishable alerts before losses occur.',
            },
            {
              title: 'Supplier & Margin Analytics',
              description: 'Manage purchase orders, vendor invoices, and real-time store profitability.',
            },
          ],
          targetAudience: [
            'Supermarkets and hypermarkets',
            'Neighborhood convenience stores',
            'Multi-branch retail chains',
          ],
          howItWorks: [
            {
              step: '01. Catalog & Pricing Setup',
              detail: 'Import products, barcodes, tax rules, and supplier cost tiers.',
            },
            {
              step: '02. Point-of-Sale & Stock Sync',
              detail: 'Every scan updates aisle stock and cashier totals automatically.',
            },
            {
              step: '03. Daily Reporting & Restock',
              detail: 'Review revenue, shrinkage, and automated reorder suggestions.',
            },
          ],
          pricingSummary: 'Under Construction — Early pilot partner reservations open.',
          faqs: [
            {
              question: 'When will Moz | MARKET be available?',
              answer:
                'Moz | MARKET is currently under construction with pilot onboarding planned soon.',
            },
          ],
          seoTitle: 'Moz | MARKET — Digital Products | Synkron IS',
          seoDescription:
            'Moz | MARKET supermarket management platform under construction by Synkron Informatics Services.',
        },
        fr: {
          title: 'Moz | MARKET',
          tagline: 'Une plateforme de gestion des supermarchés : Under Construction',
          shortDesc:
            'Plateforme complète conçue par Synkron IS pour piloter les supermarchés : caisse POS rapide, suivi des stocks et rayons, commandes fournisseurs et bilan financier quotidien.',
          overview:
            'Moz | MARKET centralise toutes les opérations d’un supermarché, de l’encaissement rapide en caisse jusqu’au contrôle précis des stocks, des dates de péremption et des marges.',
          problem:
            'Les supermarchés subissent souvent des écarts de stock, des files d’attente en caisse, des inventaires longs et un manque de visibilité sur les produits proches de l’expiration.',
          solution:
            'Moz | MARKET intègre une caisse par code-barres fluide, une déduction automatique des stocks, des alertes de rupture ou péremption et des clôtures de caisse contrôlées.',
          features: [
            {
              title: 'Caisse POS Multi-Postes',
              description: 'Encaissement rapide par code-barres, remises encadrées et suivi par caissier.',
            },
            {
              title: 'Gestion des Stocks & Péremptions',
              description: 'Suivi en temps réel des rayons, lots et alertes avant rupture ou perte.',
            },
            {
              title: 'Fournisseurs & Rentabilité',
              description: 'Bons de commande, réceptions marchandises et calcul automatique des marges.',
            },
          ],
          targetAudience: [
            'Supermarchés et supérettes',
            'Alimentations générales et libres-services',
            'Chaînes de distribution multi-magasins',
          ],
          howItWorks: [
            {
              step: '01. Import du Catalogue',
              detail: 'Enregistrez vos articles, codes-barres, prix et fournisseurs.',
            },
            {
              step: '02. Vente & Déstockage',
              detail: 'Chaque passage en caisse met instantanément les stocks à jour.',
            },
            {
              step: '03. Clôture & Réapprovisionnement',
              detail: 'Consultez les recettes du jour et générez les commandes fournisseurs.',
            },
          ],
          pricingSummary: 'Under Construction — Pré-inscriptions pilotes ouvertes sur demande.',
          faqs: [
            {
              question: 'Quand Moz | MARKET sera-t-il disponible ?',
              answer:
                'Moz | MARKET est actuellement en cours de développement (Under Construction). Contactez-nous pour rejoindre les premiers tests.',
            },
          ],
          seoTitle: 'Moz | MARKET — Produits Numériques | Synkron IS',
          seoDescription:
            'Moz | MARKET, plateforme de gestion des supermarchés développée par Synkron IS.',
        },
      },
    },
    {
      slug: 'moz-learn',
      category: 'Digital Platforms',
      logoText: 'ML',
      coverImage: IMG_MOZ_LEARN,
      screenshots: [IMG_MOZ_LEARN, IMG_STUDIO],
      status: 'Under Construction',
      externalUrl: '',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Moz | LEARN',
          tagline: 'Online training & e-learning platform — Under Construction',
          shortDesc:
            'An online training platform engineered by Synkron IS to host structured video courses, quizzes, learner progress tracking, and verifiable digital certificates.',
          overview:
            'Moz | LEARN empowers academies, universities, and corporate trainers to deliver engaging online programs with clean progress tracking and certification workflows.',
          problem:
            'Educators and organizations often rely on fragmented file links and messaging groups that lack structured assessments, attendance tracking, and learner engagement.',
          solution:
            'Moz | LEARN brings together modular course builders, interactive quizzes, instructor dashboards, and automated completion certificates in one unified learning space.',
          features: [
            {
              title: 'Structured Course Modules',
              description: 'Organize lessons, video sessions, and downloadable resources cleanly.',
            },
            {
              title: 'Assessments & Progress Tracking',
              description: 'Monitor learner completion rates, quiz scores, and cohort activity.',
            },
            {
              title: 'Verified Digital Certificates',
              description: 'Issue branded completion certificates upon passing final evaluations.',
            },
          ],
          targetAudience: [
            'Training centers and academies',
            'Universities and schools',
            'Corporate L&D teams',
          ],
          howItWorks: [
            {
              step: '01. Publish Curriculum',
              detail: 'Create modules, upload lessons, and configure evaluation rules.',
            },
            {
              step: '02. Enroll Learners',
              detail: 'Invite cohorts and track attendance and progression in real time.',
            },
            {
              step: '03. Evaluate & Certify',
              detail: 'Deliver automated quizzes and issue verified completion certificates.',
            },
          ],
          pricingSummary: 'Under Construction — Early access inquiries open for institutions.',
          faqs: [
            {
              question: 'Will Moz | LEARN support corporate and academic training?',
              answer:
                'Yes. Moz | LEARN is designed for both independent training academies and internal enterprise training.',
            },
          ],
          seoTitle: 'Moz | LEARN — Digital Products | Synkron IS',
          seoDescription:
            'Moz | LEARN online training platform under construction by Synkron Informatics Services.',
        },
        fr: {
          title: 'Moz | LEARN',
          tagline: 'Une plateforme des formations en ligne : Under Construction',
          shortDesc:
            'Plateforme e-learning développée par Synkron IS pour diffuser des formations en ligne, suivre la progression des apprenants, organiser des quiz et délivrer des certificats.',
          overview:
            'Moz | LEARN permet aux centres de formation, écoles et entreprises de structurer leurs programmes à distance avec un parcours pédagogique clair et motivant.',
          problem:
            'Les formations diffusées via des liens épars ou messageries peinent à assurer le suivi des progrès, l’évaluation fiable et la remise de certificats reconnus.',
          solution:
            'Moz | LEARN réunit modules vidéo et documentaires, évaluations interactives, tableaux de bord formateurs et génération automatique d’attestations.',
          features: [
            {
              title: 'Parcours & Modules Structurés',
              description: 'Organisez chapitres vidéo, supports PDF et exercices progressifs.',
            },
            {
              title: 'Suivi & Évaluations en Ligne',
              description: 'Visualisez la progression de chaque apprenant et ses résultats aux quiz.',
            },
            {
              title: 'Certificats Numériques',
              description: 'Délivrez des attestations vérifiables dès la validation du parcours.',
            },
          ],
          targetAudience: [
            'Centres de formation professionnelle',
            'Écoles, instituts et universités',
            'Entreprises formant leurs équipes',
          ],
          howItWorks: [
            {
              step: '01. Structurer les Cours',
              detail: 'Créez vos modules, vidéos et questionnaires d’évaluation.',
            },
            {
              step: '02. Suivre les Apprenants',
              detail: 'Inscrivez vos cohortes et suivez l’avancement en temps réel.',
            },
            {
              step: '03. Certifier les Acquis',
              detail: 'Validez les examens en ligne et remettez les certificats.',
            },
          ],
          pricingSummary: 'Under Construction — Accès anticipé sur demande pour nos partenaires.',
          faqs: [
            {
              question: 'Moz | LEARN est-il adapté aux centres de formation et entreprises ?',
              answer:
                'Oui. La plateforme est en cours de construction pour répondre aussi bien aux académies qu’aux formations internes en entreprise.',
            },
          ],
          seoTitle: 'Moz | LEARN — Produits Numériques | Synkron IS',
          seoDescription:
            'Moz | LEARN, plateforme de formations en ligne développée par Synkron IS.',
        },
      },
    },
    {
      slug: 'event-master',
      category: 'Management Systems',
      logoText: 'EM',
      coverImage: IMG_EVENT_MASTER,
      screenshots: [IMG_EVENT_MASTER, IMG_HERO],
      status: 'Under Construction',
      externalUrl: '',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Event Master',
          tagline: 'Event management platform (conferences, weddings, anniversaries,…) — Under Construction',
          shortDesc:
            'An all-in-one event management platform by Synkron IS for conferences, weddings, anniversaries, and galas—covering digital invitations, QR check-in, seating, and vendor planning.',
          overview:
            'Event Master simplifies every stage of organizing private and corporate events, from guest RSVP tracking and QR gate access to seating plans and budget coordination.',
          problem:
            'Event planners and hosts struggle with scattered spreadsheets, unconfirmed RSVPs, slow entrance verification, and manual coordination with service providers.',
          solution:
            'Event Master centralizes guest lists, personalized digital invitations, instant QR code check-in at reception, table assignments, and vendor checklists.',
          features: [
            {
              title: 'Digital Invitations & RSVP',
              description: 'Send custom event passes and track confirmations in real time.',
            },
            {
              title: 'QR Code Gate Check-In',
              description: 'Verify guests smoothly at the entrance from any mobile device.',
            },
            {
              title: 'Tables, Vendors & Budget',
              description: 'Coordinate seating plans, schedules, and service providers seamlessly.',
            },
          ],
          targetAudience: [
            'Event agencies & wedding planners',
            'Conference & seminar organizers',
            'Private hosts for weddings & anniversaries',
          ],
          howItWorks: [
            {
              step: '01. Create Your Event',
              detail: 'Configure event schedule, venue layout, and guest categories.',
            },
            {
              step: '02. Invite & Organize',
              detail: 'Send digital passes with unique QR codes and assign seating.',
            },
            {
              step: '03. Welcome Guests Live',
              detail: 'Scan passes at the door and monitor real-time attendance.',
            },
          ],
          pricingSummary: 'Under Construction — Coming soon for planners and agencies.',
          faqs: [
            {
              question: 'What types of events can Event Master manage?',
              answer:
                'Conferences, weddings, anniversaries, corporate galas, and private celebrations of any size.',
            },
          ],
          seoTitle: 'Event Master — Digital Products | Synkron IS',
          seoDescription:
            'Event Master event management platform under construction by Synkron Informatics Services.',
        },
        fr: {
          title: 'Event Master',
          tagline: 'Une plateforme de gestion des événements (conférence, mariage, anniversaire,…) : Under Construction',
          shortDesc:
            'Solution complète conçue par Synkron IS pour organiser conférences, mariages, anniversaires et cérémonies : invitations numériques, contrôle QR code, plan de salle et prestataires.',
          overview:
            'Event Master simplifie toute l’organisation d’événements professionnels ou privés : gestion des invités, confirmations RSVP, contrôle d’accès par QR code, placement et coordination des prestataires.',
          problem:
            'Les organisateurs jonglent entre listes papier, confirmations incertaines, files d’attente à l’accueil et suivi manuel du budget ou des prestataires.',
          solution:
            'Event Master centralise la liste d’invités, les billets et invitations numériques avec QR code unique, le placement par tables et le tableau de bord logistique.',
          features: [
            {
              title: 'Invitations & Suivi RSVP',
              description: 'Envoyez vos invitations personnalisées et suivez les confirmations en direct.',
            },
            {
              title: 'Contrôle d’Accès QR Code',
              description: 'Validez les entrées rapidement à l’accueil depuis un smartphone.',
            },
            {
              title: 'Plan de Salle & Prestataires',
              description: 'Organisez tables, programme de la journée et suivi des dépenses.',
            },
          ],
          targetAudience: [
            'Agences événementielles et wedding planners',
            'Organisateurs de conférences et séminaires',
            'Particuliers (mariages, anniversaires, galas)',
          ],
          howItWorks: [
            {
              step: '01. Paramétrer l’Événement',
              detail: 'Définissez le programme, les zones et les catégories d’invités.',
            },
            {
              step: '02. Inviter & Placer',
              detail: 'Distribuez les pass QR numériques et préparez le plan de table.',
            },
            {
              step: '03. Accueillir en Direct',
              detail: 'Scannez les billets à l’entrée et suivez la présence en temps réel.',
            },
          ],
          pricingSummary: 'Under Construction — Bientôt disponible pour organisateurs et particuliers.',
          faqs: [
            {
              question: 'Quels types d’événements Event Master permet-il de gérer ?',
              answer:
                'Conférences, mariages, anniversaires, dîners de gala et tout événement nécessitant un accueil fluide et structuré.',
            },
          ],
          seoTitle: 'Event Master — Produits Numériques | Synkron IS',
          seoDescription:
            'Event Master, plateforme de gestion des événements développée par Synkron IS.',
        },
      },
    },
    {
      slug: 'pharma-gest',
      category: 'Business Software',
      logoText: 'PG',
      coverImage: IMG_PHARMA_GEST,
      screenshots: [IMG_PHARMA_GEST, IMG_MOBILE],
      status: 'Under Construction',
      externalUrl: '',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Pharma Gest',
          tagline: 'Pharmacy management platform — Under Construction',
          shortDesc:
            'A specialized pharmacy management platform engineered by Synkron IS for batch and expiry tracking, counter dispensing, prescription records, and automated supplier restocking.',
          overview:
            'Pharma Gest gives pharmacies accurate control over medication batches, expiration dates, daily sales, and supplier replenishment with clarity and compliance.',
          problem:
            'Pharmacies risk costly losses and compliance gaps when batch numbers, expiry dates, and fast-moving stock thresholds are tracked manually.',
          solution:
            'Pharma Gest streamlines counter billing, FEFO (First Expired, First Out) batch tracking, low-stock replenishment alerts, and daily pharmacy cash audits.',
          features: [
            {
              title: 'Batch & Expiry Alerting',
              description: 'Monitor medication lots and get early alerts before expiration.',
            },
            {
              title: 'Counter Billing & Prescriptions',
              description: 'Fast dispensing workflow with receipt generation and history logs.',
            },
            {
              title: 'Restocking & Supplier Control',
              description: 'Track wholesale orders, deliveries, and real-time stock valuation.',
            },
          ],
          targetAudience: [
            'Retail pharmacies and dispensaries',
            'Pharmacy networks and groups',
            'Clinic-integrated pharmaceutical desks',
          ],
          howItWorks: [
            {
              step: '01. Inventory & Lot Entry',
              detail: 'Record medicines with batch numbers, unit pricing, and expiry dates.',
            },
            {
              step: '02. Dispense & Track',
              detail: 'Bill patients quickly while deducting the earliest expiring batch.',
            },
            {
              step: '03. Audit & Replenish',
              detail: 'Monitor daily revenue and reorder critical medications on time.',
            },
          ],
          pricingSummary: 'Under Construction — Early pharmacy pilot reservations open.',
          faqs: [
            {
              question: 'Does Pharma Gest track medication expiration dates?',
              answer:
                'Yes. Lot numbers and expiration dates are tracked centrally with proactive warnings.',
            },
          ],
          seoTitle: 'Pharma Gest — Digital Products | Synkron IS',
          seoDescription:
            'Pharma Gest pharmacy management platform under construction by Synkron Informatics Services.',
        },
        fr: {
          title: 'Pharma Gest',
          tagline: 'Une plateforme de gestion des pharmacies : Under Construction',
          shortDesc:
            'Plateforme spécialisée développée par Synkron IS pour la gestion des pharmacies : suivi des lots et péremptions, vente au comptoir, ordonnances et réapprovisionnement.',
          overview:
            'Pharma Gest accompagne les officines dans la maîtrise rigoureuse des stocks de médicaments, des dates d’expiration, des ventes au comptoir et des commandes fournisseurs.',
          problem:
            'Les pharmacies s’exposent à des pertes financières et ruptures critiques lorsque les numéros de lots, dates de péremption et seuils d’alerte sont suivis manuellement.',
          solution:
            'Pharma Gest automatise le suivi par lots (FEFO), les alertes d’expiration anticipées, la facturation rapide au comptoir et les inventaires contrôlés.',
          features: [
            {
              title: 'Suivi des Lots & Péremptions',
              description: 'Contrôle précis des dates d’expiration avec alertes préventives.',
            },
            {
              title: 'Vente au Comptoir & Ordonnances',
              description: 'Délivrance rapide, reçus clairs et historique sécurisé par poste.',
            },
            {
              title: 'Réapprovisionnement Intelligent',
              description: 'Alertes de stock minimal et suivi des commandes auprès des grossistes.',
            },
          ],
          targetAudience: [
            'Pharmacies d’officine indépendantes',
            'Réseaux et groupements de pharmacies',
            'Dépôts pharmaceutiques de cliniques',
          ],
          howItWorks: [
            {
              step: '01. Référencement des Lots',
              detail: 'Enregistrez spécialités, numéros de lots et dates de péremption.',
            },
            {
              step: '02. Délivrance au Comptoir',
              detail: 'Facturez rapidement tout en déstockant les lots prioritaires.',
            },
            {
              step: '03. Contrôle & Commandes',
              detail: 'Suivez les recettes journalières et anticipez les réapprovisionnements.',
            },
          ],
          pricingSummary: 'Under Construction — Programme pilote bientôt ouvert aux officines.',
          faqs: [
            {
              question: 'Pharma Gest gère-t-il les dates de péremption par lot ?',
              answer:
                'Oui, chaque entrée en stock intègre le lot et la date d’expiration avec alertes automatiques avant échéance.',
            },
          ],
          seoTitle: 'Pharma Gest — Produits Numériques | Synkron IS',
          seoDescription:
            'Pharma Gest, plateforme de gestion des pharmacies développée par Synkron IS.',
        },
      },
    },
  ]);

  await db.insert(articles).values([
    {
      slug: 'architecture-first-software-delivery',
      category: 'Engineering',
      authorName: 'Synkron Engineering Team',
      authorRole: 'Systems Architecture',
      coverImage: IMG_HERO,
      readTimeMinutes: 6,
      status: 'published',
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Why Architecture-First Delivery Prevents Costly Rewrites',
          excerpt:
            'How defining clear data boundaries, role permissions, and integration contracts upfront accelerates long-term velocity.',
          content:
            'Rushing straight into visual screens without modeling core domain entities is the single most common source of technical debt in custom business software.\n\nAt Synkron IS, every engagement begins with an architectural blueprint: mapping exact user roles, state transitions, and third-party integration failure modes before writing production code.\n\nWhen data integrity and security boundaries are settled early, engineering teams ship features faster with fewer regressions—and businesses gain software that evolves smoothly over years rather than collapsing under quick patches.',
          seoTitle: 'Architecture-First Delivery — Insights | Synkron IS',
          seoDescription:
            'Engineering perspective on modular software architecture and long-term maintainability.',
        },
        fr: {
          title: 'Pourquoi l’Architecture en Amont Évite les Refontes Coûteuses',
          excerpt:
            'Comment la définition claire des modèles de données, des permissions et des contrats d’API accélère réellement les projets.',
          content:
            'Se précipiter sur l’interface visuelle sans modéliser les entités métier reste la première cause de dette technique dans les logiciels sur mesure.\n\nChez Synkron IS, chaque projet débute par un plan d’architecture précis : rôles utilisateurs, cycles de vie des données et gestion des pannes d’intégration.\n\nLorsque ces fondations sont posées dès le départ, le développement gagne en régularité et l’outil évolue sereinement sur plusieurs années.',
          seoTitle: 'Architecture Logicielle en Amont — Insights | Synkron IS',
          seoDescription:
            'Analyse de Synkron IS sur l’importance de l’architecture logicielle durable.',
        },
      },
    },
    {
      slug: 'liquid-glass-restraint-in-enterprise-ui',
      category: 'Design',
      authorName: 'Synkron Design Studio',
      authorRole: 'Product Design',
      coverImage: IMG_PRODUCT,
      readTimeMinutes: 5,
      status: 'published',
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Applying Liquid Glass Restraint in Enterprise Interfaces',
          excerpt:
            'Translucency and depth enhance spatial hierarchy only when paired with disciplined contrast and clean typography.',
          content:
            'Glassmorphism becomes visual noise the moment every card competes for translucent blur. Inspired by modern industrial interface craft, Synkron IS reserves translucent surfaces strictly for navigation layers, modal overlays, and active focus planes.\n\nContent surfaces remain matte, high-contrast, and calm—ensuring legibility across extended work sessions while preserving unmistakable depth.',
          seoTitle: 'Liquid Glass Restraint in Enterprise UI — Insights | Synkron IS',
          seoDescription:
            'Design principles behind calm, high-contrast dark interfaces at Synkron IS.',
        },
        fr: {
          title: 'Maîtriser l’Effet Liquid Glass dans les Interfaces Professionnelles',
          excerpt:
            'La transparence et la profondeur servent la lisibilité uniquement lorsqu’elles restent mesurées et hiérarchisées.',
          content:
            'Un effet de verre appliqué sans discernement nuit rapidement au confort de lecture. Chez Synkron IS, les surfaces translucides sont réservées aux barres de navigation, fenêtres modales et contrôles contextuels.\n\nLes zones de lecture et tableaux restent sobres, mats et fortement contrastés afin de préserver la clarté lors d’un usage prolongé.',
          seoTitle: 'Maîtrise du Liquid Glass — Insights | Synkron IS',
          seoDescription:
            'Principes de design d’interface sombre et lisible selon Synkron IS.',
        },
      },
    },
    {
      slug: 'bilingual-cms-governance',
      category: 'Digital Strategy',
      authorName: 'Synkron Product Team',
      authorRole: 'CMS Architecture',
      coverImage: IMG_STUDIO,
      readTimeMinutes: 4,
      status: 'published',
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Designing Bilingual Platforms Without Auto-Translation Pitfalls',
          excerpt:
            'Why independent editorial control over English and French content builds stronger institutional trust.',
          content:
            'Automated machine translation often distorts technical terminology and commercial tone. A serious institutional platform treats each language as a first-class publication workflow.\n\nOur CMS separates English and French publication states so teams can launch verified content in one language immediately while finalizing the counterpart cleanly.',
          seoTitle: 'Bilingual CMS Governance — Insights | Synkron IS',
          seoDescription:
            'Best practices for bilingual EN/FR enterprise web platforms by Synkron IS.',
        },
        fr: {
          title: 'Concevoir un Site Bilingue Sans Pièges de Traduction Automatique',
          excerpt:
            'Pourquoi le contrôle éditorial indépendant du français et de l’anglais renforce la crédibilité de marque.',
          content:
            'La traduction automatique brute déforme souvent les termes techniques et le ton commercial. Une plateforme professionnelle gère chaque langue comme une publication à part entière.\n\nNotre CMS dissocie l’état de publication anglais et français afin de publier sans attendre tout en garantissant la justesse de chaque version.',
          seoTitle: 'Gouvernance CMS Bilingue — Insights | Synkron IS',
          seoDescription:
            'Bonnes pratiques pour les plateformes web bilingues EN/FR par Synkron IS.',
        },
      },
    },
  ]);

  await db.insert(teamMembers).values([
    {
      name: 'David K. — Principal Architect',
      photoUrl: '',
      linkedinUrl: 'https://linkedin.com',
      githubUrl: 'https://github.com',
      isPublic: true,
      sortOrder: 1,
      translations: {
        en: {
          role: 'Founder & Lead Systems Architect',
          bio: 'Leads software architecture, security engineering, and enterprise integration strategy across Synkron IS client engagements.',
        },
        fr: {
          role: 'Fondateur & Architecte Systèmes Principal',
          bio: 'Pilote l’architecture logicielle, la sécurité applicative et l’intégration de systèmes complexes pour les clients de Synkron IS.',
        },
      },
    },
    {
      name: 'Elena M. — Product Design Lead',
      photoUrl: '',
      linkedinUrl: 'https://linkedin.com',
      githubUrl: '',
      isPublic: true,
      sortOrder: 2,
      translations: {
        en: {
          role: 'Head of UI/UX & Design Systems',
          bio: 'Shapes calm, accessible digital interfaces and unified design token systems for web and mobile platforms.',
        },
        fr: {
          role: 'Responsable Design UI/UX & Design Systems',
          bio: 'Conçoit des interfaces épurées, accessibles et des systèmes de design cohérents pour le web et le mobile.',
        },
      },
    },
    {
      name: 'Marcus T. — Full-Stack Engineering',
      photoUrl: '',
      linkedinUrl: 'https://linkedin.com',
      githubUrl: 'https://github.com',
      isPublic: true,
      sortOrder: 3,
      translations: {
        en: {
          role: 'Senior Full-Stack & Mobile Engineer',
          bio: 'Specializes in high-reliability APIs, PostgreSQL data systems, and cross-platform mobile applications.',
        },
        fr: {
          role: 'Ingénieur Full-Stack & Mobile Senior',
          bio: 'Spécialisé dans les API haute fiabilité, les bases de données PostgreSQL et les applications mobiles.',
        },
      },
    },
  ]);

  await db.insert(mediaAssets).values([
    {
      title: 'Synkron Architectural Prism Hero',
      url: IMG_HERO,
      folder: 'branding',
      mimeType: 'image/jpeg',
      sizeLabel: '412 KB',
      altEn: 'Dark frosted glass architectural prism representing Synkron IS engineering',
      altFr: 'Prisme architectural en verre dépoli symbolisant l’ingénierie Synkron IS',
    },
    {
      title: 'Enterprise Workstation Showcase',
      url: IMG_ERP,
      folder: 'portfolio',
      mimeType: 'image/jpeg',
      sizeLabel: '385 KB',
      altEn: 'Dark minimalist workstation displaying enterprise resource software',
      altFr: 'Poste de travail minimaliste affichant un progiciel de gestion d’entreprise',
    },
    {
      title: 'Mobile Hardware Studio Shot',
      url: IMG_MOBILE,
      folder: 'portfolio',
      mimeType: 'image/jpeg',
      sizeLabel: '340 KB',
      altEn: 'Matte black smartphone on volcanic slate for mobile engineering showcase',
      altFr: 'Smartphone noir mat posé sur ardoise volcanique pour vitrine mobile',
    },
    {
      title: 'Liquid Glass Modular Grid',
      url: IMG_PRODUCT,
      folder: 'products',
      mimeType: 'image/jpeg',
      sizeLabel: '368 KB',
      altEn: 'Precision frosted glass modules on obsidian surface',
      altFr: 'Modules de verre dépoli sur surface obsidienne',
    },
    {
      title: 'Synkron Engineering Studio Interior',
      url: IMG_STUDIO,
      folder: 'about',
      mimeType: 'image/jpeg',
      sizeLabel: '428 KB',
      altEn: 'Modern software engineering office with smoked glass partitions',
      altFr: 'Studio d’ingénierie logicielle moderne avec cloisons vitrées fumées',
    },
    {
      title: 'My Supercar Motors Showcase',
      url: IMG_SUPERCAR,
      folder: 'portfolio',
      mimeType: 'image/jpeg',
      sizeLabel: '460 KB',
      altEn: 'Luxury sports coupe in modern architectural concrete pavilion',
      altFr: 'Coupé sportif haut de gamme dans un pavillon architectural moderne',
    },
    {
      title: 'Moz | MARKET Workstation',
      url: IMG_MOZ_MARKET,
      folder: 'products',
      mimeType: 'image/jpeg',
      sizeLabel: '418 KB',
      altEn: 'Supermarket POS and inventory analytics workstation',
      altFr: 'Poste de caisse et analytique de stock pour supermarché',
    },
    {
      title: 'Moz | LEARN E-Learning Studio',
      url: IMG_MOZ_LEARN,
      folder: 'products',
      mimeType: 'image/jpeg',
      sizeLabel: '402 KB',
      altEn: 'Executive desk with online learning platform laptop',
      altFr: 'Bureau moderne présentant la plateforme de formation en ligne',
    },
    {
      title: 'Event Master Conference Atrium',
      url: IMG_EVENT_MASTER,
      folder: 'products',
      mimeType: 'image/jpeg',
      sizeLabel: '445 KB',
      altEn: 'Evening gala and conference check-in kiosk display',
      altFr: 'Borne d’accueil numérique pour conférences et cérémonies',
    },
    {
      title: 'Pharma Gest Clinical Dispensary',
      url: IMG_PHARMA_GEST,
      folder: 'products',
      mimeType: 'image/jpeg',
      sizeLabel: '432 KB',
      altEn: 'Modern pharmacy dispensary inventory workstation',
      altFr: 'Poste de gestion de pharmacie et suivi des lots',
    },
    {
      title: 'Commercial Cinema & Photo Studio',
      url: IMG_PHOTO_VIDEO,
      folder: 'services',
      mimeType: 'image/jpeg',
      sizeLabel: '455 KB',
      altEn: 'Commercial cinema camera rig and color grading monitors',
      altFr: 'Caméra cinéma commerciale et moniteurs d’étalonnage en studio',
    },
  ]);

  await db.insert(siteConfigs).values([
    {
      key: 'settings',
      data: {
        siteName: 'Synkron Informatics Services',
        shortBrand: 'SYNKRON IS',
        contactEmail: 'johnbishik01@gmail.com',
        phone: '0902067932',
        address: 'Kinshasa',
        whatsappNumber: '243902067932',
        whatsappEnabled: true,
        whatsappMessageEn:
          'Hello Synkron IS, I would like to know more about your services.',
        whatsappMessageFr:
          'Bonjour Synkron IS, je souhaiterais obtenir plus d’informations sur vos services.',
        cookieBannerEnabled: true,
        socialLinks: {
          linkedin: 'https://linkedin.com',
          github: 'https://github.com',
          x: 'https://x.com',
        },
        seoDefaultsEn: {
          title: 'Synkron IS — Software Engineering, Digital Products & IT Solutions',
          description:
            'Official platform of Synkron Informatics Services. Custom software development, web & mobile apps, UI/UX design, systems integration, and digital products.',
        },
        seoDefaultsFr: {
          title: 'Synkron IS — Développement Logiciel, Produits Numériques & Solutions IT',
          description:
            'Plateforme officielle de Synkron Informatics Services. Développement logiciel sur mesure, applications web & mobiles, design UI/UX et intégration de systèmes.',
        },
      },
    },
    {
      key: 'homepage',
      data: {
        hero: {
          image: '/assets/aistudio/CF2DB28F-4428-4022-835D-843D67BDFB8D_81500793.png',
          en: {
            title: 'We Build Digital Solutions That Move You Forward.',
            description:
              'From custom software engineering to intelligent digital products, we transform complex ideas into dependable technology.',
            primaryCta: 'Start a Project',
            secondaryCta: 'Explore Our Services',
          },
          fr: {
            title: 'Nous Construisons les Solutions Numériques Qui Vous Font Avancer.',
            description:
              'Du développement logiciel sur mesure aux produits numériques intelligents, nous transformons vos idées en technologies utiles et durables.',
            primaryCta: 'Démarrer un Projet',
            secondaryCta: 'Découvrir Nos Services',
          },
        },
        intro: {
          en: {
            title: 'Technology. Designed with Purpose.',
            body: 'Synkron Informatics Services is a software engineering and digital product agency committed to architectural clarity, enduring security, and human-centered interfaces. We partner with ambitious enterprises and growing organizations to build systems they actually enjoy using.',
            linkLabel: 'About Synkron IS',
          },
          fr: {
            title: 'La Technologie. Pensée avec Exigence.',
            body: 'Synkron Informatics Services est une agence d’ingénierie logicielle et de produits numériques dédiée à la clarté architecturale, à la sécurité et à l’ergonomie. Nous accompagnons les organisations exigeantes dans la création d’outils fiables et durables.',
            linkLabel: 'Découvrir l’Entreprise',
          },
        },
        partners: {
          en: {
            title: 'Trusted Partners & Collaborations.',
            subtitle:
              'Working alongside enterprise leaders, infrastructure providers, and institutional innovators.',
            ctaLabel: 'Become a Partner',
          },
          fr: {
            title: 'Nos Partenaires & Collaborations.',
            subtitle:
              'Nous accompagnons et collaborons avec des groupes industriels, opérateurs cloud et organisations de confiance.',
            ctaLabel: 'Devenir Partenaire',
          },
          items: [
            {
              name: 'Kora Distribution Group',
              monogram: 'KD',
              sectorEn: 'Enterprise Supply Chain & ERP',
              sectorFr: 'Logistique & ERP Entreprise',
              url: 'https://kora-suite.synkronis.com',
            },
            {
              name: 'NovaPay Financial',
              monogram: 'NP',
              sectorEn: 'Payment Infrastructure',
              sectorFr: 'Infrastructure de Paiement',
              url: 'https://novapay.synkronis.com',
            },
            {
              name: 'Atlas Freight Systems',
              monogram: 'AF',
              sectorEn: 'International Logistics & Customs',
              sectorFr: 'Transport & Douanes B2B',
              url: 'https://atlas-freight.synkronis.com',
            },
            {
              name: 'MediSync Health',
              monogram: 'MS',
              sectorEn: 'Clinical & Healthcare Operations',
              sectorFr: 'Systèmes Cliniques & Santé',
              url: 'https://medisync.synkronis.com',
            },
            {
              name: 'Vanguard Architecture',
              monogram: 'VA',
              sectorEn: 'Architectural Engineering',
              sectorFr: 'Ingénierie & Architecture',
              url: 'https://vanguard-arch.synkronis.com',
            },
            {
              name: 'CloudCore Infrastructure',
              monogram: 'CC',
              sectorEn: 'Cloud & DevSecOps Partner',
              sectorFr: 'Infrastructure Cloud & Sécurité',
            },
          ],
        },
        whyUs: {
          en: {
            title: 'Why Work With Us?',
            items: [
              {
                title: 'Architecture-First Mindset',
                description:
                  'We design clean data schemas and modular codebases that scale without expensive rewrites.',
              },
              {
                title: 'Disciplined Craftsmanship',
                description:
                  'Inspired by timeless product design—every interaction is fast, intentional, and accessible.',
              },
              {
                title: 'Transparent Execution',
                description:
                  'Structured milestones, bilingual communication, and direct access to the engineers building your system.',
              },
              {
                title: 'Security by Default',
                description:
                  'Server-verified authentication, parameterized data layers, and auditable access controls.',
              },
            ],
          },
          fr: {
            title: 'Pourquoi Travailler Avec Nous ?',
            items: [
              {
                title: 'Approche Orientée Architecture',
                description:
                  'Des bases de données structurées et un code modulaire qui évoluent sans refonte coûteuse.',
              },
              {
                title: 'Exigence de Qualité',
                description:
                  'Des interfaces sobres, rapides et accessibles inspirées des meilleurs standards produit.',
              },
              {
                title: 'Transparence Opérationnelle',
                description:
                  'Jalons clairs, suivi bilingue et échange direct avec les ingénieurs en charge de votre projet.',
              },
              {
                title: 'Sécurité Native',
                description:
                  'Authentification vérifiée côté serveur, protection des données et traçabilité complète.',
              },
            ],
          },
        },
        processSteps: [
          {
            key: 'discovery',
            en: {title: 'Discovery', detail: 'Aligning on goals, users, and operational constraints.'},
            fr: {title: 'Découverte', detail: 'Compréhension des objectifs, usages et contraintes.'},
          },
          {
            key: 'planning',
            en: {title: 'Planning', detail: 'Data architecture, technical roadmap, and clear milestones.'},
            fr: {title: 'Planification', detail: 'Architecture des données, feuille de route et jalons.'},
          },
          {
            key: 'design',
            en: {title: 'Design', detail: 'Wireframes, interactive prototypes, and refined visual systems.'},
            fr: {title: 'Design', detail: 'Maquettes, prototypes interactifs et système visuel.'},
          },
          {
            key: 'development',
            en: {title: 'Development', detail: 'Clean, modular full-stack engineering with code reviews.'},
            fr: {title: 'Développement', detail: 'Ingénierie modulaire full-stack et revues de code.'},
          },
          {
            key: 'testing',
            en: {title: 'Testing', detail: 'Security verification, responsive checks, and QA validation.'},
            fr: {title: 'Tests', detail: 'Contrôles sécurité, responsive et validation qualité.'},
          },
          {
            key: 'deployment',
            en: {title: 'Deployment', detail: 'Zero-downtime rollout, SSL, and production monitoring.'},
            fr: {title: 'Déploiement', detail: 'Mise en production sécurisée, SSL et supervision.'},
          },
          {
            key: 'support',
            en: {title: 'Support', detail: 'Continuous updates, optimization, and dedicated assistance.'},
            fr: {title: 'Support', detail: 'Maintenance évolutive et accompagnement continu.'},
          },
        ],
        techStack: [
          {category: 'Frontend', items: ['Angular', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS']},
          {category: 'Backend', items: ['Node.js', 'Express', 'Python', 'REST / GraphQL', 'Webhooks']},
          {category: 'Mobile', items: ['Flutter', 'Kotlin', 'Swift', 'React Native']},
          {category: 'Databases', items: ['PostgreSQL', 'Drizzle ORM', 'Redis', 'Cloud Firestore']},
          {category: 'Cloud', items: ['Google Cloud', 'Docker', 'Cloud Run', 'CI/CD']},
          {category: 'Design', items: ['Figma', 'Design Systems', 'WCAG AA', 'Motion']},
        ],
        cta: {
          en: {
            title: 'Have an Idea? Let’s Build It.',
            description:
              'Tell us about your project scope, timeline, and objectives. Our team responds with a structured engineering proposal.',
            buttonLabel: 'Start a Project',
          },
          fr: {
            title: 'Une Idée ? Construisons-la Ensemble.',
            description:
              'Présentez-nous votre besoin, vos délais et vos objectifs. Notre équipe vous répond avec une proposition structurée.',
            buttonLabel: 'Démarrer un Projet',
          },
        },
        sectionsOrder: [
          {id: 'hero', visible: true, order: 1},
          {id: 'partners', visible: true, order: 2},
          {id: 'intro', visible: true, order: 3},
          {id: 'services', visible: true, order: 4},
          {id: 'portfolio', visible: true, order: 5},
          {id: 'products', visible: true, order: 6},
          {id: 'whyUs', visible: true, order: 7},
          {id: 'process', visible: true, order: 8},
          {id: 'technologies', visible: true, order: 9},
          {id: 'reviews', visible: true, order: 10},
          {id: 'faq', visible: true, order: 11},
          {id: 'cta', visible: true, order: 12},
        ],
      },
    },
    {
      key: 'faqs',
      data: {
        items: [
          {
            id: 'faq-1',
            category: 'General',
            en: {
              question: 'How does Synkron IS start a new software or web project?',
              answer:
                'Every engagement starts with a focused discovery phase where we map your business objectives, technical constraints, and user workflows before providing a fixed architecture plan and timeline.',
            },
            fr: {
              question: 'Comment Synkron IS démarre-t-il un nouveau projet logiciel ou web ?',
              answer:
                'Chaque collaboration débute par une phase de cadrage afin d’analyser vos objectifs, contraintes techniques et parcours utilisateurs avant de valider l’architecture et le calendrier.',
            },
          },
          {
            id: 'faq-2',
            category: 'Products vs Services',
            en: {
              question: 'What is the difference between your Custom Services and Digital Products?',
              answer:
                'Services are tailored engineering engagements built specifically for your organization. Digital Products (such as Moz | MARKET, Moz | LEARN, Event Master, and Pharma Gest) are dedicated platforms created and maintained by Synkron IS.',
            },
            fr: {
              question: 'Quelle est la différence entre vos Services et vos Produits Numériques ?',
              answer:
                'Les Services correspondent aux développements sur mesure réalisés pour votre entreprise. Les Produits Numériques (comme Moz | MARKET, Moz | LEARN, Event Master ou Pharma Gest) sont des plateformes dédiées conçues par Synkron IS.',
            },
          },
          {
            id: 'faq-3',
            category: 'Multilingual',
            en: {
              question: 'Do you build bilingual or multilingual platforms?',
              answer:
                'Yes. All our institutional sites and enterprise platforms support clean bilingual English/French navigation, separate SEO metadata, and independent translation governance.',
            },
            fr: {
              question: 'Développez-vous des plateformes bilingues ou multilingues ?',
              answer:
                'Oui. Nos sites et plateformes intègrent nativement le bilinguisme anglais/français avec gestion SEO dédiée et publication indépendante par langue.',
            },
          },
          {
            id: 'faq-4',
            category: 'Maintenance',
            en: {
              question: 'Do you provide ongoing support after launch?',
              answer:
                'Yes. We offer structured maintenance, security updates, cloud monitoring, and feature evolution packages after deployment.',
            },
            fr: {
              question: 'Assurez-vous le support et la maintenance après la mise en ligne ?',
              answer:
                'Oui. Nous proposons des contrats de maintenance corrective, évolutive, mises à jour sécurité et supervision.',
            },
          },
        ],
      },
    },
  ]);
}
