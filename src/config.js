/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  edit this file, nothing else.
   =====================================================================
   This is the ONLY file you need to change for normal edits.
   The page reads everything below and builds itself from it.

   New here? Open the website and read the friendly "Start here" box at
   the top — it walks you through the first steps. (You can hide that box
   later: see GUIDE below.)

   How this file works:
     • Lines starting with //  are comments (notes to you). They are
       ignored by the website. You can read them or delete them.
     • Each setting looks like   key: "value",
       Change the text inside the "quotes". Keep the quotes and the
       comma at the end.
     • A 👉 EDIT marker means "this is a thing you'll probably change".

   If something breaks after an edit, you most likely deleted a quote,
   a comma, or a curly brace { }. Undo your last change and try again.
   (Tip: edit in VS Code — it's free and colours the text, so a missing
   quote is easy to spot.)
   ===================================================================== */


/* =====================================================================
   ⭐ QUICK START — edit these 6 things first (5 minutes)
   ---------------------------------------------------------------------
   1. your name ........... HERO → name
   2. your tagline ........ HERO → tagline
   3. your photo .......... ABOUT → photo  (drop a file in public/assets/img)
   4. one project ......... PROJECTS → first item in the list
   5. your email .......... CONTACT → email   (and SOCIAL → mail)
   6. the accent colour ... THEME → palette   ("slate" "forest" "sunset" "violet" "rose" "ocean" "mono")
      (and try THEME → style  "soft" or "flat"  for a whole different look)

   The example content below is GENERIC on purpose — it fits anyone
   (student, designer, writer, maker, career-changer…). Replace it with
   your own. Everything already looks finished, so take your time.
   ===================================================================== */


