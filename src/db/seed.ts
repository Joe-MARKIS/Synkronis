import {count} from 'drizzle-orm';
import {db} from './index';
import {
  articles,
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

async function runSeed(): Promise<void> {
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
  ]);

  await db.insert(products).values([
    {
      slug: 'synkron-pulse',
      category: 'Business Software',
      logoText: 'SP',
      coverImage: IMG_PRODUCT,
      screenshots: [IMG_PRODUCT, IMG_ERP, IMG_STUDIO],
      status: 'Available',
      externalUrl: 'https://pulse.synkronis.com',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Synkron Pulse',
          tagline: 'Modular client operations, project milestones, and service delivery hub.',
          shortDesc:
            'A unified digital workspace developed by Synkron IS for service agencies and growing B2B teams to manage client portals, deliverables, and approvals.',
          overview:
            'Synkron Pulse bridges the gap between internal project execution and transparent client communication—eliminating scattered emails and status meetings.',
          problem:
            'Service organizations waste hours every week updating spreadsheets, resending files, and chasing sign-offs across disconnected chat tools.',
          solution:
            'Synkron Pulse centralizes milestones, deliverable approvals, shared files, and support tickets inside a branded client workspace.',
          features: [
            {
              title: 'Client Milestone Portals',
              description:
                'Give each client a clean, authenticated view of active phases, pending approvals, and deliverables.',
            },
            {
              title: 'Structured Sign-Off Workflows',
              description:
                'Record timestamped client approvals on specifications, designs, and releases.',
            },
            {
              title: 'Bilingual Interface Ready',
              description:
                'Seamless English and French workspace labels for international client engagements.',
            },
            {
              title: 'Integrated Request Desk',
              description:
                'Route post-launch support requests directly to assigned engineers with priority tracking.',
            },
          ],
          targetAudience: [
            'Software & creative agencies',
            'Consulting & engineering practices',
            'Managed IT service providers',
            'Multi-client B2B operations teams',
          ],
          howItWorks: [
            {
              step: '01. Configure Workspace',
              detail: 'Set your brand identity, team roles, and default project templates.',
            },
            {
              step: '02. Invite Clients',
              detail: 'Grant scoped access to dedicated portals without exposing internal notes.',
            },
            {
              step: '03. Deliver & Track',
              detail: 'Publish milestones, collect formal approvals, and archive project records.',
            },
          ],
          pricingSummary: 'Available as a managed deployment or dedicated enterprise license. Contact our team for tailored organization sizing.',
          faqs: [
            {
              question: 'Can Synkron Pulse be hosted on our own infrastructure?',
              answer:
                'Yes. Dedicated enterprise licenses support private cloud or on-premise containerized deployment.',
            },
          ],
          seoTitle: 'Synkron Pulse — Digital Products | Synkron IS',
          seoDescription:
            'Synkron Pulse modular client portal and operations suite developed by Synkron Informatics Services.',
        },
        fr: {
          title: 'Synkron Pulse',
          tagline: 'Espace modulaire de suivi client, jalons projets et livrables.',
          shortDesc:
            'Une plateforme développée par Synkron IS permettant aux équipes B2B et prestataires de structurer portails clients, validations et suivi de service.',
          overview:
            'Synkron Pulse relie l’exécution interne et la relation client dans un espace clair, supprimant les échanges dispersés et les relances manuelles.',
          problem:
            'Les équipes de service perdent un temps précieux à ressaisir des bilans, renvoyer des documents et retrouver des validations par e-mail.',
          solution:
            'Synkron Pulse réunit jalons, validation des livrables, partage documentaire et tickets de support dans un portail sécurisé.',
          features: [
            {
              title: 'Portails Clients Dédiés',
              description:
                'Offrez à chaque client une vue claire des étapes en cours et des livrables validés.',
            },
            {
              title: 'Circuits de Validation Traçables',
              description:
                'Enregistrez l’accord formel du client sur les cahiers des charges et livraisons.',
            },
            {
              title: 'Interface Bilingue Native',
              description:
                'Bascule instantanée anglais et français pour les projets internationaux.',
            },
            {
              title: 'Guichet de Support Intégré',
              description:
                'Suivez les demandes post-livraison avec affectation par membre d’équipe.',
            },
          ],
          targetAudience: [
            'Agences et studios numériques',
            'Cabinets de conseil et d’ingénierie',
            'Prestataires de services IT',
            'Équipes opérations B2B',
          ],
          howItWorks: [
            {
              step: '01. Configuration',
              detail: 'Personnalisez votre espace, vos rôles internes et modèles de projets.',
            },
            {
              step: '02. Accès Client',
              detail: 'Invitez vos clients sur leur espace dédié sans exposer vos notes internes.',
            },
            {
              step: '03. Livraison & Suivi',
              detail: 'Publiez les jalons, collectez les validations et conservez l’historique.',
            },
          ],
          pricingSummary: 'Disponible en déploiement managé ou licence entreprise dédiée. Contactez-nous pour un dimensionnement adapté.',
          faqs: [
            {
              question: 'Synkron Pulse peut-il être hébergé sur notre propre infrastructure ?',
              answer:
                'Oui, nos licences entreprise permettent un déploiement dédié sur votre cloud ou sur site.',
            },
          ],
          seoTitle: 'Synkron Pulse — Produits Numériques | Synkron IS',
          seoDescription:
            'Synkron Pulse, solution de portail client et gestion de livrables développée par Synkron IS.',
        },
      },
    },
    {
      slug: 'synkron-ledger',
      category: 'Management Systems',
      logoText: 'SL',
      coverImage: IMG_ERP,
      screenshots: [IMG_ERP, IMG_PRODUCT],
      status: 'Beta',
      externalUrl: 'https://ledger.synkronis.com',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'Synkron Ledger',
          tagline: 'Precision invoicing, multi-currency expense tracking, and financial clarity.',
          shortDesc:
            'Lightweight financial operations system engineered for SMEs needing clean billing, recurring schedules, and audit-ready exports.',
          overview:
            'Built to remove accounting spreadsheet fragility, Synkron Ledger provides structured invoice lifecycles, payment status reconciliation, and clean reporting.',
          problem:
            'Growing businesses often outgrow basic invoice templates long before full enterprise ERP suites make economic sense.',
          solution:
            'Synkron Ledger delivers fast quote-to-invoice conversion, recurring retainer billing, expense categorization, and tax-ready ledger exports.',
          features: [
            {
              title: 'Quote-to-Invoice Flow',
              description: 'Convert approved proposals into numbered invoices in a single action.',
            },
            {
              title: 'Recurring Billing Rules',
              description: 'Automate monthly maintenance and subscription schedules cleanly.',
            },
            {
              title: 'Audit-Ready Exports',
              description: 'Generate structured CSV and PDF ledgers aligned with accounting workflows.',
            },
          ],
          targetAudience: [
            'Small and mid-sized enterprises',
            'Independent consulting firms',
            'Multi-service commercial teams',
          ],
          howItWorks: [
            {
              step: '01. Set Fiscal Profile',
              detail: 'Configure tax rules, currencies, and invoice numbering sequences.',
            },
            {
              step: '02. Issue & Reconcile',
              detail: 'Send branded documents and track settlement status effortlessly.',
            },
            {
              step: '03. Export & Close',
              detail: 'Share clean monthly summaries directly with your accountant.',
            },
          ],
          pricingSummary: 'Currently in controlled Beta with partner organizations. Early access requests open.',
          faqs: [
            {
              question: 'Does Synkron Ledger support bilingual invoices?',
              answer:
                'Yes, documents can be generated in English or French per client profile.',
            },
          ],
          seoTitle: 'Synkron Ledger — Digital Products | Synkron IS',
          seoDescription:
            'Invoicing and financial management system developed by Synkron Informatics Services.',
        },
        fr: {
          title: 'Synkron Ledger',
          tagline: 'Facturation rigoureuse, suivi des dépenses et visibilité financière.',
          shortDesc:
            'Système de gestion commerciale et financière conçu pour les PME recherchant clarté, récurrence et exports comptables propres.',
          overview:
            'Pensé pour remplacer les facturiers manuels, Synkron Ledger structure devis, factures, relances et journaux de trésorerie.',
          problem:
            'Les entreprises en croissance dépassent vite les modèles bureautiques sans pour autant nécessiter un ERP lourd et complexe.',
          solution:
            'Conversion instantanée des devis en factures, gestion des abonnements récurrents et exports structurés pour votre expert-comptable.',
          features: [
            {
              title: 'Devis vers Facture',
              description: 'Transformez un devis accepté en facture numérotée en un clic.',
            },
            {
              title: 'Facturation Récurrente',
              description: 'Automatisez le suivi des contrats mensuels et maintenances.',
            },
            {
              title: 'Exports Comptables Propres',
              description: 'Produisez des journaux CSV et PDF prêts pour le rapprochement.',
            },
          ],
          targetAudience: [
            'PME et entreprises en croissance',
            'Cabinets de conseil et indépendants',
            'Équipes commerciales de services',
          ],
          howItWorks: [
            {
              step: '01. Paramétrage Fiscal',
              detail: 'Définissez devises, taxes et séries de numérotation.',
            },
            {
              step: '02. Émission & Suivi',
              detail: 'Envoyez vos documents et suivez les règlements en temps réel.',
            },
            {
              step: '03. Clôture Mensuelle',
              detail: 'Transmettez des synthèses fiables à votre comptabilité.',
            },
          ],
          pricingSummary: 'Actuellement en phase Bêta auprès d’entreprises partenaires. Accès anticipé sur demande.',
          faqs: [
            {
              question: 'Peut-on éditer des factures en anglais et en français ?',
              answer:
                'Oui, la langue du document s’adapte automatiquement au profil de chaque client.',
            },
          ],
          seoTitle: 'Synkron Ledger — Produits Numériques | Synkron IS',
          seoDescription:
            'Système de facturation et gestion financière développé par Synkron IS.',
        },
      },
    },
    {
      slug: 'flowgrid-api',
      category: 'Digital Platforms',
      logoText: 'FG',
      coverImage: IMG_HERO,
      screenshots: [IMG_HERO, IMG_PRODUCT],
      status: 'Available',
      externalUrl: 'https://flowgrid.synkronis.com',
      docsUrl: '',
      featured: true,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'FlowGrid Integration Hub',
          tagline: 'Deterministic webhook routing and API synchronization engine.',
          shortDesc:
            'An infrastructure product engineered by Synkron IS to monitor, transform, and deliver cross-system API events reliably.',
          overview:
            'FlowGrid acts as a dependable backbone between your e-commerce, ERP, CRM, and notification services with full payload observability.',
          problem:
            'Point-to-point webhooks fail silently when external APIs throttle or experience transient outages.',
          solution:
            'FlowGrid captures inbound events, validates schemas, retries failed deliveries with backoff, and logs every transition.',
          features: [
            {
              title: 'Guaranteed Delivery Queues',
              description: 'Automatic retry scheduling and dead-letter inspection.',
            },
            {
              title: 'Schema Transformation',
              description: 'Map and normalize JSON payloads between incompatible systems.',
            },
            {
              title: 'Cryptographic Verification',
              description: 'HMAC signature checking on every incoming and outgoing webhook.',
            },
          ],
          targetAudience: [
            'Engineering teams integrating multiple SaaS tools',
            'E-commerce and logistics operators',
            'Fintech & payment operations teams',
          ],
          howItWorks: [
            {
              step: '01. Register Endpoints',
              detail: 'Define source webhooks and target destination APIs.',
            },
            {
              step: '02. Configure Transforms',
              detail: 'Apply field mapping and validation rules cleanly.',
            },
            {
              step: '03. Monitor & Replay',
              detail: 'Inspect delivery history and replay events anytime.',
            },
          ],
          pricingSummary: 'Deployed as part of Synkron IS integration engagements or standalone license.',
          faqs: [
            {
              question: 'Does FlowGrid store sensitive payloads permanently?',
              answer:
                'Retention windows and payload redaction rules are configurable per compliance policy.',
            },
          ],
          seoTitle: 'FlowGrid Integration Hub — Digital Products | Synkron IS',
          seoDescription:
            'Reliable API and webhook orchestration platform developed by Synkron IS.',
        },
        fr: {
          title: 'FlowGrid Integration Hub',
          tagline: 'Moteur fiable de routage de webhooks et de synchronisation d’API.',
          shortDesc:
            'Plateforme technique développée par Synkron IS pour fiabiliser, transformer et superviser les échanges entre systèmes.',
          overview:
            'FlowGrid sert de colonne vertébrale entre vos outils e-commerce, ERP, CRM et passerelles de notification.',
          problem:
            'Les connexions directes entre services échouent silencieusement lors des pics de charge ou micro-coupures.',
          solution:
            'Capture sécurisée des événements, validation de schéma, reprises automatiques et journalisation complète.',
          features: [
            {
              title: 'Files d’Exécution Garanties',
              description: 'Réémission automatique et gestion des événements en échec.',
            },
            {
              title: 'Transformation de Schémas',
              description: 'Normalisation des données entre applications hétérogènes.',
            },
            {
              title: 'Vérification Cryptographique',
              description: 'Contrôle des signatures HMAC sur chaque flux entrant et sortant.',
            },
          ],
          targetAudience: [
            'Équipes techniques connectant plusieurs outils',
            'Opérateurs e-commerce et logistiques',
            'Plateformes financières et métiers',
          ],
          howItWorks: [
            {
              step: '01. Déclarer les Sources',
              detail: 'Connectez vos webhooks entrants et API cibles.',
            },
            {
              step: '02. Définir les Règles',
              detail: 'Configurez le mapping et la validation des champs.',
            },
            {
              step: '03. Superviser & Rejouer',
              detail: 'Consultez l’historique et relancez un flux en un clic.',
            },
          ],
          pricingSummary: 'Déployé dans le cadre de nos missions d’intégration ou sous licence dédiée.',
          faqs: [
            {
              question: 'La durée de conservation des journaux est-elle paramétrable ?',
              answer:
                'Oui, les politiques de rétention et de masquage sont configurables selon vos exigences.',
            },
          ],
          seoTitle: 'FlowGrid Integration Hub — Produits Numériques | Synkron IS',
          seoDescription:
            'Moteur d’orchestration d’API et de webhooks développé par Synkron IS.',
        },
      },
    },
    {
      slug: 'deskcraft-mobile',
      category: 'Mobile Applications',
      logoText: 'DC',
      coverImage: IMG_MOBILE,
      screenshots: [IMG_MOBILE, IMG_STUDIO],
      status: 'Coming Soon',
      externalUrl: 'https://deskcraft.synkronis.com',
      docsUrl: '',
      featured: false,
      publishedEn: true,
      publishedFr: true,
      translations: {
        en: {
          title: 'DeskCraft Field Companion',
          tagline: 'Offline-first mobile checklists, site inspection reports, and team dispatch.',
          shortDesc:
            'Mobile productivity tool designed for technicians, auditors, and field supervisors working across low-connectivity zones.',
          overview:
            'DeskCraft transforms paper inspection sheets into structured digital reports with annotated photos and automatic cloud synchronization.',
          problem:
            'Field teams lose hours retyping handwritten notes and attaching photos back at the office.',
          solution:
            'Capture structured inspections directly on iOS or Android offline, then generate clean client-ready PDFs automatically.',
          features: [
            {
              title: 'Offline Inspection Forms',
              description: 'Complete complex checklists anywhere with local persistence.',
            },
            {
              title: 'Instant PDF Reporting',
              description: 'Export clean branded reports the moment connectivity returns.',
            },
          ],
          targetAudience: [
            'Field maintenance & engineering teams',
            'Quality & safety inspectors',
            'Site supervisors',
          ],
          howItWorks: [
            {
              step: '01. Assign Checklists',
              detail: 'Dispatch inspection templates to field technicians.',
            },
            {
              step: '02. Capture Offline',
              detail: 'Record findings, signatures, and photos seamlessly.',
            },
          ],
          pricingSummary: 'Coming Soon — Request early pilot access with our engineering team.',
          faqs: [
            {
              question: 'When will DeskCraft launch?',
              answer:
                'Pilot deployments are scheduled with select partner organizations ahead of general availability.',
            },
          ],
          seoTitle: 'DeskCraft Field Companion — Digital Products | Synkron IS',
          seoDescription:
            'Offline-first mobile inspection and dispatch application by Synkron IS.',
        },
        fr: {
          title: 'DeskCraft Terrain',
          tagline: 'Rapports d’intervention mobiles hors-ligne et fiches de contrôle terrain.',
          shortDesc:
            'Application mobile conçue pour les techniciens, auditeurs et superviseurs intervenant sans couverture réseau permanente.',
          overview:
            'DeskCraft remplace les fiches papier par des rapports numériques structurés avec photos annotées et synchronisation automatique.',
          problem:
            'Les équipes de terrain perdent un temps considérable à ressaisir leurs comptes rendus au retour au bureau.',
          solution:
            'Saisie fluide sur smartphone hors connexion et génération automatique de rapports PDF structurés.',
          features: [
            {
              title: 'Formulaires Hors-Ligne',
              description: 'Remplissez vos contrôles partout grâce au stockage local sécurisé.',
            },
            {
              title: 'Rapports PDF Instantanés',
              description: 'Produisez des comptes rendus propres dès la synchronisation.',
            },
          ],
          targetAudience: [
            'Équipes techniques et maintenance',
            'Inspecteurs qualité et sécurité',
            'Chefs de chantier et superviseurs',
          ],
          howItWorks: [
            {
              step: '01. Planifier',
              detail: 'Affectez les modèles de contrôle aux intervenants.',
            },
            {
              step: '02. Intervenir',
              detail: 'Collectez constats, signatures et photos sur le terrain.',
            },
          ],
          pricingSummary: 'Bientôt disponible — Demandez à rejoindre le programme pilote.',
          faqs: [
            {
              question: 'Quand DeskCraft sera-t-il disponible ?',
              answer:
                'Les premiers déploiements pilotes sont ouverts sur demande auprès de notre équipe.',
            },
          ],
          seoTitle: 'DeskCraft Terrain — Produits Numériques | Synkron IS',
          seoDescription:
            'Application mobile d’inspection terrain hors-ligne par Synkron IS.',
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
  ]);

  await db.insert(siteConfigs).values([
    {
      key: 'settings',
      data: {
        siteName: 'Synkron Informatics Services',
        shortBrand: 'SYNKRON IS',
        contactEmail: 'contact@synkronis.com',
        phone: '+237 6 90 00 00 00',
        whatsappNumber: '237690000000',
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
          image: IMG_HERO,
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
          {id: 'insights', visible: true, order: 10},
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
                'Services are tailored engineering engagements built specifically for your organization. Digital Products (such as Synkron Pulse and FlowGrid) are ready-to-deploy platforms created and maintained by Synkron IS.',
            },
            fr: {
              question: 'Quelle est la différence entre vos Services et vos Produits Numériques ?',
              answer:
                'Les Services correspondent aux développements sur mesure réalisés pour votre entreprise. Les Produits Numériques (comme Synkron Pulse ou FlowGrid) sont des plateformes prêtes à l’emploi conçues par Synkron IS.',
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
