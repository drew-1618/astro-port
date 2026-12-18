/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO DATA — the single source of truth for every piece of content.
 *
 *  Add a project / role / photo / skill by appending an object to the relevant
 *  array below. The starfield, navigation, cards and modals are all generated
 *  from these arrays; no component code needs to change.
 *
 *  Fields set to null (unknown gear, dates, links) are simply not shown.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { dms, hms } from './skyCatalog';

export const profile = {
  name: 'Andrew Garrett Johnson',
  initials: 'AGJ',
  callsign: 'OBS-AGJ',
  title: 'New-Grad Software Engineer · B.S. CS, Tennessee Tech',
  location: 'Knoxville, TN',
  // Observatory "site" shown in the HUD. City level only, Knoxville TN.
  site: { name: 'Knoxville, TN', lat: 35.96, lon: -83.92 },
  email: 'andrewjohnson11235@gmail.com',
  /*
   * Contact form delivery (GitHub Pages has no server, so a form-to-email
   * service relays messages to `email`). The Web3Forms access key comes from
   * the VITE_WEB3FORMS_KEY environment variable: a repository secret in CI, or
   * .env.local on your machine. Without it the form opens the visitor's mail
   * app instead. The key still ends up in the public bundle, as any
   * browser-side form key does; it can only send mail to the owner.
   */
  contact: { provider: 'web3forms', key: import.meta.env.VITE_WEB3FORMS_KEY || '' },
  links: {
    github: 'https://github.com/drew-1618',
    linkedin: 'https://www.linkedin.com/in/andrew-garrett-j',
  },
  // Lives in /public. This copy has no phone number; keep it that way.
  resume: `${import.meta.env.BASE_URL}Andrew_Johnson_Resume.pdf`,
  summary:
    'B.S. in Computer Science from Tennessee Tech (December 2026, minor in Mathematics), looking for new-grad software engineering roles. I was Scrum Master and a lead contributor on a five-person senior design team, completed two co-op rotations at Adtran, and now evaluate AI-generated code as a freelancer. I like work where software meets systems: web platforms, networks, CI pipelines, and the occasional night under a dark sky.',
};

/*
 * Sectors map 1:1 to content arrays via `key`, and each lives in a real
 * constellation (see skyCatalog.js). The five are neighbours in the winter
 * sky, clustered around Orion. Every item in a sector is drawn as a real star
 * of that constellation: set `star` on the item to pick which one, or leave
 * it out to take the next brightest unused star. Items with `coords` (e.g.
 * astrophotos) are placed at those exact RA/Dec coordinates instead.
 * `modalKind` decides whether clicking a star opens the ObservationModal
 * (project | role | photo) or scrolls the sector panel to that entry (null).
 */
export const sectors = [
  {
    id: 'alpha',
    short: 'Projects', // mobile tab-bar label
    key: 'projects',
    name: 'Sector Alpha',
    subtitle: 'The Stellar Nursery',
    description: 'Software projects: web platforms, infrastructure and AI tooling.',
    constellation: 'Orion',
    modalKind: 'project',
    icon: 'Sparkles',
  },
  {
    id: 'beta',
    short: 'Experience', // mobile tab-bar label
    key: 'experience',
    name: 'Sector Beta',
    subtitle: 'Orbital Logs',
    description: 'Professional experience: freelance, co-ops and tutoring.',
    constellation: 'Taurus',
    modalKind: 'role',
    icon: 'Orbit',
  },
  {
    id: 'gamma',
    short: 'Skills', // mobile tab-bar label
    key: 'skills',
    name: 'Sector Gamma',
    subtitle: 'Deep-Sky Sensor Array',
    description: 'Languages, tooling, systems & instrumentation.',
    constellation: 'Gemini',
    modalKind: null,
    icon: 'Radar',
  },
  {
    id: 'delta',
    short: 'Astro', // mobile tab-bar label
    key: 'astrophotos',
    name: 'Sector Delta',
    subtitle: 'Observational Logbook',
    description: 'Astrophotography & visual imaging.',
    constellation: 'Auriga',
    modalKind: 'photo',
    icon: 'Aperture',
  },
  {
    id: 'epsilon',
    short: 'Education', // mobile tab-bar label
    key: 'education',
    name: 'Sector Epsilon',
    subtitle: 'Origins & Ground Station',
    description: 'Education, academics & comms.',
    constellation: 'Canis Major',
    modalKind: null,
    icon: 'RadioTower',
    // Extra stars that aren't backed by a content array entry.
    extraStars: [{ id: 'comms', title: 'Transmission Terminal', star: 'Sirius' }],
  },
];