const SITE = {

  /* ===================================================================
     ===== THEME (colours & font) =====================================
     ===================================================================
     Pick ONE palette name below. To preview another, change the word
     and refresh — OR just click the colour buttons in the "Start here"
     box on the website. Want fully custom colours? Open src/styles.css
     and edit the variables at the very top — the README shows you how. */
  theme: {
    palette: "sunset",        // 👉 EDIT — colour: "slate" "forest" "sunset" "violet" "rose" "ocean" "mono"
    style: "soft",           // 👉 EDIT — the "look": "soft" (rounded, default) or "flat" (squared/editorial)
    defaultMode: "auto",     // "auto" follows the visitor's device · or force "light" / "dark"
    font: "system",          // "system" (fast, no download) or a Google Font name — see README
  },

  /* ===================================================================
     ===== GUIDE (the "Start here" help box on the website) ===========
     ===================================================================
     A friendly box at the top of your site that teaches you what to do.
     Only YOU really need it. When you're finished setting up, set
     show: false to remove it for good. (Visitors can also click ✕ to
     hide it in their own browser.) */
  guide: {
    show: false,             // Set true to show the setup guide.
  },

  /* ===================================================================
     ===== COMMUNITY  (where this template comes from) ================
     ===================================================================
     A friendly link to the portfolio community — a place to find more
     templates, get help, and share the site you build. It appears in
     the "Start here" box while you set up. Set show: false to hide it. */
  community: {
    show: true,
    label: "Portfolio Starter Kit on GitHub",
    url: "https://github.com/Christian-Y-Wu/portfolio-starter-kit",   // 👉 EDIT — the community's web address
  },

  /* ===================================================================
     ===== SITE / SEO  (how your site looks in Google & when shared) ==
     ===================================================================
     Fill these in once your site is online. The url is the address
     people will visit (you get it from GitHub Pages — see the README). */
  site: {
    url: "",   // 👉 EDIT — your live web address
    title: "Yaswanth Kongara — Personal Portfolio",              // 👉 EDIT — shows in the browser tab & Google
    description: "Yaswanth Kongara’s portfolio of full-stack web development and AI projects.",
    ogImage: "assets/img/og-image.svg",   // 👉 EDIT — the picture shown when your link is shared (1200×630)
    locale: "en",                          // language code, e.g. "en", "pt", "da"
  },

  /* ===================================================================
     ===== NAVBAR  (the bar pinned to the top) ========================
     =================================================================== */
  nav: {
    brand: "Yaswanth Kongara",       // 👉 EDIT — your name or logo text (top-left)
    showThemeToggle: true,   // the light/dark switch
    showDotRail: true,       // the little dots on the right that show which section you're in (set false to hide)
    commandPalette: true,    // the quick search (press Ctrl/⌘ + K or "/") — jump anywhere, switch theme, copy email
  },

  /* ===================================================================
     ===== HERO  (the big first screen — your headline moment) ========
     =================================================================== */
  hero: {
    statusText: "Open to entry-level software development roles",
    statusOpen: true,                  // true = green dot, false = grey dot
    eyebrow: "Hi, my name is",         // the small line above your name
    name: "Yaswanth Kongara",          // 👉 EDIT — your full name
    nameHighlight: "Kongara",          // part of your name to underline in the accent colour ("" for none)
    tagline: "I build full-stack applications and AI tools with responsive interfaces, REST APIs, and authentication.",
    typewriter: false,                 // OPTIONAL typing animation on the name (off under reduced-motion)

    // The two buttons under your tagline. The "href" jumps to a section.
    primaryCta:   { label: "View my work", href: "#projects" },  // 👉 EDIT
    secondaryCta: { label: "About me",     href: "#about" },     // 👉 EDIT

    // "Download CV" button → put your real PDF at assets/cv.pdf (keep the name).
    // Not got a CV? Set show: false to hide the button.
    cv: { show: true, label: "Download CV", file: "assets/cv.pdf" },

    // The "At a glance" card on the right. Each row scrolls to a section.
    // icon names: user · briefcase · graduation · wrench · folder · pen · map-pin · mail
    glanceTitle: "At a glance",
    glance: [
      { icon: "map-pin", label: "Based in", value: "Hyderabad, Telangana", href: "#about" },
      { icon: "graduation", label: "Education", value: "Computer Science and Engineering", href: "#education" },
      { icon: "briefcase", label: "Internship", value: "AMDOX Technologies", href: "#experience" },
      { icon: "folder", label: "Projects", value: "Full-stack and AI applications", href: "#projects" },
    ],
  },

  /* ===================================================================
     ===== SECTION ORDER & VISIBILITY  (the "section registry") =======
     ===================================================================
     This single list controls which sections appear AND their order.
       • To HIDE a section:    change show: true  →  show: false
       • To REORDER sections:  move a whole line up or down
       • To RENAME a nav link: change the "nav" text
     The "id" must stay the same (the code matches content to it). */
  sections: [
    { id: "about", nav: "About", show: true },
    { id: "now", nav: "Now", show: true },
    { id: "stats", nav: "Highlights", show: false },
    { id: "experience", nav: "Experience", show: true },
    { id: "education", nav: "Education", show: true },
    { id: "skills", nav: "Skills", show: true },
    { id: "projects", nav: "Projects", show: true },
    { id: "certificates", nav: "Certificates", show: true },
    { id: "writing", nav: "Writing", show: false },
    { id: "testimonials", nav: "References", show: false },
    { id: "contact", nav: "Contact", show: true },
  ],

  /* ===================================================================
     ===== ABOUT ======================================================
     =================================================================== */
  about: {
    intro: "My background and interests",
    photo: "assets/img/yaswanth-kongara.jpg",
    photoAlt: "Portrait of Yaswanth Kongara",
    paragraphs: ["I’m Yaswanth, a developer based in Hyderabad with a background in Computer Science and Engineering. I build full-stack web applications and AI tools, including responsive interfaces, REST APIs, and authentication.", "I’ve worked on a placement portal, a personal finance tracker, and an AI interview evaluation tool. Outside of software, I helped lead choreography and coordination as a member of my college dance crew."],
    interests: ["Full-stack development", "AI applications", "Dancing"],
    quickFacts: [
      { label: "Location", value: "Hyderabad, Telangana" },
      { label: "Focus", value: "Full-stack web development and AI" },
    ],
  },

  /* ===================================================================
     ===== NOW  (what you're up to right now) — safe to delete ========
     ===================================================================
     A friendly "currently" list. icon names: wrench · pen · folder · user */
  now: {
    intro: "What I’m working on",
    items: [
      { icon: "graduation", text: "I’m currently a Java full-stack trainee at Codegnan IT Solutions." },
      { icon: "folder", text: "Building PlaceMate, a student placement and internship portal." },
      { icon: "briefcase", text: "I’m looking for an entry-level software development role." },
    ],
  },

  /* ===================================================================
     ===== HIGHLIGHTS / STATS  ("by the numbers") — safe to delete ====
     ===================================================================
     A row of big numbers that gently count up when scrolled into view.
     OFF by default — set the "stats" line in the section list above to
     show: true to switch it on.
       value · any text — "5+", "100%", "30"
       label · what the number means */
  stats: {
    intro: "Career highlights",
    items: [],
  },

  /* ===================================================================
     ===== EXPERIENCE  (your history — a timeline) ====================
     ===================================================================
     This works for ANY field — jobs, internships, volunteering, clubs.
     Copy a whole { ... } block to add another entry. Each block:
       title  · your role / position
       org    · the place (company, school, group…)
       dates  · any text, e.g. "2022 — Present"
       logo   · OPTIONAL small image path, or "" for none
       bullets· 1–3 short lines about what you did (a list) */
  experience: {
    intro: "Training and internships",
    items: [
      {
        title: "Java Full-Stack Trainee",
        org: "Codegnan IT Solutions",
        dates: "Aug 2026 – Present",
        bullets: ["Studying Java full-stack development at Codegnan IT Solutions, with a focus on core Java and object-oriented programming.", "Practicing front-end development by building interactive web pages with HTML, CSS, and JavaScript.", "Learning to write SQL queries and connect Java applications to relational databases to store and retrieve data."],
      },
      {
        title: "Web Development Intern",
        org: "AMDOX Technologies",
        dates: "Oct 2025 – Jan 2026",
        bullets: ["Developed responsive web pages with HTML, CSS, and JavaScript.", "Built and debugged frontend components on project-based assignments.", "Collaborated with team members on feature implementation and learned the team’s deployment workflow."],
      },
    ],
  },

  /* ===================================================================
     ===== EDUCATION  (same timeline pattern, simpler) ================
     =================================================================== */
  education: {
    intro: "Computer Science and Engineering",
    items: [
      {
        title: "B.Tech in Computer Science and Engineering",
        org: "Kalasalingam Academy of Research and Education",
        dates: "Sep 2022 – 2026",
        bullets: ["Srivilliputtur, Tamil Nadu", "CGPA: 7.3/10"],
      },
      {
        title: "Intermediate",
        org: "Sri Chaitanya Educational Institution",
        dates: "2020 – 2022",
        bullets: ["Kurnool, Andhra Pradesh", "Percentage: 72.20%"],
      },
      {
        title: "10th Standard",
        org: "Sri Saraswathi High School",
        dates: "2019 – 2020",
        bullets: ["Pedavadugoor, Andhra Pradesh", "Percentage: 92.1%"],
      },
    ],
  },

  /* ===================================================================
     ===== SKILLS / TOOLKIT  (grouped tags) ===========================
     ===================================================================
     Group your skills however makes sense for YOU. Rename the groups,
     add your own. Each group has a "name" and a list of "items". */
  skills: {
    intro: "Languages, frameworks, and tools I use",
    groups: [
      { name: "Languages", items: ["Java", "JavaScript"] },
      { name: "Frontend", items: ["HTML", "CSS", "React.js"] },
      { name: "Backend", items: ["Node.js", "Express.js", "Spring Boot", "Flask", "REST APIs", "JWT"] },
      { name: "Databases", items: ["MongoDB", "MySQL"] },
      { name: "AI and NLP", items: ["OpenAI API", "spaCy", "NLTK"] },
      { name: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
    ],
  },

  /* ===================================================================
     ===== PROJECTS  (your work — the star of the show) ===============
     ===================================================================
     "Projects" can be anything you've made or done — paid or personal,
     big or small. Copy a whole { ... } block to add one. Each block:
       featured · true makes the card big & wide (use for your best one)
       title, description · what it is
       image · a picture path, or "" for a text-only project card
       tags  · a few short labels (skills, topics — your call)
       links · buttons on the card. Set a url to "" to hide that button.
               type can be "demo", "source", or any label you like. */
  projects: {
    filters: true,
    intro: "Placement tools, personal finance, and AI-assisted interviews",
    items: [
      {
        featured: true,
        title: "PlaceMate",
        description: "A student placement and internship portal for browsing opportunities, comparing skills against role requirements, and tracking applications. It includes résumé upload and profile management.",
        image: "",
        tags: ["React", "JavaScript", "CSS", "Java", "Spring Boot", "REST APIs", "MySQL"],
        links: [
          { type: "source", label: "GitHub repository", url: "https://github.com/Yaswanthkongara/PlaceMate" },
        ],
      },
      {
        featured: false,
        title: "SpendWise",
        description: "A personal finance tracker for managing income, expenses, and savings. It includes category filters, spending charts, and JWT-based authentication.",
        image: "",
        tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
        links: [
          { type: "demo", label: "Live demo", url: "https://spendwise-mu-ruby.vercel.app/" },
        ],
      },
      {
        featured: false,
        title: "AI Interview & Evaluation Platform",
        description: "An interview screening platform that extracts skills and experience from résumés using spaCy and NLTK, then uses the OpenAI API to score candidate responses.",
        image: "",
        tags: ["Python", "Flask", "SQLAlchemy", "spaCy", "NLTK", "OpenAI API", "JWT", "REST APIs"],
        links: [
          {
            type: "source",
            label: "GitHub repository",
            url: "https://github.com/Yaswanthkongara/AI-Interview-Evaluation-Platform",
          },
        ],
      },
    ],
  },

  // Certificates appear in the order listed. Add a date or credential link when available.
  certificates: {
    intro: "Cloud fundamentals and web development training",
    items: [
      {
        title: "Microsoft Azure Fundamentals",
        issuer: "Simplilearn",
        url: "https://drive.google.com/file/d/1Mh6etsvrPwmWUFMJD7UMpk5ZDrN0-7aJ/view?usp=drive_link",
      },
      {
        title: "Introduction to AWS Solutions",
        issuer: "Simplilearn",
        url: "https://drive.google.com/file/d/1fI8Btmk-QkdHPKwQxoArtydGiqH-nKjq/view?usp=drive_link",
      },
      {
        title: "Web Development Training Certificate",
        issuer: "AMDOX Technologies",
        url: "https://drive.google.com/file/d/1OIX0PUugUEKZKH85lv6sSk6xUeRpOTgk/view?usp=sharing",
      },
      {
        title: "Web Development Internship Certificate",
        issuer: "AMDOX Technologies",
        url: "https://drive.google.com/file/d/1HecLWhDXp0jmEBhIwPSoQtFUP6Q-5h5k/view?usp=sharing",
      },
    ],
  },

  /* ===================================================================
     ===== WRITING  (optional blog/notes teasers) — safe to delete ====
     ===================================================================
     These cards link to existing articles. The upstream template guide explains
     how to load real posts from a blog or notes app later. */
  writing: {
    intro: "Writing",
    items: [],
  },

  /* ===================================================================
     ===== TESTIMONIALS / REFERENCES  — safe to delete ================
     =================================================================== */
  testimonials: {
    intro: "References",
    items: [],
  },

  /* ===================================================================
     ===== CONTACT ====================================================
     =================================================================== */
  contact: {
    intro: "Say hello",
    heading: "Let's connect",                       // 👉 EDIT
    text: "I’m interested in entry-level software development roles and projects in full-stack development or applied AI. You can reach me by email or LinkedIn.",
    email: "yaswanthkongara09@gmail.com",
    emailButtonLabel: "Send me an email",

    // OPTIONAL contact form (an add-on). It is OFF by default because it
    // needs a free third-party service to receive messages.
    // To turn it on:
    //   1. Make a free form at https://formspree.io  (or use Netlify Forms)
    //   2. They give you an address like  https://formspree.io/f/abcwxyz
    //   3. Paste it into formAction below and set form: true
    // See the README "Turn on the contact form" recipe for details.
    form: false,                                    // 👉 EDIT — true to show the form
    formAction: "https://formspree.io/f/your-id",   // 👉 EDIT — your Formspree (or other) endpoint
  },

  /* ===================================================================
     ===== FOOTER =====================================================
     =================================================================== */
  footer: {
    tagline: "Thanks for stopping by.",     // 👉 EDIT
    // A small link in the footer — e.g. a friendly nudge to your GitHub
    // repo so visitors can see the code or give it a ⭐. Set url to "" to hide.
    repo: {
      label: "View the code on GitHub",     // 👉 EDIT
      url: "",  // Add your site repository URL to show this link.
    },
    showCredit: true,   // the small "Built with the Starter portfolio template" line — set false to remove
  },

  /* ===================================================================
     ===== SOCIAL LINKS  (used in the hero, contact, and footer) ======
     ===================================================================
     Add, remove, or reorder. Set a url to "" to hide that icon.
     Available icon names:
       github · linkedin · x (twitter) · instagram · dribbble · mastodon
       bluesky · youtube · codepen · globe (website) · mail (email)
     For "mail", write the address with mailto:  — see below. */
  social: [
    { icon: "github", label: "GitHub", url: "https://github.com/Yaswanthkongara" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/kongara-yaswanth" },
    { icon: "mail", label: "Email", url: "mailto:yaswanthkongara09@gmail.com" },
  ],

};

/* Make the config available to the page. (Leave this line alone.) */
export default SITE;
