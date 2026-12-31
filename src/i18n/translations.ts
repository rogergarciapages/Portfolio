export type Locale = 'fr' | 'en';

export const translations = {
  fr: {
    meta: {
      title: "Roger Garcia Pagès | Ingénieur Systèmes & Automatisation · Senior Data Analyst · Suisse Romande",
      description: "Portfolio professionnel de Roger Garcia Pagès. Spécialiste hybride en ingénierie de données, automatisation de processus (Python, SQL, APIs) et stratégie commerciale. Installation en Suisse Romande : Février 2027.",
      keywords: "Roger Garcia Pagès, Ingénieur Systèmes, Automatisation, Data Analyst, Revenue Management, Genève, Vaud, Suisse Romande, Python, SQL, Power BI, Jira, FIFA",
      ogTitle: "Roger Garcia Pagès — Ingénieur Systèmes & Automatisation",
      ogDescription: "15+ ans d'expérience alliant ingénierie de données, automatisation et stratégie commerciale. Libre circulation UE/EFTA.",
    },
    nav: {
      about: "Profil",
      projects: "Projets",
      experience: "Parcours",
      cv: "Curriculum Vitae",
      contact: "Contact",
      switchLangAria: "Changer de langue",
      menuAria: "Ouvrir le menu de navigation",
      toggleThemeAria: "Basculer entre le mode clair et le mode sombre",
      themeLight: "Clair",
      themeDark: "Sombre"
    },
    hero: {
      greeting: "Bonjour, Hello, 今日は — Je suis Roger.",
      name: "Roger Garcia Pagès",
      headline: "Ingénieur Systèmes & Automatisation | Senior Data Analyst | Revenue Manager",
      bio: "Spécialiste hybride avec plus de 15 ans d'expérience alliant ingénierie de données, automatisation de processus (Python, SQL, APIs) et stratégie commerciale (Revenue Management). Passionné par la résolution de problèmes complexes et la création de solutions numériques efficaces.",
      logisticsBadge: "Nationalité Espagnole (Libre circulation UE/EFTA) · Installation en Suisse Romande\u00A0: Février 2027",
      statusIndicator: "Disponible dès Février 2027 · Genève / Vaud",
      ctaCV: "Télécharger CV Unifié (PDF)",
      ctaContact: "Me contacter",
      emailAria: "Envoyer un e-mail à Roger Garcia Pagès",
      callAria: "Appeler Roger Garcia Pagès",
      linkedinAria: "Voir le profil LinkedIn de Roger Garcia Pagès",
      githubAria: "Voir le profil GitHub de Roger Garcia Pagès",
      stats: {
        expYears: "15+",
        expLabel: "Années d'expérience",
        automationImpact: "-40\u00A0%",
        automationLabel: "Tâches manuelles automatisées",
        legalSupport: "FIFA",
        legalLabel: "Ingénierie L3 & Systèmes"
      }
    },
    projects: {
      sectionBadge: "Ingénierie & Données",
      title: "Projets sélectionnés",
      subtitle: "Réalisations d'architectures logicielles, pipelines de données et modélisation algorithmique.",
      viewOnGithub: "Voir sur GitHub",
      liveDemo: "Démonstration",
      closePreview: "Fermer l'aperçu",
      analyticsBannerTitle: "Architecture d'analyse souveraine et respectueuse de la vie privée",
      analyticsBannerText: "Self-hosted Analytics\u00A0: Ce site utilise une instance privée d'Umami Analytics (sans cookies, 100\u00A0% conforme RGPD/LPD).",
      featuredShowcases: [
        {
          id: "sunny16",
          badge: "Application en Production · En ligne",
          statusPill: "120+ Boîtiers & Optiques Analogiques",
          title: "Sunny 16 Rule — Moteur Interactif d'Exposition & Compatibilité Photo",
          subtitle: "Application interactive et dynamique conçue pour aider les photographes, étudiants en photographie et passionnés à maîtriser l'ouverture, la vitesse d'obturation, la profondeur de champ et la compensation d'exposition — couplée à un moteur de compatibilité couvrant plus de 120 boîtiers et optiques analogiques (1950–1990).",
          liveUrl: "https://sunny16rule.com/",
          repoUrl: "https://github.com/rogergarciapages/sunny16",
          domainLabel: "sunny16rule.com",
          highlights: [
            {
              label: "Table d'Exposition & 10 Scènes Lumineuses",
              detail: "De la neige en plein soleil aux néons nocturnes, avec compensation EV (face, latéral, contre-jour) et réglages ouverture/vitesse en temps réel."
            },
            {
              label: "Compatibilité Matériel & Latitude Film",
              detail: "Croise plus de 120 boîtiers, optiques et pellicules (ex. Kodak Portra 400) avec règle anti-flou 1/f à main levée et contrôle de latitude."
            },
            {
              label: "Pédagogique & Calcul Déterministe",
              detail: "Permet aux étudiants et photographes de visualiser ouverture, vitesse et profondeur de champ instantanément et sans dépendance réseau."
            }
          ],
          tags: ["TypeScript", "React Native", "Expo", "Relational Logic", "Algorithm Design", "Exposure Math"],
          screenshot: "/images/sunny16-exposure-table.png",
          width: 1026,
          height: 919,
          screenshotAlt: "Table d'exposition interactive Sunny 16 Rule affichant les scènes lumineuses, ouverture F/16, vitesse 1/500 et latitude de pellicule pour Nikon Nikkormat FTN et Kodak Portra 400",
          screenshotCaption: "Application en production — Table d'exposition interactive",
          expandLabel: "Agrandir l'aperçu"
        },
        {
          id: "sovereign-analytics",
          badge: "Infrastructure Phare · Auto-hébergée",
          statusPill: "Zéro Cookie · 100\u00A0% RGPD / nLPD",
          title: "Architecture d'analyse souveraine et respectueuse de la vie privée",
          subtitle: "Un fork avancé d'Umami Analytics porté au niveau supérieur\u00A0: mesure d'audience sans cookies tiers, 100\u00A0% conforme RGPD et nLPD suisse, avec création de tableaux de bord personnalisés en marque blanche (white-label) pour les parties prenantes de l'entreprise.",
          liveUrl: "",
          repoUrl: "",
          domainLabel: "umami.oncewerehumans.com",
          highlights: [
            {
              label: "Zéro Cookie Tiers",
              detail: "Suivi 100\u00A0% conforme RGPD & nLPD suisse avec souveraineté totale des données — utilisé en production sur ce site."
            },
            {
              label: "Dashboards Sur-Mesure & White-Label",
              detail: "Vues analytiques personnalisées et portails en marque blanche dédiés aux directions et stakeholders."
            },
            {
              label: "Télémétrie Produit Complète",
              detail: "Temps réel, entonnoirs, parcours utilisateurs, rétention, heatmaps, attribution UTM, revenus et suivi d'erreurs."
            }
          ],
          tags: ["Umami Fork", "Auto-hébergé", "White-Label BI", "PostgreSQL", "Docker", "Sans Cookies", "RGPD / nLPD"],
          screenshot: "/images/umami-analytics-dashboard.png",
          width: 1171,
          height: 992,
          screenshotAlt: "Tableau de bord du fork privé Umami Analytics affichant le trafic en temps réel, les visiteurs, les pages vues et les sources pour Sunny16",
          screenshotCaption: "Instance de production en direct — Fork privé Umami",
          expandLabel: "Agrandir l'aperçu"
        }
      ],
      items: [
        {
          id: "email-scrapper",
          title: "Automated Email & AI Classification Pipeline",
          repoUrl: "https://github.com/rogergarciapages/EmailScrapper",
          liveUrl: "",
          tags: ["Python", "Playwright", "AWS S3", "Supabase", "Gemini API", "Docker"],
          description: "Pipeline d'automatisation de bout en bout conçu pour extraire, traiter et archiver des flux d'emails complexes. Le système récupère les messages via IMAP, génère des rendus visuels automatisés (Playwright), stocke les actifs sur AWS S3 et utilise l'API Gemini pour résumer et classifier intelligemment les données dans Supabase.",
          impact: "Traitement continu sans intervention humaine et classification sémantique en temps réel.",
          category: "Cloud & Automation"
        },
        {
          id: "moon-bitcoin",
          title: "Moon Bitcoin — Quantitative Backtesting & Statistical Analytics Engine",
          repoUrl: "https://github.com/rogergarciapages/MoonBitcoin",
          liveUrl: "https://moonbitcoin.oncewerehumans.com/",
          tags: ["Next.js", "TypeScript", "Prisma", "SQL", "Recharts", "Statistical Modeling"],
          description: "Exercice d'analyse de données étudiant la corrélation ou la causalité statistique entre les phases lunaires et les hausses ou baisses du Bitcoin sur 10 ans de données historiques de marché. L'application évalue les corrélations (indice de Pearson), la dispersion de la volatilité et compare des stratégies quantitatives via des tableaux de bord interactifs.",
          impact: "Analyse vectorielle de séries temporelles haute fréquence et modélisation prédictive.",
          category: "FinTech & Data Science"
        }
      ]
    },
    experience: {
      sectionBadge: "Parcours Professionnel",
      title: "Expérience & Expertises Hybrides",
      subtitle: "Un profil multidisciplinaire combinant rigueur technique, haute disponibilité et vision économique.",
      items: [
        {
          period: "2024 – Présent",
          company: "Département Juridique de la FIFA",
          location: "Zurich / Remote",
          role: "L3 Support / Systems & Automation Engineer",
          focus: "Python, Jira, APIs, High-Availability Systems",
          description: "Ingénierie de support niveau 3 et fiabilisation des plateformes critiques du département juridique. Développement de scripts d'automatisation en Python, orchestration des flux d'API et optimisation des workflows Jira dans un environnement réglementaire strict à haute disponibilité."
        },
        {
          period: "2022 – Présent",
          company: "Atos / McDonald’s Belgique",
          location: "Remote (Usage quotidien du français)",
          role: "Auditeur & Data Analyst",
          focus: "Reporting 111 restaurants, Power BI, SQL, Compliance, -40 % manuel",
          description: "Conception et automatisation du reporting financier, opérationnel et de conformité pour 111 restaurants. Modélisation de flux ETL via SQL et création de dashboards Power BI stratégiques, générant une réduction de 40\u00A0% du temps alloué aux tâches manuelles."
        },
        {
          period: "2023",
          company: "DataForce (Projet Siri)",
          location: "Remote",
          role: "AI Data Trainer / NLP Specialist",
          focus: "Validation de datasets IA, Search Intent, Edge Cases",
          description: "Évaluation qualitative et annotation fine de requêtes vocales et contextuelles d'IA en français et espagnol. Analyse approfondie de l'intention de recherche utilisateur, validation d'arbres décisionnels NLP et identification de cas limites (edge cases)."
        },
        {
          period: "2020 – 2022",
          company: "Pivot Stratégique & Reconversion Data",
          location: "Formation d'excellence",
          role: "Spécialisation Ingénierie de Données & Cybersécurité",
          focus: "Certifications Google Data Analytics & Google Cybersecurity",
          description: "Montée en compétences approfondie en Python, SQL, R, modélisation relationnelle, architectures cloud et protocoles de sécurisation des données avec obtention de double certification professionnelle Google."
        },
        {
          period: "2009 – 2020",
          company: "BeachMate / Nexus",
          location: "Espagne / International",
          role: "Senior Revenue & Yield Manager",
          focus: "Tarification dynamique, SiteMinder, OTAs, Forecasting sur 5 destinations",
          description: "Direction de la stratégie de tarification dynamique et de distribution numérique pour un portefeuille hôtelier sur 5 marchés clés. Gestion avancée des canaux OTAs, paramétrage fin des Channel Managers (SiteMinder) et maximisation de l'ADR / RevPAR via des modèles prédictifs d'élasticité prix."
        }
      ]
    },
    cvCenter: {
      title: "Téléchargement du CV",
      subtitle: "CV (Éditions Claire & Sombre)",
      unifiedCard: {
        badge: "CV PDF disponible",
        storageTag: "Téléchargement depuis Roger AWS-cave",
        title: "Polyvalent · Systèmes, Data Analytics & Revenue Operations",
        focusLabel: "Périmètre complet unifié\u00A0:",
        focus: "Ingénierie & Automatisation Python/Jira/APIs · Architecture SQL/ETL & Power BI · IA/NLP & Datasets · Revenue Management & E-commerce.",
        summary: "Document de référence en 2 pages, fidèle à la charte typographique suisse d'origine, disponible en versions Thème Clair et Thème Sombre.",
        downloadLight: "PDF Thème Clair",
        downloadDark: "PDF Thème Sombre",
        preview: "Aperçu interactif",
        lightFile: "/cv/ROGER_GARCIA_PAGES_Unified_Resume_Light.pdf",
        darkFile: "/cv/ROGER_GARCIA_PAGES_Unified_Resume_Dark.pdf",
        pillars: [
          {
            title: "1. Ingénierie & Ops",
            skills: "Python, Groovy, APIs REST, Jira/ServiceNow, Support L3, Cloud AWS/S3."
          },
          {
            title: "2. Data Analytics & BI",
            skills: "SQL avancé, ETL, Power BI (DAX), Pandas, modélisation financière, KPIs."
          },
          {
            title: "3. IA, NLP & Qualité",
            skills: "Datasets IA, Search Intent, analyse d'incidents, conformité, RCA."
          },
          {
            title: "4. Revenue & E-com",
            skills: "Dynamic Pricing, Yield Management, SiteMinder, OTAs, Forecasting."
          }
        ]
      }
    },
    footer: {
      rights: "Tous droits réservés.",
      swissRomande: "Suisse Romande (Genève · Lausanne · Vaud)",
      legalStatus: "Ressortissant UE/EFTA · Mobilité Suisse Romande Février 2027",
      builtWith: "Conçu avec Astro, TypeScript & Tailwind CSS dans le respect des standards typographiques suisses.",
      privacyTitle: "Protection des Données & Conformité Légale (Suisse nLPD & UE RGPD)",
      privacyNote: "Ce site respecte scrupuleusement la loi fédérale suisse sur la protection des données (nLPD) et le RGPD européen. Aucun cookie tiers ni traceur publicitaire n'est utilisé. Les données d'accès sont stockées localement en mémoire de session (sessionStorage) sur votre terminal et peuvent être révoquées à tout moment.",
      analyticsNote: "Mesures d'audience souveraines et anonymes hébergées sur une instance privée d'Umami Analytics (sans cookies, conforme nLPD/RGPD).",
      resetSession: "Réinitialiser la session d'accès"
    },
    contact: {
      sectionBadge: "Disponibilité & Contact",
      title: "Échangeons sur vos opportunités",
      subtitle: "Actuellement ouvert aux échanges avec les recruteurs et directeurs techniques de l'arc lémanique.",
      emailLabel: "Adresse e-mail directe",
      phoneLabel: "Ligne directe (WhatsApp & Appel)",
      locationLabel: "Zone géographique visée",
      locationValue: "Genève, Lausanne, Canton de Vaud & Arc lémanique",
      mobilityLabel: "Statut d'immigration",
      mobilityValue: "Nationalité Espagnole · Libre circulation UE/EFTA (Permis B direct)",
      sendEmail: "Écrire un e-mail",
      copyEmail: "Copier l'adresse",
      copied: "Adresse copiée\u00A0!"
    }
  },
  en: {
    meta: {
      title: "Roger Garcia Pagès | Systems & Automation Engineer · Senior Data Analyst · Western Switzerland",
      description: "Professional portfolio of Roger Garcia Pagès. Hybrid specialist in data engineering, process automation (Python, SQL, APIs), and commercial strategy. Relocating to French-Speaking Switzerland: February 2027.",
      keywords: "Roger Garcia Pagès, Systems Engineer, Automation, Data Analyst, Revenue Management, Geneva, Lausanne, Vaud, Switzerland, Python, SQL, Power BI, Jira, FIFA",
      ogTitle: "Roger Garcia Pagès — Systems & Automation Engineer",
      ogDescription: "15+ years of experience combining data engineering, automation, and commercial strategy. EU/EFTA Free Movement.",
    },
    nav: {
      about: "Profile",
      projects: "Projects",
      experience: "Trajectory",
      cv: "Curriculum Vitae",
      contact: "Contact",
      switchLangAria: "Switch language",
      menuAria: "Open navigation menu",
      toggleThemeAria: "Toggle light and dark mode",
      themeLight: "Light",
      themeDark: "Dark"
    },
    hero: {
      greeting: "Hello, Bonjour, 今日は — I'm Roger.",
      name: "Roger Garcia Pagès",
      headline: "Systems & Automation Engineer | Senior Data Analyst | Revenue Manager",
      bio: "Hybrid specialist with 15+ years of experience combining data engineering, process automation (Python, SQL, APIs), and commercial strategy (Revenue Management). Passionate about solving complex problems and turning ideas into scalable digital solutions.",
      logisticsBadge: "Spanish Nationality (EU/EFTA Free Movement) · Relocating to French-Speaking Switzerland: February 2027",
      statusIndicator: "Available from February 2027 · Geneva / Vaud",
      ctaCV: "Download Unified CV (PDF)",
      ctaContact: "Get in touch",
      emailAria: "Send an email to Roger Garcia Pagès",
      callAria: "Call Roger Garcia Pagès",
      linkedinAria: "View Roger Garcia Pagès' LinkedIn profile",
      githubAria: "View Roger Garcia Pagès' GitHub profile",
      stats: {
        expYears: "15+",
        expLabel: "Years of experience",
        automationImpact: "-40%",
        automationLabel: "Manual tasks automated",
        legalSupport: "FIFA",
        legalLabel: "L3 Systems & Engineering"
      }
    },
    projects: {
      sectionBadge: "Engineering & Data",
      title: "Selected Projects",
      subtitle: "Software architecture implementations, production data pipelines, and quantitative algorithms.",
      viewOnGithub: "View on GitHub",
      liveDemo: "Live Demo",
      closePreview: "Close preview",
      analyticsBannerTitle: "Sovereign, Privacy-First Analytics Architecture",
      analyticsBannerText: "Self-hosted Analytics: This site uses a private Umami Analytics instance (cookie-free, 100% GDPR/FADP compliant).",
      featuredShowcases: [
        {
          id: "sunny16",
          badge: "Featured Production App · Live",
          statusPill: "120+ Vintage Cameras & Lenses",
          title: "Sunny 16 Rule — Interactive Photography Exposure & Vintage Gear Engine",
          subtitle: "Dynamic interactive web app built to help photographers, photography students, and film enthusiasts master aperture, shutter speed, depth of field, and exposure compensation — paired with a hardware-aware compatibility engine covering 120+ vintage analog cameras and lenses (1950s–1990s).",
          liveUrl: "https://sunny16rule.com/",
          repoUrl: "https://github.com/rogergarciapages/sunny16",
          domainLabel: "sunny16rule.com",
          highlights: [
            {
              label: "Dynamic Exposure Table & 10 Lighting Scenes",
              detail: "Covers bright snow/sand to night neon with Frontlit, Sidelit (+1 EV) & Backlit (+2 EV) compensation and live aperture/shutter recommendations."
            },
            {
              label: "Hardware-Aware Gear & Film Latitude",
              detail: "Cross-references 120+ vintage bodies, lenses, and film stocks (e.g. Kodak Portra 400) with 1/f handheld anti-shake priority and safe latitude checks."
            },
            {
              label: "Educational & Deterministic Precision",
              detail: "Helps students and photographers visualize aperture, shutter speed, and depth of field with instant calculations and zero network dependency."
            }
          ],
          tags: ["TypeScript", "React Native", "Expo", "Relational Logic", "Algorithm Design", "Exposure Math"],
          screenshot: "/images/sunny16-exposure-table.png",
          width: 1026,
          height: 919,
          screenshotAlt: "Sunny 16 Rule interactive exposure table showing lighting scenes, aperture F/16, shutter 1/500, and film latitude checks for Nikon Nikkormat FTN and Kodak Portra 400",
          screenshotCaption: "Live production app — Interactive Exposure Table",
          expandLabel: "View full preview"
        },
        {
          id: "sovereign-analytics",
          badge: "Featured Infrastructure · Self-Hosted",
          statusPill: "Zero Cookies · 100% GDPR / FADP",
          title: "Sovereign, Privacy-First Analytics Architecture",
          subtitle: "An extended fork of Umami Analytics taken to the next level — delivering enterprise-grade analytics with zero third-party cookies and full GDPR & Swiss FADP compliance, while adding custom white-label dashboards for company stakeholders.",
          liveUrl: "",
          repoUrl: "",
          domainLabel: "umami.oncewerehumans.com",
          highlights: [
            {
              label: "Zero Third-Party Cookies",
              detail: "100% GDPR & Swiss FADP (nLPD) compliant tracking with full data sovereignty — actively powering this portfolio."
            },
            {
              label: "Custom & White-Label Dashboards",
              detail: "Tailored executive reporting views and branded portals built for internal and external company stakeholders."
            },
            {
              label: "Full-Suite Product Telemetry",
              detail: "Realtime traffic, funnels, user journeys, retention, heatmaps, UTM attribution, revenue & error monitoring."
            }
          ],
          tags: ["Umami Fork", "Self-Hosted", "White-Label BI", "PostgreSQL", "Docker", "Zero Cookies", "GDPR / FADP"],
          screenshot: "/images/umami-analytics-dashboard.png",
          width: 1171,
          height: 992,
          screenshotAlt: "Private Umami Analytics fork dashboard showing real-time traffic, visitors, page views, and referral sources for Sunny16",
          screenshotCaption: "Live production instance — Private Umami fork",
          expandLabel: "View full dashboard"
        }
      ],
      items: [
        {
          id: "email-scrapper",
          title: "Automated Email & AI Classification Pipeline",
          repoUrl: "https://github.com/rogergarciapages/EmailScrapper",
          liveUrl: "",
          tags: ["Python", "Playwright", "AWS S3", "Supabase", "Gemini API", "Docker"],
          description: "End-to-end automation pipeline built to extract, process, and archive complex email workflows. Fetches messages via IMAP, generates automated headless screenshots (Playwright), stores assets in AWS S3, and leverages the Gemini API to summarize and classify structured data into Supabase.",
          impact: "Unattended continuous processing and real-time semantic categorization.",
          category: "Cloud & Automation"
        },
        {
          id: "moon-bitcoin",
          title: "Moon Bitcoin — Quantitative Backtesting & Statistical Analytics Engine",
          repoUrl: "https://github.com/rogergarciapages/MoonBitcoin",
          liveUrl: "https://moonbitcoin.oncewerehumans.com/",
          tags: ["Next.js", "TypeScript", "Prisma", "SQL", "Recharts", "Statistical Modeling"],
          description: "Data analysis exercise testing whether any statistical correlation or causality exists between lunar phases and Bitcoin price rallies or drawdowns across 10 years of historical market data. Evaluates Pearson correlations, volatility dispersion, and benchmarks quantitative strategies through interactive dashboards.",
          impact: "Vectorized high-frequency time-series analysis and quantitative modeling.",
          category: "FinTech & Data Science"
        }
      ]
    },
    experience: {
      sectionBadge: "Career Trajectory",
      title: "Career Highlights & Hybrid Expertise",
      subtitle: "A multidisciplinary background pairing deep engineering rigor, high availability, and business acumen.",
      items: [
        {
          period: "2024 – Present",
          company: "FIFA Legal Department",
          location: "Zurich / Remote",
          role: "L3 Support / Systems & Automation Engineer",
          focus: "Python, Jira, APIs, High-Availability Systems",
          description: "Level 3 systems engineering and reliability maintenance for mission-critical legal department platforms. Developing automated Python scripts, orchestrating secure API workflows, and tuning Jira service operations within a strictly audited environment."
        },
        {
          period: "2022 – Present",
          company: "Atos / McDonald’s Belgium",
          location: "Remote (Daily professional French)",
          role: "Auditor & Data Analyst",
          focus: "111 restaurants reporting, Power BI, SQL, Compliance, -40% manual workload",
          description: "Designed and automated financial, operational, and compliance reporting across 111 franchise locations. Engineered automated SQL ETL pipelines and executive Power BI dashboards, slashing manual reporting workload by 40%."
        },
        {
          period: "2023",
          company: "DataForce (Siri Project)",
          location: "Remote",
          role: "AI Data Trainer / NLP Specialist",
          focus: "AI Datasets Validation, Search Intent, Edge Cases",
          description: "Conducted high-precision evaluation and fine annotation of voice and contextual queries in French and Spanish. Analyzed intent hierarchies, tested conversational edge cases, and benchmarked NLP classification accuracy."
        },
        {
          period: "2020 – 2022",
          company: "Strategic Pivot & Data Specialization",
          location: "Advanced Technical Programs",
          role: "Data Engineering & Cybersecurity Specialization",
          focus: "Google Data Analytics & Google Cybersecurity Professional Certifications",
          description: "Deep technical immersion in Python, SQL, R, relational data modeling, cloud workflows, and data security governance, earning dual Google Professional Certifications."
        },
        {
          period: "2009 – 2020",
          company: "BeachMate / Nexus",
          location: "Spain / International",
          role: "Senior Revenue & Yield Manager",
          focus: "Dynamic pricing, SiteMinder, OTAs, 5-destination forecasting",
          description: "Led dynamic pricing and multi-channel digital distribution strategies across 5 major leisure destinations. Administered OTA partnerships, tuned SiteMinder channel integrations, and optimized ADR / RevPAR via price elasticity forecasting."
        }
      ]
    },
    cvCenter: {
      title: "CV Download",
      subtitle: "Resume (Light & Dark Editions)",
      unifiedCard: {
        badge: "PDF CV Available",
        storageTag: "Download from Roger AWS-cave",
        title: "Versatile Systems, Data Analytics & Revenue Operations",
        focusLabel: "Unified Core Scope:",
        focus: "Python/Jira/APIs Systems & Automation · SQL/ETL & Power BI Architecture · AI/NLP Datasets · Revenue Management & E-commerce.",
        summary: "Precision 2-page document with exact Swiss visual cohesion, provided in both Light Theme and Dark Theme PDF editions.",
        downloadLight: "Light Theme PDF",
        downloadDark: "Dark Theme PDF",
        preview: "Interactive Preview",
        lightFile: "/cv/ROGER_GARCIA_PAGES_Unified_Resume_Light.pdf",
        darkFile: "/cv/ROGER_GARCIA_PAGES_Unified_Resume_Dark.pdf",
        pillars: [
          {
            title: "1. Engineering & Ops",
            skills: "Python, Groovy, REST APIs, Jira/ServiceNow, L3 Support, AWS/S3 Cloud."
          },
          {
            title: "2. Data Analytics & BI",
            skills: "Advanced SQL, ETL, Power BI (DAX), Pandas, Financial Modeling, KPIs."
          },
          {
            title: "3. AI, NLP & Quality",
            skills: "AI Datasets, Search Intent, Incident Analysis, Compliance, RCA."
          },
          {
            title: "4. Revenue & E-com",
            skills: "Dynamic Pricing, Yield Management, SiteMinder, OTAs, Forecasting."
          }
        ]
      }
    },
    footer: {
      rights: "All rights reserved.",
      swissRomande: "Western Switzerland (Geneva · Lausanne · Vaud)",
      legalStatus: "EU/EFTA Citizen · Western Switzerland Relocation February 2027",
      builtWith: "Engineered with Astro, TypeScript & Tailwind CSS following Swiss International Typographic principles.",
      privacyTitle: "Data Protection & Legal Compliance (Swiss FADP / nFADP & EU GDPR)",
      privacyNote: "This website strictly adheres to the Swiss Federal Act on Data Protection (FADP/nFADP) and the EU General Data Protection Regulation (GDPR). Zero third-party tracking cookies or advertising pixels are used. Access authorization tokens reside strictly in local session storage (sessionStorage) on your device and can be revoked at any time.",
      analyticsNote: "Sovereign, anonymous audience metrics hosted on a private Umami Analytics instance (cookie-free, FADP/GDPR compliant).",
      resetSession: "Reset access session"
    },
    contact: {
      sectionBadge: "Availability & Inquiries",
      title: "Let's Discuss New Opportunities",
      subtitle: "Actively welcoming inquiries from engineering leaders and talent recruiters across Lake Geneva.",
      emailLabel: "Direct Email Address",
      phoneLabel: "Direct Phone Line (Call & WhatsApp)",
      locationLabel: "Target Location",
      locationValue: "Geneva, Lausanne, Canton of Vaud & Lake Geneva Basin",
      mobilityLabel: "Work Authorization",
      mobilityValue: "Spanish Citizen · EU/EFTA Free Movement (Direct B Permit)",
      sendEmail: "Send an Email",
      copyEmail: "Copy Address",
      copied: "Address Copied!"
    }
  }
};