/*
 * Order matters: the featured projects are the ones on the resume and show
 * first; the rest are listed under "More projects". `note` is an optional
 * plain-text line shown with the project (private repo, how it was built…).
 * Keep the wording in step with the resume and claim nothing beyond it.
 */
export const projects = [
  {
    id: 'bridging-hope',
    star: 'Betelgeuse',
    targetId: 'AGJ-0001',
    title: 'Bridging Hope',
    context: 'Senior Design · Scrum Master & Lead Contributor',
    classification: ['Full-Stack', 'Multi-Tenant', 'Team of Five'],
    timeline: { start: 'Spring 2026', end: 'Fall 2026' },
    summary:
      'A multi-tenant platform for food pantries and pop-up clinics, built by a five-person senior design team.',
    description:
      'Bridging Hope is a web platform that food pantries and pop-up clinics share, with each organization kept separate from the others. I was Scrum Master and a lead contributor on the five-person senior design team that built it with React, Node.js/Express and MariaDB.',
    architecture: [
      'Built the clinic events module, with volunteer sign-up and withdrawal.',
      'Built responsive UI from shared components.',
      'Audited and fixed organization-isolation and authentication flaws.',
      'Built the CI pipeline with Playwright, route and integration tests.',
      'Rehearsed and ran the production migration and deploy.',
    ],
    metrics: [
      { label: 'Role', value: 'Scrum Master' },
      { label: 'Team', value: '5 people' },
      { label: 'Tenancy', value: 'Multi-tenant' },
      { label: 'Testing', value: 'Playwright + CI' },
    ],
    stack: ['React', 'Node.js', 'Express', 'MariaDB', 'Playwright', 'CI'],
    repo: null,
    demo: null,
    note: 'Private repository. Details on request.',
    featured: true,
  },
  {
    id: 'home-server',
    star: 'Rigel',
    targetId: 'AGJ-0002',
    title: 'Self-Hosted Home Server',
    context: 'Personal Project',
    classification: ['Linux', 'Self-Hosting', 'Networking'],
    timeline: { start: 'Fall 2026', end: null },
    summary:
      'A T2 MacBook Pro converted into a headless Ubuntu LTS server running Dockerized services, reachable only over a private network.',
    description:
      'I converted a T2 MacBook Pro into a headless Ubuntu LTS server, working around the limits of the T2 hardware. It runs Pi-hole DNS, Uptime Kuma monitoring and a live Glances/Homepage dashboard in Docker, and it hosts an AI-assisted system-design tutor. Nothing on it is exposed to the public internet.',
    architecture: [
      'Pi-hole DNS, Uptime Kuma and a live Glances/Homepage dashboard, all in Docker.',
      'Tailscale, key-only SSH and ufw give three devices remote access with no public exposure.',
      'ntfy phone alerts for outages and overheating.',
      'Weekly backups, synced daily to a second machine.',
      'System-design tutor on the Gemini API that generates lessons incrementally from the System Design Primer, with login protection, rate limiting and automated backups.',
    ],
    metrics: [
      { label: 'OS', value: 'Ubuntu LTS' },
      { label: 'Remote Access', value: '3 devices' },
      { label: 'Public Exposure', value: 'None' },
      { label: 'Backups', value: 'Weekly + daily sync' },
    ],
    stack: ['Ubuntu', 'Docker', 'Tailscale', 'Pi-hole', 'Uptime Kuma', 'ufw', 'ntfy', 'Gemini API'],
    repo: null,
    demo: null,
    note: 'Private system, so there is no repository or demo link. Details on request.',
    featured: true,
  },
  {
    id: 'qsg-synthesizer',
    star: 'Bellatrix',
    targetId: 'AGJ-0003',
    title: 'QSG Synthesizer',
    context: 'Personal Project',
    classification: ['AI Tooling', 'API', 'Telecom'],
    timeline: { start: 'Fall 2026', end: null },
    summary:
      'A FastAPI service that compares telecom quick-start guides and datasheets and produces a usability battlecard.',
    description:
      'QSG Synthesizer reads telecom quick-start guides and datasheets and turns them into a side-by-side usability battlecard. It uses Anthropic or Gemini models when an API key is set, and a deterministic parser when one is not, so it works either way.',
    architecture: [
      'Installation Friction Index that scores how hard each guide is to follow.',
      'Normalized spec comparison across products.',
      'Markdown and PDF export of the finished battlecard.',
      'Eval harness that checks output against hand-written readings, with tests in CI.',
      'Dockerized releases, currently v0.3.0.',
    ],
    metrics: [
      { label: 'Version', value: 'v0.3.0' },
      { label: 'Models', value: 'Anthropic or Gemini' },
      { label: 'No API Key', value: 'Deterministic parser' },
      { label: 'Export', value: 'Markdown + PDF' },
    ],
    stack: ['Python', 'FastAPI', 'Docker', 'CI', 'Anthropic API', 'Gemini API'],
    repo: 'https://github.com/drew-1618/qsg-synthesizer',
    demo: null,
    note: 'Built with the help of AI coding assistants.',
    featured: true,
  },
  {
    id: 'gocandidit',
    star: 'Saiph',
    targetId: 'AGJ-0004',
    title: 'GoCandidIt',
    context: 'Personal Project',
    classification: ['Full-Stack', 'Desktop', 'AI Integration'],
    timeline: { start: 'Summer 2026', end: null },
    summary:
      'A multi-platform resume builder with an Electron desktop client and a dynamic web frontend.',
    description:
      'GoCandidIt is a resume builder with an Electron desktop client and a dynamic web frontend. The backend is Node.js, Express and SQLite, containerized with Docker, and it calls AI APIs to generate tailored resume content.',
    architecture: [
      'Electron desktop client and dynamic web frontend.',
      'Node.js, Express and SQLite backend, containerized with Docker.',
      'AI APIs integrated through RESTful endpoints to automate tailored content generation.',
      'Local authentication to manage state and resume version history.',
    ],
    metrics: [
      { label: 'Clients', value: 'Desktop + Web' },
      { label: 'Database', value: 'SQLite' },
      { label: 'Container', value: 'Docker' },
      { label: 'History', value: 'Versioned' },
    ],
    stack: ['Electron', 'Node.js', 'Express', 'SQLite', 'Docker', 'AI APIs'],
    repo: 'https://github.com/drew-1618/gocandidit',
    demo: null,
    featured: true,
  },
  {
    id: 'netops-mcp',
    star: 'Alnilam',
    targetId: 'AGJ-0005',
    title: 'NetOps MCP Server',
    context: 'Personal Project',
    classification: ['AI Tooling', 'Networking', 'Diagnostics'],
    timeline: { start: 'September 2026', end: null },
    summary:
      'A Model Context Protocol server that gives LLM clients like Claude Desktop structured, bottom-up network diagnostics across OSI layers 1–3.',
    description:
      'NetOps MCP lets an AI assistant troubleshoot a network the way an engineer would: from the physical link up, instead of jumping to conclusions. It exposes active probes (ping, gateway and Wi-Fi telemetry, DNS resolution) as MCP tools, serves standards-based triage runbooks as MCP resources, and provides a triage prompt that walks the model through a disciplined layer-by-layer sequence. Running inside WSL2, it reaches across the Hyper-V boundary into Windows host binaries (netsh.exe, route.exe) to read physical Wi-Fi signal, link rate and default-gateway state that Linux tools can\'t see.',
    architecture: [
      'Full MCP primitive coverage: tools (run_ping, get_gateway_telemetry, get_wifi_telemetry, resolve_dns, lookup_remediation, create_incident_ticket, query_incident_history), runbook resources and a triage_network prompt.',
      'WSL2 host-boundary traversal into Windows netsh.exe / route.exe for physical-layer telemetry.',
      'Defensive input validation against command chaining and option injection, with hard timeouts on every subprocess call.',
      'SQLite persistence for triage incidents that degrades gracefully on I/O failure.',
    ],
    metrics: [
      { label: 'OSI Layers', value: 'L1–L3' },
      { label: 'MCP Tools', value: '7' },
      { label: 'Primitives', value: 'Tools · Resources · Prompts' },
      { label: 'Client', value: 'Claude Desktop' },
    ],
    stack: ['Python', 'MCP', 'Pydantic', 'dnspython', 'SQLite', 'WSL2', 'uv'],
    repo: 'https://github.com/drew-1618/netops-mcp',
    demo: null,
    featured: false,
  },
  {
    id: 'range-sentinel',
    star: 'Alnitak',
    targetId: 'AGJ-0006',
    title: 'Range Sentinel',
    context: 'Collaborative Project',
    classification: ['IoT', 'Embedded', 'Long-Range Radio'],
    timeline: { start: 'Spring 2026', end: 'Spring 2026' },
    summary:
      'A long-range, internet-free IoT network of ESP32 + LoRa nodes that monitors cattle gates and property perimeters.',
    description:
      'Range Sentinel watches rural property where there is no Wi-Fi or cellular coverage. ESP32 microcontrollers paired with LoRa radios report gate and perimeter state over long-range links back to a base node. The base ESP32 serves its own web dashboard (HTML, Bootstrap, CSS, JavaScript) straight out of LittleFS flash, so anyone nearby gets real-time status from a phone with no internet connection.',
    architecture: [
      'ESP32 sensor nodes transmitting gate / perimeter state over LoRa radio.',
      'Fully offline topology — no internet or cellular dependency.',
      'Dashboard (HTML, Bootstrap, CSS, JS) stored in LittleFS and served by the ESP32 itself.',
      'Real-time feedback pushed to the local dashboard as node events arrive.',
    ],
    metrics: [
      { label: 'Link', value: 'LoRa' },
      { label: 'Internet', value: 'Not required' },
      { label: 'MCU', value: 'ESP32' },
      { label: 'Storage', value: 'LittleFS' },
    ],
    stack: ['ESP32', 'LoRa', 'LittleFS', 'HTML', 'Bootstrap', 'JavaScript'],
    repo: 'https://github.com/RangeSentinel/RangeSentinel_Firmware',
    demo: null,
    featured: false,
  },
  {
    id: 'kmeans-palette',
    star: 'Mintaka',
    targetId: 'AGJ-0007',
    title: 'K-Means Color Palette Generator',
    context: 'Personal Project',
    classification: ['Machine Learning', 'Computer Vision', 'Unsupervised'],
    timeline: { start: 'November 2025', end: 'November 2025' },
    summary:
      'Unsupervised ML tool that extracts dominant color schemes from images by clustering pixels in perceptual L*a*b* space.',
    description:
      'The tool converts an image into the L*a*b* color space, where Euclidean distance roughly matches how people perceive color difference, and then clusters its pixels with scikit-learn K-Means to pull out the dominant palette. It picks the number of clusters itself: the Elbow Method scores a range of k values and a Knee Locator finds the inflection point, so k never has to be tuned by hand.',
    architecture: [
      'Pixel data converted to L*a*b* for perceptually accurate distance.',
      'scikit-learn K-Means clustering to isolate dominant colors.',
      'Elbow Method + Knee Locator to programmatically select optimal k.',
      'Automated hyperparameter tuning — no manual cluster count required.',
    ],
    metrics: [
      { label: 'Color Space', value: 'L*a*b*' },
      { label: 'Model', value: 'K-Means' },
      { label: 'k Selection', value: 'Elbow + Knee' },
      { label: 'Tuning', value: 'Automated' },
    ],
    stack: ['Python', 'scikit-learn', 'Kneed'],
    repo: 'https://github.com/drew-1618/K-Means_image_palette_extractor',
    demo: null,
    featured: false,
  },
  {
    id: 'net-degradation-sim',
    star: 'Hatysa',
    targetId: 'AGJ-0008',
    title: 'Network Degradation Simulator',
    context: 'Adtran Hackathon Project',
    classification: ['Networking', 'Simulation', 'Visualization'],
    timeline: { start: 'November 2025', end: 'November 2025' },
    summary:
      'Real-time visualizer showing how latency, packet loss and jitter change user experience across LAN, Wi-Fi, LTE and satellite links.',
    description:
      'Built at an Adtran hackathon, the simulator shows what bad network conditions feel like to a user. A custom degradation engine runs traffic through an asynchronous queue that adds latency, packet loss and jitter, using profiles modelled on LAN, Wi-Fi, 4G LTE and satellite links. A Pygame front end renders the effect in real time, so the trade-offs are easy to see when evaluating UX under tight network budgets.',
    architecture: [
      'Asynchronous queue-based degradation engine injecting latency, loss and jitter.',
      'Connection profiles modelling LAN, Wi-Fi, 4G LTE and Satellite links.',
      'Real-time Pygame visualizer rendering the user-facing impact.',
    ],
    metrics: [
      { label: 'Link Profiles', value: '4' },
      { label: 'Impairments', value: 'Latency · Loss · Jitter' },
      { label: 'Engine', value: 'Async queue' },
      { label: 'Event', value: 'Hackathon' },
    ],
    stack: ['Python', 'Pygame', 'asyncio'],
    repo: 'https://github.com/drew-1618/network-degredation-simulator',
    demo: null,
    featured: false,
  },
  {
    id: 'weather-app',
    star: 'Meissa',
    targetId: 'AGJ-0009',
    title: 'Cookeville Weather App',
    context: 'Personal Project',
    classification: ['Web App', 'PWA', 'Live Data'],
    timeline: { start: 'March 2026', end: 'March 2026' },
    summary:
      'An installable web app with live current conditions, a 24-hour hourly forecast and a 7-day outlook for Cookeville, TN.',
    description:
      'A dependency-free weather app in vanilla HTML and JavaScript, powered by the Open-Meteo forecast API. It shows current conditions (temperature, feels-like, humidity, wind, precipitation), a rolling 24-hour forecast that starts at the current hour, and a daily outlook with highs and lows, sunrise and sunset, daylight and sunshine duration, and wind gusts. Weather codes map to day and night icons, a "last updated" readout tracks data freshness, and a web app manifest lets it be installed to a phone\'s home screen.',
    architecture: [
      'Single fetch to the Open-Meteo API returning current, hourly and daily data in imperial units.',
      'Hourly view aligned to the current hour; daily view mapped to weekday names.',
      'Weather-code → icon and description mapping with separate day / night variants.',
      'Web app manifest for standalone, home-screen install.',
    ],
    metrics: [
      { label: 'Data', value: 'Open-Meteo API' },
      { label: 'Forecast', value: '24h + 7-day' },
      { label: 'Frameworks', value: 'None' },
      { label: 'Install', value: 'PWA manifest' },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Open-Meteo API'],
    repo: 'https://github.com/drew-1618/weather-app',
    demo: 'https://drew-1618.github.io/weather-app/',
    featured: false,
  },
  {
    id: 'star-data-viz',
    star: 'Tabit',
    targetId: 'AGJ-0010',
    title: 'Star Data Visualization',
    context: 'Guided Project · freeCodeCamp',
    classification: ['Data Analysis', 'Astronomy', 'Visualization'],
    timeline: { start: 'December 2024', end: 'December 2024' },
    summary:
      'Exploratory analysis of a tabular star catalog, from cleaning the data to plotting a Hertzsprung–Russell diagram.',
    description:
      'A Jupyter notebook that cleans a dataset of star properties and turns it into visual insight with pandas, NumPy, Matplotlib and Seaborn. The headline plot is a Hertzsprung–Russell diagram showing how stars separate into the main sequence, giants and white dwarfs by temperature and luminosity, supported by distribution plots, counts by star color and type, box plots and a full pair plot. Built by following a freeCodeCamp tutorial.',
    architecture: [
      'Data cleaning into a reusable cleaned_star_data.csv.',
      'Hertzsprung–Russell diagram of temperature vs. luminosity by star type.',
      'Distribution subplots, count bar plots, box plots and a Seaborn pair plot.',
    ],
    metrics: [
      { label: 'Plots', value: '6' },
      { label: 'Headline', value: 'H–R Diagram' },
      { label: 'Format', value: 'Jupyter' },
    ],
    stack: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    repo: 'https://github.com/drew-1618/Star_data_visualization',
    demo: null,
    featured: false,
  },
];

/* Keep Adtran entries general: no customers, part names or internal findings. */
export const experience = [
  {
    id: 'dataannotation',
    star: 'Alcyone',
    missionId: 'MSN-2026-C',
    org: 'DataAnnotation',
    role: 'AI Code Evaluator (Freelance)',
    location: 'Remote',
    start: 'August 2026',
    end: 'Present',
    summary: 'Testing and evaluating code written by frontier AI models.',
    impact: [
      'Write coding prompts that test edge cases and instruction-following in Python and JavaScript.',
      'Evaluate frontier-model code for correctness and efficiency, documenting bugs with clear rationales.',
    ],
    tools: ['Python', 'JavaScript', 'Code Review'],
  },
  {
    id: 'adtran-solutions',
    star: 'Aldebaran',
    missionId: 'MSN-2026-B',
    org: 'Adtran Inc.',
    role: 'Technical Sales & Solutions Engineering Co-Op',
    location: 'Huntsville, AL',
    start: 'May 2026',
    end: 'August 2026',
    summary: 'Lab engineering: deploying device-management platforms and staging Linux test environments.',
    impact: [
      'Deployed the Oktopus device-management platform on Ubuntu, using Eclipse Mosquitto as the MQTT broker.',
      'Staged lab environments on Rocky Linux servers with KVM virtualization.',
      'Configured network switches and traffic policies for lab testing.',
    ],
    tools: ['Oktopus', 'MQTT', 'Eclipse Mosquitto', 'Ubuntu', 'Rocky Linux', 'KVM'],
  },
  {
    id: 'adtran-swdev',
    star: 'Elnath',
    missionId: 'MSN-2025-A',
    org: 'Adtran Inc.',
    role: 'Software Development Co-Op',
    location: 'Huntsville, AL',
    start: 'August 2025',
    end: 'December 2025',
    summary: 'Test automation and CI/CD for quality-of-service (QoS) features on networking equipment.',
    impact: [
      'Developed automated test scenarios in Python and Behave to validate QoS functionality.',
      'Implemented a dynamic tagging system that lets developers run only the tests for a specific feature.',
      'Upgraded Jenkins pipelines and Bash scripts to support automated firmware version detection and backward compatibility.',
    ],
    tools: ['Python', 'Behave', 'Jenkins', 'Groovy', 'Bash', 'QoS'],
  },
  {
    id: 'pstcc-tutor',
    star: 'Ain',
    missionId: 'MSN-2025-T',
    org: 'Pellissippi State Community College',
    role: 'Academic Tutor',
    location: 'Knoxville, TN',
    start: 'January 2025',
    end: 'May 2025',
    summary: 'Tutoring in C++, data structures, algorithms and calculus.',
    impact: [
      'Guided students in C++, data structures, algorithms and calculus, adapting teaching methods to each student.',
      'Conducted live virtual code reviews to find common sticking points and strengthen students’ debugging.',
    ],
    tools: ['C++', 'Data Structures', 'Algorithms', 'Calculus'],
  },
];

/* Only skills that a listed project, role or the resume supports. */
export const skills = [
  {
    id: 'languages',
    star: 'Pollux',
    group: 'Languages',
    band: 'B',
    items: [
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'HTML/CSS' },
      { name: 'SQL', note: 'MariaDB · MySQL · SQLite' },
      { name: 'C++' },
      { name: 'Bash' },
      { name: 'R' },
      { name: 'Groovy' },
    ],
  },
  {
    id: 'frameworks',
    star: 'Castor',
    group: 'Frameworks',
    band: 'V',
    items: [
      { name: 'React' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'FastAPI' },
      { name: 'Electron' },
      { name: 'Bootstrap' },
      { name: 'Behave', note: 'BDD testing' },
    ],
  },
  {
    id: 'tools',
    star: 'Alhena',
    group: 'Tools',
    band: 'R',
    items: [
      { name: 'Claude Code' },
      { name: 'Gemini CLI' },
      { name: 'Git' },
      { name: 'GitHub Actions' },
      { name: 'Docker' },
      { name: 'Linux', note: 'Ubuntu · Rocky' },
      { name: 'Playwright' },
      { name: 'Jenkins' },
      { name: 'Tailscale' },
    ],
  },
  {
    id: 'systems',
    star: 'Mebsuta',
    group: 'Also Used in Projects',
    band: 'I',
    items: [
      { name: 'ESP32' },
      { name: 'LoRa' },
      { name: 'MQTT', note: 'Eclipse Mosquitto' },
      { name: 'KVM' },
      { name: 'Model Context Protocol' },
      { name: 'scikit-learn' },
      { name: 'Jupyter' },
    ],
  },
  {
    id: 'optics',
    star: 'Wasat',
    group: 'Optical/Astrophotography Gear',
    band: 'Hα',
    items: [
      { name: 'Celestron NexStar 130 SLT', note: '130mm Newtonian · GoTo mount' },
      { name: 'Nikon D3200', note: 'DSLR' },
      { name: '2× Barlow lens' },
      { name: '8mm eyepiece', note: 'eyepiece projection' },
      { name: '200mm telephoto' },
      { name: 'Snapseed', note: 'processing' },
      { name: 'Eclipse & lunar imaging' },
      { name: 'Planetary imaging' },
      { name: 'Deep-sky imaging' },
    ],
  },
];

