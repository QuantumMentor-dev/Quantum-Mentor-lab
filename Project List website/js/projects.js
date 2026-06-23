/* =========================================================
   projects.js — Central Project Database
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

const PROJECTS = [
  {
    id: "quantum-mentor-lab",
    name: "Quantum Mentor-Lab",
    slug: "quantum-mentor-lab",
    type: "Website",
    purpose: "Project Showcase",
    status: "Working",
    featured: true,
    shortDescription: "A professional project showcase website that lists apps, extensions, websites, templates, AI tools, books, and future digital products.",
    fullDescription: "Quantum Mentor-Lab is a central showcase platform built to organize and display digital products in one searchable and filterable hub. Visitors can easily discover what each project does, track active updates, read usage guides, and access downloads.",
    logo: "assets/logos/quantum-mentor-lab-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["showcase", "portfolio", "quantum", "static hub"],
    features: [
      "Dynamic project card generation",
      "Unified global configurations",
      "Responsive layout for mobile and desktop",
      "Filterable categories bar",
      "Detail page template loading",
      "Fast static rendering with no backend load"
    ],
    futureFeatures: [
      "Advanced keyword search index",
      "Live analytics on project downloads",
      "Admin settings dashboard integration"
    ],
    howToUse: [
      "Explore the index.html page to view all listed cards.",
      "Use the filter chips to search by project status or type.",
      "Click 'View Details' to open the details sheet."
    ],
    downloadLink: "",
    liveLink: "index.html",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-06-18",
    createdYear: "2026"
  },
  {
    id: "mailforge",
    name: "MailForge / Email Pro",
    slug: "mailforge",
    type: "Windows Desktop App",
    purpose: "Email Marketing",
    status: "Updating",
    featured: true,
    shortDescription: "A professional email marketing desktop app with contacts, campaigns, email composer, templates, SMTP accounts, and AI assistant features.",
    fullDescription: "MailForge is a fully-featured Windows email marketing client designed to manage bulk marketing campaigns locally. Features contacts synchronization, rich template editing, email verification systems, scheduling parameters, and smart AI copy writing support.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["email", "marketing", "smtp", "campaigns", "desktop app"],
    features: [
      "Local contact list management and segmentation",
      "Campaign tracking and analytics charts",
      "Email html templates composer",
      "Multi-SMTP account rotator",
      "Real-time syntax validation and filter logs",
      "Backup and restore configuration tools"
    ],
    futureFeatures: [
      "Direct API integrations with SendGrid and Mailgun",
      "Advanced AI subject-line testing suite",
      "Automated list deduplication routines"
    ],
    howToUse: [
      "Install the Windows application setup binary.",
      "Open the application and configure your SMTP account settings.",
      "Import your email subscriber contacts file.",
      "Compose a new template, choose a list, and click Send Campaign."
    ],
    downloadLink: "https://github.com/",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "4.1.2",
    lastUpdated: "2026-06-10",
    createdYear: "2025"
  },
  {
    id: "email-marketing-v4-pro",
    name: "Email Marketing V4 Pro",
    slug: "email-marketing-v4-pro",
    type: "Chrome Extension",
    purpose: "Email Marketing",
    status: "Updating",
    featured: false,
    shortDescription: "A Chrome extension system for email marketing workflows, connected with uninstall pages to guide users.",
    fullDescription: "Email Marketing V4 Pro is a browser-integrated campaign helper that coordinates email extraction, validation, and template layouts directly from your browser. Includes redirects to install, update, and uninstall guides for seamless UX flow.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["chrome extension", "marketing", "email tools", "leads"],
    features: [
      "Browser page mail address scanner",
      "Single-click bulk contact capture",
      "Integrated templates formatting helpers",
      "Local memory sync across sessions"
    ],
    futureFeatures: [
      "Multi-device cloud synchronization",
      "Automatic address check via DNS",
      "Integrated feedback modal on settings page"
    ],
    howToUse: [
      "Add the extension to Chrome via the Developer Options panel.",
      "Click the extension bar icon on any webpage to scan.",
      "Export captured listings from the panel list."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "4.0.0",
    lastUpdated: "2026-05-15",
    createdYear: "2025"
  },
  {
    id: "dataforge",
    name: "DataForge",
    slug: "dataforge",
    type: "Chrome Extension",
    purpose: "Data Extraction",
    status: "Updating",
    featured: true,
    shortDescription: "A focused email marketing data extraction extension designed to extract emails, websites, phone numbers, and company names from webpages.",
    fullDescription: "DataForge is a high-performance browser extension that parses complex web directory documents to extract valuable lead lists. It separates company details, verified addresses, and telephone profiles cleanly for CSV export.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["scraper", "data", "emails", "leads", "extension"],
    features: [
      "Real-time mail and phone number detector",
      "Company title extraction metadata checks",
      "Duplicate listing suppression parameters",
      "CSV lead sheet exporter"
    ],
    futureFeatures: [
      "AI-driven lead qualification rankings",
      "Auto-scrolling pagination extractor support",
      "HubSpot CRM dashboard connections"
    ],
    howToUse: [
      "Install DataForge from the extension store page.",
      "Navigate to the directory list you want to capture.",
      "Click Extractor panel and download the formatted CSV file."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "https://chromewebstore.google.com/",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "2.5.0",
    lastUpdated: "2026-06-01",
    createdYear: "2026"
  },
  {
    id: "advanced-email-cleaner",
    name: "Advanced Email Cleaner Template",
    slug: "advanced-email-cleaner",
    type: "Excel Template",
    purpose: "Email Marketing",
    status: "Updating",
    featured: false,
    shortDescription: "An advanced Excel-based email cleaner template that helps remove fake, sample, placeholder, and unwanted email addresses.",
    fullDescription: "Advanced Email Cleaner is a macro-driven Microsoft Excel template engineered for marketers who need to clean their CRM databases locally. It filters domain types, filters syntax mistakes, and checks lists against global blocklists.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["excel", "data cleaning", "domain filter", "crm template"],
    features: [
      "Automated macro deduplication engine",
      "Fake domain syntax identifier rules",
      "Role-based mail separator filters (admin@, sales@)",
      "High-speed processing up to 100k rows"
    ],
    futureFeatures: [
      "Google Sheets cloud version script integration",
      "Domain MX check API validator macros",
      "Advanced stats summary panel report"
    ],
    howToUse: [
      "Open the template workbook in Microsoft Excel with macros enabled.",
      "Paste your email database list into Column A.",
      "Click the 'Process List' clean macro trigger button."
    ],
    downloadLink: "https://github.com/",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.4.0",
    lastUpdated: "2026-04-20",
    createdYear: "2026"
  },
  {
    id: "keyforge-studio",
    name: "KeyForge Studio",
    slug: "keyforge-studio",
    type: "License System",
    purpose: "Licensing",
    status: "Working",
    featured: true,
    shortDescription: "A license key management system designed to generate, validate, and manage product keys for apps and extensions.",
    fullDescription: "KeyForge Studio is an offline-friendly, cryptographic license key generation and validation server framework. It enables creators to integrate local license key registration checks within their applications, protecting assets from unlicensed redistributions.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["security", "licensing", "encryption", "anti-piracy"],
    features: [
      "Encrypted cryptokey hash generation scripts",
      "Machine-fingerprint hardware binding support",
      "Expiry validation duration timers",
      "Client integration libraries for JS and C++"
    ],
    futureFeatures: [
      "Stripe payment success webhook automations",
      "Multi-user admin management console dashboard",
      "Dynamic device unbinding dashboard portals"
    ],
    howToUse: [
      "Include the client library code within your desktop application.",
      "Generate licensing keys using the KeyForge studio interface.",
      "Have clients register their key upon program launch initialization."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.1.0",
    lastUpdated: "2026-06-15",
    createdYear: "2026"
  },
  {
    id: "nexus-ai",
    name: "NEXUS AI",
    slug: "nexus-ai",
    type: "Windows Desktop App",
    purpose: "AI Assistant",
    status: "Working",
    featured: true,
    shortDescription: "A professional AI computer assistant designed to help users with tools, automation, productivity, and desktop workflows.",
    fullDescription: "NEXUS AI is a desktop application that integrates local LLMs and cloud APIs directly into the Windows OS environment. It automates file management, formats code blocks, processes command executions, and supports voice actions.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["ai assistant", "llm", "automation", "productivity"],
    features: [
      "Keyboard shortcut prompt interface overlays",
      "Local file analysis search indexing integrations",
      "Text summarizer and code builder helpers",
      "Voice dictation audio inputs converter"
    ],
    futureFeatures: [
      "Custom system agent workflow builders",
      "Multi-modal image generation tools integration",
      "Local server deployment containers"
    ],
    howToUse: [
      "Download the setup binary and complete configuration.",
      "Launch using the default key toggle shortcut (Alt + Space).",
      "Type prompts, request scripts, or command actions."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "0.9.5",
    lastUpdated: "2026-05-30",
    createdYear: "2026"
  },
  {
    id: "nexus-ai-ide",
    name: "Nexus AI IDE",
    slug: "nexus-ai-ide",
    type: "Windows Desktop App",
    purpose: "Productivity",
    status: "Working",
    featured: false,
    shortDescription: "An AI-powered IDE concept with advanced agent workflows, repository indexing, semantic search, and debugging.",
    fullDescription: "Nexus AI IDE is an integrated development environment with AI-first capabilities built in. It runs semantic search indices over your workspace repositories, resolves linting bugs automatically, and supports team-level collaboration pipelines.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["editor", "ide", "developer tools", "agentic coding"],
    features: [
      "Local vector storage code indexing",
      "Agentic patch code application validation",
      "Integrated shell debug tools",
      "Offline packaging and code bundle modules"
    ],
    futureFeatures: [
      "Direct Vercel and Netlify build sync setups",
      "Advanced git branch conflict analyzer",
      "Remote container workspace integration"
    ],
    howToUse: [
      "Open the Nexus IDE and select a workspace project directory.",
      "Allow the initial repository code index process to complete.",
      "Request code changes using natural language chat sidebar."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "0.2.0",
    lastUpdated: "2026-06-05",
    createdYear: "2026"
  },
  {
    id: "hira-ai",
    name: "Hira AI Assistant",
    slug: "hira-ai",
    type: "AI Assistant",
    purpose: "AI Assistant",
    status: "Working",
    featured: true,
    shortDescription: "A voice-based AI assistant web app with real-time audio interaction and Gemini Live API integration.",
    fullDescription: "Hira AI Assistant is a web-based client utilizing low-latency audio pipes connected to Google Gemini Live API. It supports instant speech response, memory profile customization, and dark futuristic layouts.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["gemini live", "voice assistant", "web app", "real-time audio"],
    features: [
      "Voice-to-voice conversation API link channels",
      "Custom assistant persona templates profiles",
      "Dark futuristic glassmorphism theme design",
      "Chat history export data outputs converter"
    ],
    futureFeatures: [
      "External tool execution capabilities integrations",
      "Live screen sharing analysis support",
      "Voice fingerprint biometric security login"
    ],
    howToUse: [
      "Launch the web application page URL link.",
      "Grant browser microphone permission settings on prompt.",
      "Click the call toggle button to speak in real-time."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-06-12",
    createdYear: "2026"
  },
  {
    id: "docuforge-pro",
    name: "DocuForge Pro / PDF Tools App",
    slug: "docuforge-pro",
    type: "Windows Desktop App",
    purpose: "PDF Tools",
    status: "Working",
    featured: false,
    shortDescription: "A complete PDF tools desktop app with PDF organize, optimize, convert, edit, and AI PDF assistant features.",
    fullDescription: "DocuForge Pro is an all-in-one PDF organizer and editor. It processes bulk PDF page operations, optimizes print layouts, converts formats safely, and offers an AI chatbot to summarize files locally.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["pdf utility", "converter", "compressor", "local files"],
    features: [
      "Page insertion, rotation, splitting, and merging",
      "Vector resolution file size compression parameters",
      "AI text scanner and layout formats converter",
      "Local password encryptions generator tools"
    ],
    futureFeatures: [
      "Cloud-based document template synchronization",
      "Multi-signature certificate security authorities",
      "Automated tabular cell values extractor macros"
    ],
    howToUse: [
      "Load files directly into the central drop region.",
      "Choose your conversion or manipulation parameters options.",
      "Process layout and save the modified output file."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.1",
    lastUpdated: "2026-05-18",
    createdYear: "2026"
  },
  {
    id: "nodeforge",
    name: "NodeForge",
    slug: "nodeforge",
    type: "Windows Desktop App",
    purpose: "Productivity",
    status: "Updating",
    featured: false,
    shortDescription: "A professional desktop workspace and diagramming tool for creating visual nodes and shapes workflows.",
    fullDescription: "NodeForge is a vector-based diagram editor that lets you map complex data networks, organize software diagrams, or visualize layouts. It includes auto-routing lines and high-performance canvas systems.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["diagrams", "mindmap", "charts", "canvas editor"],
    features: [
      "Infinite 2D zoom canvas graphic layers",
      "Auto-routing connection wire algorithms",
      "Custom card templates and node color markers",
      "High quality export parameters (SVG, PNG, PDF)"
    ],
    futureFeatures: [
      "Real-time team synchronization pipeline setups",
      "Dynamic data binding module charts integration",
      "Markdown export file documentation generator"
    ],
    howToUse: [
      "Start the NodeForge workspace dashboard window.",
      "Drag shape templates from side panels directly onto screen.",
      "Connect nodes by clicking and dragging link circles."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.2.0",
    lastUpdated: "2026-06-03",
    createdYear: "2026"
  },
  {
    id: "youtuber-desktop",
    name: "YouTuber Desktop App",
    slug: "youtuber-desktop",
    type: "Windows Desktop App",
    purpose: "Branding",
    status: "Working",
    featured: false,
    shortDescription: "A YouTube creator desktop app for SEO titles, descriptions, thumbnail prompts, and stats.",
    fullDescription: "YouTuber Desktop is a dedicated management app for video editors and channels managers. It assists in composing meta titles, organizing keyword descriptions, cataloging analytics metrics, and generating thumbnail drafts.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["youtube assistant", "seo meta", "content creator", "analytics"],
    features: [
      "SEO title checker and keyword density suggestions",
      "Automated tag list configurations exporter",
      "Midjourney image descriptions thumbnail template helper",
      "Channel metrics statistics graphing interface"
    ],
    futureFeatures: [
      "Automated video schedule publication connectors",
      "AI multi-language audio dub transcript engines",
      "Competitor channels comparison reports panel"
    ],
    howToUse: [
      "Open YouTuber Desktop App on your system.",
      "Paste your draft transcript into prompt analysis zones.",
      "Review generated SEO titles, tags, and description fields."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "0.8.0",
    lastUpdated: "2026-04-10",
    createdYear: "2026"
  },
  {
    id: "data-vault",
    name: "Data Vault",
    slug: "data-vault",
    type: "Windows Desktop App",
    purpose: "Productivity",
    status: "Working",
    featured: false,
    shortDescription: "A personal research and data vault desktop app for storing, searching, and managing useful information.",
    fullDescription: "Data Vault is a highly secure, local-first repository program. It stores text documentation, reference codes, files assets, and web clippings with indexing parameters to ensure fast retrieval.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["archive", "database", "offline binder", "notes organiser"],
    features: [
      "Local SQLite file index structures setup",
      "Fuzzy keyword matches search logic modules",
      "Drag-drop asset attachments storage binder",
      "AES-256 local database file encryption key checks"
    ],
    futureFeatures: [
      "Encrypted cloud backups setup endpoints",
      "Browser extension companion clipping modules",
      "Export profiles to Markdown binders folder"
    ],
    howToUse: [
      "Install and run the Data Vault client setup wizard.",
      "Create a local database workspace directory folder path.",
      "Click 'New Entry' to insert reference notes and tags."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-06-14",
    createdYear: "2026"
  },
  {
    id: "studypilot",
    name: "StudyPilot",
    slug: "studypilot",
    type: "Chrome Extension",
    purpose: "Student Tool",
    status: "Updating",
    featured: false,
    shortDescription: "A student-focused Chrome extension designed to support learning workflows and useful browser features.",
    fullDescription: "StudyPilot is an academic productivity extension that lets students overlay highlight scripts, collect quote summaries, record flashcard definitions, and log task status during research sessions.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["student extension", "homework organizer", "highlight clipboard"],
    features: [
      "Webpage highlighting and clip organizer panel",
      "Flashcards auto-generator script module",
      "Simple local task lists track dashboard",
      "PDF annotation page support tools"
    ],
    futureFeatures: [
      "Anki flashcards format export configurations",
      "Quizlet study decks imports integration",
      "School workspace class link systems"
    ],
    howToUse: [
      "Install StudyPilot extension in your Chrome browser.",
      "Select text on any learning article and right-click to highlight.",
      "Open panel overlay (Alt + P) to review clips and review deck."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.3.1",
    lastUpdated: "2026-05-10",
    createdYear: "2025"
  },
  {
    id: "focuswall-pro",
    name: "FocusWall Pro",
    slug: "focuswall-pro",
    type: "Chrome Extension",
    purpose: "Productivity",
    status: "Working",
    featured: true,
    shortDescription: "A custom browser website blocker extension that helps users block distracting sites and improve focus.",
    fullDescription: "FocusWall Pro is a utility extension built to block distractions during focus sessions. Users can adjust schedules, set up timer cycles, and configure redirect routes to custom blocklist pages.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["focus tool", "distraction blocker", "productivity", "timer"],
    features: [
      "Strict domain matches redirection rules",
      "Pomodoro focus timer session setups",
      "Custom blocklist configuration tables",
      "Focus analytics charts of blocked hits"
    ],
    futureFeatures: [
      "Hardcore lock-out mode parameters overrides",
      "Sync block lists across Google profile profiles",
      "Productive task check-off gate validations"
    ],
    howToUse: [
      "Install FocusWall Pro extension from the developer panel.",
      "Add distracting websites to the blocklist settings tab.",
      "Activate a focus timer session and enjoy distraction-free work."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "https://chromewebstore.google.com/",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "2.0.0",
    lastUpdated: "2026-06-11",
    createdYear: "2026"
  },
  {
    id: "mediavault-downloader-app",
    name: "MediaVault Downloader Desktop App",
    slug: "mediavault-downloader-app",
    type: "Windows Desktop App",
    purpose: "Download Tool",
    status: "Working",
    featured: false,
    shortDescription: "A media downloader desktop app concept for downloading video and audio in high quality.",
    fullDescription: "MediaVault Downloader App is a high-speed video capture and media file download client. It uses multi-stream pipelines to fetch files from supported sharing platforms, saving folders locally.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["downloader client", "video saver", "audio extraction", "desktop utility"],
    features: [
      "Batch URL processing queues lists",
      "HD video and MP3 audio quality options selection",
      "Local download folders organizer logs",
      "Resume interrupted download stream links"
    ],
    futureFeatures: [
      "Direct cloud uploads support (Google Drive, Dropbox)",
      "Integrated audio file formatting converters",
      "Browser extension quick-click capture companion"
    ],
    howToUse: [
      "Run the MediaVault desktop client setup wizard.",
      "Copy any media link from your browser to clipboard.",
      "Paste link, select quality, and click Start Download."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-03-15",
    createdYear: "2026"
  },
  {
    id: "mediavault-downloader-website",
    name: "MediaVault Downloader Website",
    slug: "mediavault-downloader-website",
    type: "Website",
    purpose: "Download Tool",
    status: "Working",
    featured: false,
    shortDescription: "A website version of MediaVault Downloader designed to help users access media download features.",
    fullDescription: "MediaVault Downloader Website is a serverless frontend layout that links file conversions. It offers clean forms, dynamic download links creation, and usage guides.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["web tool", "downloader online", "no install conversion"],
    features: [
      "Static responsive converter landing layout",
      "Instant link pasting form controls",
      "Instruction guides and FAQ cards modules",
      "Clean dark responsive style template"
    ],
    futureFeatures: [
      "Cloud transcoding queue pipelines",
      "Browser bookmarklet downloader integrations",
      "PWA offline app installer profile support"
    ],
    howToUse: [
      "Navigate to the MediaVault web tool landing page.",
      "Paste your media source link into the input form.",
      "Select desired quality format option and click Download."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-05-18",
    createdYear: "2026"
  },
  {
    id: "anivault-wp",
    name: "AniVault / AnimeKhor WordPress Website",
    slug: "anivault-wp",
    type: "WordPress Website",
    purpose: "Anime / Media",
    status: "Updating",
    featured: false,
    shortDescription: "A WordPress anime website project including theme setup, episode pages, and required legal pages.",
    fullDescription: "AniVault WP is a community-focused portal developed using WordPress. It integrates structures for video embeds, lists series, publishes news posts, and manages required legal documents.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["wordpress theme", "anime stream", "community site"],
    features: [
      "Preloaded series taxonomies and tagging system",
      "Custom page layouts for streams integration",
      "Required page layouts setups (privacy, DMCA, disclaimer)",
      "High speed loading cache optimizer hooks"
    ],
    futureFeatures: [
      "Dynamic discord server sync hooks bots",
      "User watch-list save storage profiles plugin",
      "Automated video embed backup mirror rotators"
    ],
    howToUse: [
      "Set up WordPress admin portal environment.",
      "Activate the AniVault streaming parent theme.",
      "Publish catalog episodes under series dashboard links."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "2.1.0",
    lastUpdated: "2026-06-08",
    createdYear: "2025"
  },
  {
    id: "anivault-custom",
    name: "AniVault Custom Website",
    slug: "anivault-custom",
    type: "Website",
    purpose: "Anime / Media",
    status: "Working",
    featured: false,
    shortDescription: "A custom-built anime website version using modern web technologies and episode management.",
    fullDescription: "AniVault Custom is a static frontend project that utilizes catalog arrays to serve video files. It includes high-fidelity search features, responsive watch panels, and dark futuristic layouts.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["custom portal", "player dynamic", "database design", "anime"],
    features: [
      "Custom HTML5 streaming player integration",
      "Lightweight dynamic listing load methods",
      "Responsive category grid structures",
      "Clean minimal navigation headers"
    ],
    futureFeatures: [
      "Serverless user profile sync pipelines",
      "Integrated comments dashboard modules",
      "Mirror sources validation scripts"
    ],
    howToUse: [
      "Explore the custom client repository portal.",
      "Click on any anime card title inside grid sheets.",
      "Toggle servers and click play on screen to stream."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-06-14",
    createdYear: "2026"
  },
  {
    id: "donghuastream",
    name: "DonghuaStream Theme and Core Plugin",
    slug: "donghuastream",
    type: "WordPress Theme",
    purpose: "Anime / Media",
    status: "Updating",
    featured: false,
    shortDescription: "A WordPress theme and plugin system for anime streaming-style content.",
    fullDescription: "DonghuaStream Theme is a specialized streaming layout template. It optimizes page sizes, displays playlists, tracks episode records, and formats download pages.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["wordpress parent", "plugin widgets", "video player template"],
    features: [
      "Fast page load speed theme styles",
      "Series playlists generation widgets",
      "Custom stream links meta fields fields",
      "Gutenberg block structures templates"
    ],
    futureFeatures: [
      "Automatic thumbnail generation plugins",
      "Direct API import tool schedules",
      "Ad-blocking warnings checker notifications"
    ],
    howToUse: [
      "Upload the theme ZIP file directly into WordPress admin panel.",
      "Install the required companion Core Plugin module.",
      "Adjust layout parameters using Customizer live theme panel."
    ],
    downloadLink: "https://github.com/",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.5.0",
    lastUpdated: "2026-04-30",
    createdYear: "2026"
  },
  {
    id: "quantum-mentor-world-wp",
    name: "Quantum Mentor World WordPress Website",
    slug: "quantum-mentor-world-wp",
    type: "WordPress Website",
    purpose: "Knowledge Sharing",
    status: "Working",
    featured: true,
    shortDescription: "A large WordPress resource site for sharing books, software, games, AI apps, and courses.",
    fullDescription: "Quantum Mentor World WP is a comprehensive educational resource index. It catalogs courses, software binaries, extensions, design guides, book documents, and templates in an search-index format.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["e-learning portal", "wordpress site", "resource lists"],
    features: [
      "Massive categorisation hierarchy lists setups",
      "Secure download links redirect routing",
      "Newsletter sign-up widgets hooks",
      "Search-engine-optimised schema definitions structures"
    ],
    futureFeatures: [
      "Premium subscriber login zone dashboards",
      "Multi-creator contribution portal plugins",
      "Live chat support desk integrations"
    ],
    howToUse: [
      "Browse the resources index via main category filters.",
      "Select the program or learning materials post card.",
      "Navigate to the download links area to fetch assets."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "3.2.0",
    lastUpdated: "2026-06-16",
    createdYear: "2026"
  },
  {
    id: "quantum-mentor-world-custom",
    name: "Quantum Mentor World Custom Website",
    slug: "quantum-mentor-world-custom",
    type: "Website",
    purpose: "Knowledge Sharing",
    status: "Working",
    featured: false,
    shortDescription: "A custom version of Quantum Mentor World planned with modern frontend and publishing workflows.",
    fullDescription: "Quantum Mentor World Custom is a static framework iteration aimed at optimizing load speeds. It runs using custom database arrays, search structures, and asset grids.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["custom framework", "learning static", "no db page loader"],
    features: [
      "Direct serverless data grid loaders",
      "Filter chip category index routes",
      "Lightweight stylesheet rules design",
      "Click-ready legal documents overlays"
    ],
    futureFeatures: [
      "Vector search indexing configurations",
      "Static page compile deployment pipelines",
      "User list save memory profiles"
    ],
    howToUse: [
      "Open the custom static catalog showcase site.",
      "Filter by desired course or templates type tags.",
      "Review the description and download documents."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-05-20",
    createdYear: "2026"
  },
  {
    id: "quantum-mentor-branding",
    name: "Quantum Mentor Official Branding",
    slug: "quantum-mentor-branding",
    type: "Branding",
    purpose: "Branding",
    status: "Updating",
    featured: false,
    shortDescription: "A branding and logo system for Quantum Mentor Official, including professional logo assets.",
    fullDescription: "Quantum Mentor Official Branding comprises vector source files, text logotypes, colored marks, transparent backgrounds, and typography guidelines to unify visual designs across all apps.",
    logo: "assets/logos/quantum-mentor-lab-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["logos assets", "brand guidelines", "vector formats", "design kit"],
    features: [
      "Hi-res vector graphics assets (SVG, PNG, AI)",
      "Standard transparent background layouts",
      "Colors palettes definition hex tokens docs",
      "Standard typographies guidelines charts"
    ],
    futureFeatures: [
      "Dynamic HTML style guides builder scripts",
      "Video intro templates and sound marks sets",
      "Interactive style editor UI dashboards"
    ],
    howToUse: [
      "Download the branding resources archive folder.",
      "Reference files in assets directories of your tools.",
      "Maintain color codes guidelines in stylesheet rules."
    ],
    downloadLink: "https://github.com/",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "2.0.0",
    lastUpdated: "2026-06-18",
    createdYear: "2026"
  },
  {
    id: "drawio-desktop",
    name: "Draw.io Desktop",
    slug: "drawio-desktop",
    type: "Windows Desktop App",
    purpose: "Productivity",
    status: "Will Be Working",
    featured: false,
    shortDescription: "A future desktop diagramming app concept inspired by visual workflow tools.",
    fullDescription: "Draw.io Desktop is an offline-friendly flowchart mapping app designed for developers who need to map processes, database models, or structural diagrams without cloud access.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["diagram app", "flowchart mapper", "offline tool"],
    features: [
      "Offline diagram building worksheets",
      "Built-in symbols and arrows libraries",
      "Export diagrams to XML and PNG formats",
      "Grid snapping and positioning helpers"
    ],
    futureFeatures: [
      "AI diagram-from-prompt generation macros",
      "Dynamic database tables layout parsers",
      "Team review whiteboard integrations"
    ],
    howToUse: [
      "Open the application locally after installation.",
      "Drag and drop symbols from the side panel to the main grid sheet.",
      "Export your completed diagram mockup to PNG or PDF format."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "",
    lastUpdated: "",
    createdYear: "2027"
  },
  {
    id: "extension-thank-you",
    name: "Extension Install Thank You Page",
    slug: "extension-thank-you",
    type: "Support Page",
    purpose: "Project Showcase",
    status: "Working",
    featured: false,
    shortDescription: "A Netlify-ready landing page that appears when users install an extension.",
    fullDescription: "A simple page that browser extensions load automatically upon installation. It registers the profile, thanks the user, and presents key setup guide links and contact channels.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["support page", "landing page", "user onboarding"],
    features: [
      "Fast static rendering layout design",
      "Click-ready setup tutorial videos guides",
      "Dynamic social links targets redirection",
      "Integrated contact buttons overlay sheets"
    ],
    futureFeatures: [
      "Automated subscriber mail signups modules",
      "Dynamic user name personalization parameters",
      "FAQs expandable cards block listings"
    ],
    howToUse: [
      "Set up your extension's background script trigger parameters.",
      "Add this landing URL route to target on install event.",
      "Users will land here and review quick start documentation."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-05-12",
    createdYear: "2026"
  },
  {
    id: "extension-uninstall",
    name: "Extension Uninstall Feedback Page",
    slug: "extension-uninstall",
    type: "Support Page",
    purpose: "Project Showcase",
    status: "Working",
    featured: false,
    shortDescription: "A Netlify-ready feedback page that appears when users uninstall an extension.",
    fullDescription: "A feedback page loaded in the browser when an extension is removed. It displays a simple, secure forms questionnaire to capture reasons for removal and suggestions.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["support page", "uninstall page", "user survey"],
    features: [
      "Secure questionnaire forms markup sheets",
      "No-database API serverless submission paths",
      "Contact support details dashboard cards",
      "Dark futuristic visual style matches"
    ],
    futureFeatures: [
      "Dynamic question options load parameters",
      "Alternative tools recommendations display rules",
      "Automatic bug report ticket generation"
    ],
    howToUse: [
      "Register the uninstall survey URL in Chrome extension settings.",
      "User uninstalls will trigger navigation route automatically.",
      "Form submissions send feedback logs to the configured admin API."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-05-12",
    createdYear: "2026"
  },
  {
    id: "extension-update",
    name: "Extension Upgrade / What’s New Page",
    slug: "extension-update",
    type: "Support Page",
    purpose: "Project Showcase",
    status: "Working",
    featured: false,
    shortDescription: "A Netlify-ready update page that shows users what features were changed.",
    fullDescription: "A what's new landing page launched when extensions receive background updates. It catalogs changelog items, presents new menus, and highlights fixes.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["support page", "upgrade page", "changelog documentation"],
    features: [
      "Clean feature comparison layout grids",
      "Detailed versions changelog logs tables",
      "Quick tutorial videos placeholder links",
      "Optimized static build layout rules"
    ],
    futureFeatures: [
      "Dynamic interactive feature tour overlay scripts",
      "Feedback emoji ratings components integration",
      "Support tickets submission portals overlay"
    ],
    howToUse: [
      "Map update check redirect hooks in extension backgrounds.",
      "Route client to this page after version upgrades occur.",
      "Clients review new layouts guidelines sheets."
    ],
    downloadLink: "",
    liveLink: "https://github.com/",
    chromeStoreLink: "",
    githubLink: "https://github.com/",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "1.0.0",
    lastUpdated: "2026-05-12",
    createdYear: "2026"
  },
  {
    id: "future-knowledge-books",
    name: "Future Knowledge Books / eBook Library",
    slug: "future-knowledge-books",
    type: "Book / Knowledge Resource",
    purpose: "Knowledge Sharing",
    status: "Will Be Working",
    featured: false,
    shortDescription: "A future knowledge resource section for sharing books, guides, and tutorials.",
    fullDescription: "A proposed digital bookstore indexing technical guides, marketing e-books, development tutorials, and design resources planned to help creators grow their online businesses.",
    logo: "assets/logos/placeholder-logo.png",
    screenshots: ["assets/screenshots/placeholder-screenshot.png"],
    tags: ["ebooks library", "learning guides", "future materials"],
    features: [
      "Dynamic books card display layouts",
      "Details preview sheet interfaces templates",
      "Download catalog formats indicators",
      "Category tags categorization parameters"
    ],
    futureFeatures: [
      "PDF viewer integration overlays scripts",
      "Integrated audio book files player widgets",
      "Interactive reader progress profiles memory"
    ],
    howToUse: [
      "Select a book from the digital shelf catalog.",
      "Click the preview button to read first chapter summary drafts.",
      "Download the PDF, EPUB, or audio formats when they become available."
    ],
    downloadLink: "",
    liveLink: "",
    chromeStoreLink: "",
    githubLink: "",
    docsLink: "",
    youtubeLink: "",
    whatsappChannelLink: "",
    contactLink: "",
    version: "",
    lastUpdated: "",
    createdYear: "2027"
  }
];

/* ── Database Query Helpers ─────────────────────────────── */

function getAllProjects() {
  return PROJECTS;
}

function getProjectById(id) {
  return PROJECTS.find(project => project.id === id) || null;
}

function getFeaturedProjects() {
  return PROJECTS.filter(project => project.featured === true);
}

function getProjectsByStatus(status) {
  return PROJECTS.filter(project => project.status === status);
}

function getProjectsByType(type) {
  return PROJECTS.filter(project => project.type === type);
}

function getProjectsByPurpose(purpose) {
  return PROJECTS.filter(project => project.purpose === purpose);
}

function getProjectStats() {
  return {
    total: PROJECTS.length,
    completed: PROJECTS.filter(project => project.status === "Completed").length,
    working: PROJECTS.filter(project => project.status === "Working").length,
    updating: PROJECTS.filter(project => project.status === "Updating").length,
    future: PROJECTS.filter(project => project.status === "Will Be Working").length
  };
}
