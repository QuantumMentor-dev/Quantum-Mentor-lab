# Quantum Mentor-Lab — Project Showcase Hub

A professional, dynamic, and fully responsive showcase hub built using raw frontend technologies (HTML, CSS, JavaScript) to organize, search, filter, and review digital projects, applications, websites, templates, extensions, and learning materials.

## 🚀 Key Features

1. **Centralized Static Database**: All project details are configured inside a single structured file `js/projects.js` allowing seamless database maintenance.
2. **Instant Live Search**: Instantly parses project tags, titles, features, status badges, descriptions, and categories dynamically as the user types.
3. **Advanced Category Filters**: Filters items dynamically by platform types, operational status, target categories, or productivity goals.
4. **Dynamic Detail Pages**: Decodes query ID slugs (`project.html?id=mailforge`), loads content templates dynamically, handles missing data fallbacks, and displays dynamically relevance-scored similar projects.
5. **Dynamic Contact & Info Systems**: Displays global configs (WhatsApp, YouTube feeds, email) and filters empty attributes dynamically to hide inactive cards.
6. **Fully Responsive Theme**: Fits mobile, tablet, and widescreen viewports correctly with mobile menu toggle drawers, clamp typography, and touch target sizes.
7. **Production Security Headers**: Includes clickjacking protection, Content Security Policies, referrer limits, and custom routing configurations optimized for Netlify static deployments.

---

## 📂 Folder Structure

```txt
quantum-mentor-lab/
├── assets/                     # Graphic resources
│   ├── logos/                  # Brand and project logo icons
│   ├── screenshots/            # Showcase images
│   └── downloads/              # Local installer packages and README guidelines
├── css/                        # Theme styling rules
│   ├── main.css                # Typography design system tokens
│   ├── home.css                # Homepage layouts
│   ├── project.css             # Obsolete layout overrides (kept for compatibility)
│   ├── style.css               # Main theme, component overlays, unified entry point
│   ├── responsive.css          # Breakpoints overrides
│   └── animations.css          # Motion effects and media constraints
├── js/                         # JavaScript controllers
│   ├── config.js               # Global creator settings
│   ├── projects.js             # Static project items database list
│   ├── main.js                 # Homepage initializer and action compilers
│   ├── search.js               # Live search engine
│   ├── filters.js              # Categories filter count algorithms
│   ├── project-detail.js       # Detail page loaders and scoring algorithms
│   └── contact.js              # Support cards filter loaders
├── pages/                      # Subdirectory files
│   └── privacy.html            # Static legal guidelines
├── index.html                  # Homepage shell
├── project.html                # Project detail template shell
├── contact.html                # Contact directory shell
├── about.html                  # About platform shell
├── netlify.toml                # Netlify headers, builds, and redirect mappings
└── README.md                   # Platform documentation
```

---

## 💻 Local Setup & Development

To test or host the showcase website locally:

1. Clone or download the repository directory.
2. Launch a static HTTP server. (e.g. Node.js `live-server` or python `http.server`):
   ```bash
   # Using Node.js
   npx live-server --port=8000 --no-browser
   
   # Using Python
   python -m http.server 8000
   ```
3. Navigate to `http://localhost:8000` inside your browser.

---

## 📝 Adding or Editing Projects

To modify, update, or add a project card:
1. Open [js/projects.js](file:///f:/Project%20List%20website/js/projects.js).
2. Append a new object containing all required fields to the `PROJECTS` array database.
3. Validate that your fields (`features`, `futureFeatures`, `howToUse`) contain at least 3 items each and status definitions match accepted parameters (`Working`, `Completed`, `Updating`, `Will Be Working`).