/*
 * Astrophotography captures. `image` / `thumb` are paths under /public
 * (the deploy base path is added automatically). `placeholder` is only used
 * when `image` is null.
 *
 * Where a capture's star goes in the sky:
 *   coords: { ra, dec, constellation } → the target's real J2000 position
 *                          (constellation is the one it actually lies in).
 *   solarSystem: true    → Sun, Moon, planets and comets move, so they're
 *                          spaced along the ecliptic near Auriga/Taurus/Gemini.
 *
 * Gear / integration fields are only filled in where they're known (from the
 * photo's EXIF data); null fields are simply not shown.
 */
const D3200_ECLIPSE = { telescope: '200mm telephoto lens', focalLength: '200mm', mount: null, camera: 'Nikon D3200' };
const D3200 = { telescope: null, focalLength: null, mount: null, camera: 'Nikon D3200' };
// Celestron NexStar 130 SLT: 130mm f/5 Newtonian reflector on a computerized GoTo alt-az mount.
const NEXSTAR_BARLOW = {
  telescope: 'Celestron NexStar 130 SLT (130mm Newtonian)',
  focalLength: '650mm · 1300mm with 2× Barlow',
  mount: 'NexStar SLT GoTo alt-az',
  camera: 'Nikon D3200',
};
const NEXSTAR_PROJECTION = {
  telescope: 'Celestron NexStar 130 SLT (130mm Newtonian)',
  focalLength: '650mm (eyepiece projection)',
  eyepiece: '8mm',
  mount: 'NexStar SLT GoTo alt-az',
  camera: 'Nikon D3200',
};
const NO_INTEGRATION = { subs: null, subExposure: null, isoGain: null, totalTime: null, filters: null, barlow: null };

export const astrophotos = [
  {
    id: 'eclipse-2024-sequence',
    target: 'Total Solar Eclipse Sequence',
    catalogId: 'TSE 2024-04-08',
    type: 'Solar Eclipse · Composite',
    solarSystem: true,
    image: '/astro/eclipse-2024-sequence.jpg',
    thumb: '/astro/thumbs/eclipse-2024-sequence.jpg',
    optics: D3200_ECLIPSE,
    integration: { ...NO_INTEGRATION, subExposure: '1/250s (totality frame)' },
    processing: ['Snapseed'],
    date: '2024-04-08',
    location: null,
    notes: 'The Great North American Eclipse, from first partial phases through the diamond ring and totality, back out to partial phases, composited into one frame.',
  },
  {
    id: 'm42-orion-nebula',
    target: 'Orion Nebula',
    catalogId: 'M42 / M43',
    type: 'Emission Nebula',
    coords: { ra: hms(5, 35, 17), dec: dms(-5, 23, 28), constellation: 'Orion' },
    image: '/astro/m42-orion-nebula.jpg',
    thumb: '/astro/thumbs/m42-orion-nebula.jpg',
    optics: NEXSTAR_BARLOW,
    integration: { ...NO_INTEGRATION, barlow: '2×' },
    processing: [],
    date: null,
    location: null,
    notes: 'The nearest large star-forming region to Earth, about 1,350 light years away, with its smaller companion M43 (De Mairan\'s Nebula) just above.',
  },
  {
    id: 'orion-belt-sword',
    target: 'Orion\'s Belt & Sword',
    catalogId: 'Alnitak · NGC 2024 · M42',
    type: 'Wide Field · Nebulae',
    coords: { ra: hms(5, 38), dec: dms(-3, 30), constellation: 'Orion' },
    image: '/astro/orion-belt-sword.jpg',
    thumb: '/astro/thumbs/orion-belt-sword.jpg',
    optics: D3200,
    integration: NO_INTEGRATION,
    processing: ['Snapseed'],
    date: null,
    location: null,
    notes: 'Wide field from the belt star Alnitak with the Flame Nebula beside it, down to the Orion Nebula and the Running Man in the sword.',
  },
  {
    id: 'm45-pleiades',
    target: 'Pleiades',
    catalogId: 'M45',
    type: 'Open Cluster · Reflection Nebula',
    coords: { ra: hms(3, 47, 24), dec: dms(24, 7), constellation: 'Taurus' },
    image: '/astro/m45-pleiades.jpg',
    thumb: '/astro/thumbs/m45-pleiades.jpg',
    optics: D3200,
    integration: NO_INTEGRATION,
    processing: ['Snapseed'],
    date: null,
    location: null,
    notes: 'The Seven Sisters, a young open cluster about 444 light years away, wrapped in the blue reflection nebulosity it\'s currently drifting through.',
  },
  {
    id: 'comet-c2022-e3-ztf',
    target: 'Comet ZTF',
    catalogId: 'C/2022 E3 (ZTF)',
    type: 'Comet',
    solarSystem: true,
    image: '/astro/comet-c2022-e3-ztf.jpg',
    thumb: '/astro/thumbs/comet-c2022-e3-ztf.jpg',
    optics: D3200,
    integration: NO_INTEGRATION,
    processing: [],
    date: '2023-01-28',
    location: null,
    notes: 'The "green comet", caught a few days before its closest approach to Earth on February 1, 2023. Its coma glows green from diatomic carbon fluorescing in sunlight.',
  },
  {
    id: 'globular-cluster',
    target: 'Hercules Globular Cluster',
    catalogId: 'M13',
    type: 'Globular Cluster',
    coords: { ra: hms(16, 41, 41), dec: dms(36, 27, 35), constellation: 'Hercules' },
    image: '/astro/globular-cluster.jpg',
    thumb: '/astro/thumbs/globular-cluster.jpg',
    optics: NEXSTAR_BARLOW,
    integration: { ...NO_INTEGRATION, barlow: '2×' },
    processing: ['Snapseed'],
    date: null,
    location: null,
    notes: 'A dense ball of a few hundred thousand old stars about 22,000 light years away, on the western edge of the Keystone in Hercules. It sits in the summer sky, far from the winter constellations: drag around to find it.',
  },
  {
    id: 'eclipse-2024-totality',
    target: 'Totality',
    catalogId: 'TSE 2024-04-08',
    type: 'Solar Eclipse · Corona',
    solarSystem: true,
    image: '/astro/eclipse-2024-totality.jpg',
    thumb: '/astro/thumbs/eclipse-2024-totality.jpg',
    optics: D3200_ECLIPSE,
    integration: { ...NO_INTEGRATION, subExposure: '1/100s', isoGain: null, totalTime: 'Single frame', filters: 'None (totality only)' },
    processing: ['Snapseed'],
    date: '2024-04-08',
    location: null,
    notes: 'The solar corona during totality, with small red prominences visible along the Moon\'s limb. f/7.1 at 200mm.',
  },
  {
    id: 'eclipse-2024-diamond-ring',
    target: 'Diamond Ring',
    catalogId: 'TSE 2024-04-08',
    type: 'Solar Eclipse',
    solarSystem: true,
    image: '/astro/eclipse-2024-diamond-ring.jpg',
    thumb: '/astro/thumbs/eclipse-2024-diamond-ring.jpg',
    optics: D3200_ECLIPSE,
    integration: { ...NO_INTEGRATION, subExposure: '1/250s', totalTime: 'Single frame' },
    processing: ['Snapseed'],
    date: '2024-04-08',
    location: null,
    notes: 'The last bead of sunlight breaking through a lunar valley as totality ends. f/7.1 at 200mm.',
  },
  {
    id: 'lunar-eclipse',
    target: 'Total Lunar Eclipse',
    catalogId: 'TLE 2025-03-14',
    type: 'Lunar Eclipse',
    solarSystem: true,
    image: '/astro/lunar-eclipse.jpg',
    thumb: '/astro/thumbs/lunar-eclipse.jpg',
    optics: D3200,
    integration: NO_INTEGRATION,
    processing: [],
    date: '2025-03-14',
    location: null,
    notes: 'The March 14, 2025 "Blood Worm Moon": the Moon inside Earth\'s umbra, lit only by sunlight filtered red through Earth\'s atmosphere.',
  },
  {
    id: 'jupiter',
    target: 'Jupiter',
    catalogId: 'Sol V',
    type: 'Planet',
    solarSystem: true,
    image: '/astro/jupiter.jpg',
    thumb: '/astro/thumbs/jupiter.jpg',
    optics: NEXSTAR_PROJECTION,
    integration: NO_INTEGRATION,
    processing: [],
    date: null,
    location: null,
    notes: 'Cloud belts and the Great Red Spot, shot by projecting the image through an 8mm eyepiece straight onto the camera sensor.',
  },
  {
    id: 'saturn',
    target: 'Saturn',
    catalogId: 'Sol VI',
    type: 'Planet',
    solarSystem: true,
    image: '/astro/saturn.jpg',
    thumb: '/astro/thumbs/saturn.jpg',
    optics: NEXSTAR_PROJECTION,
    integration: NO_INTEGRATION,
    processing: ['Snapseed'],
    date: null,
    location: null,
    notes: 'The ring system, with the planet\'s shadow falling across the rings behind the globe.',
  },
  {
    id: 'moon-first-quarter',
    target: 'First Quarter Moon',
    catalogId: 'Luna',
    type: 'Lunar',
    solarSystem: true,
    image: '/astro/moon-first-quarter.jpg',
    thumb: '/astro/thumbs/moon-first-quarter.jpg',
    optics: D3200,
    integration: NO_INTEGRATION,
    processing: ['Snapseed'],
    date: null,
    location: null,
    notes: 'Half-lit Moon against a starfield. Craters stand out best along the terminator, where shadows are longest.',
  },
];

export const education = [
  {
    id: 'ttu',
    star: 'Adhara',
    school: 'Tennessee Technological University',
    location: 'Cookeville, TN',
    degree: 'Bachelor of Science in Computer Science',
    concentration: 'Minor in Mathematics',
    gpa: '3.84',
    start: null,
    end: 'December 2026',
    honors: ['Magna Cum Laude', 'National Society of Leadership and Success'],
    milestones: [],
  },
  {
    id: 'pstcc',
    star: 'Mirzam',
    school: 'Pellissippi State Community College',
    location: 'Knoxville, TN',
    degree: 'Associate of Science in Computer Science',
    concentration: null,
    gpa: '3.88',
    start: null,
    end: 'May 2024',
    honors: ['Magna Cum Laude', 'Phi Theta Kappa Honor Society'],
    milestones: [
      { label: 'TNCIS Study Abroad — Greece', date: '2023' },
      { label: 'TNCIS Study Abroad — The Alps', date: '2024' },
    ],
  },
];

/* Maps a sector `key` to its content array. */
export const collections = { projects, experience, skills, astrophotos, education };

/* Every item that gets a star in the given sector's cluster. */
export function sectorItems(sector) {
  return [...(collections[sector.key] || []), ...(sector.extraStars || [])];
}

/* Display label for a star belonging to any collection. */
export function itemLabel(item) {
  return item.title || item.role || item.group || item.target || item.school || item.id;
}
