// Everything on the home page that isn't a blog post lives here.
// Anything in [square brackets] is a placeholder to replace.
// For a picture, put the file in public/images/ and set `src: 'images/name.jpg'`.
// While `src` is null, the site shows a grey box with the label.

// `screens` (optional) is a list of extra images that the phone cycles through.
export type Picture = { src: string | null; label: string; alt?: string; screens?: string[] };

export const site = {
  name: 'Venkat',
  title: "Venkat's Notebook",
  description:
    'Venkat builds iOS apps and software that reasons: agents, retrieval and on-device models.',
  accent: '#0F6E6E',
  headshot: { src: 'images/headshot.jpg', label: 'Photo', alt: 'Venkat' } as Picture,
};

export const links = {
  github: 'https://github.com/venkatchm',
  linkedin: 'https://www.linkedin.com/in/venkatchm/' as string | null,
  x: 'https://x.com/venkatchm' as string | null,
  huggingface: 'https://huggingface.co/venkatchm',
  instagram: 'https://www.instagram.com/venkatachalam_p/',
  email: 'venkatchm89@gmail.com' as string | null,
};

export const intro = [
  "I'm a software engineer and technical lead. For 13+ years I've built software that people use every day: on phones, on the web, on the backend, and now with AI.",
  "I started in iOS, and it's still home. I've built and contributed to 25+ <a href=\"#apps\">apps</a> in Swift, Objective-C, UIKit and SwiftUI, for clients around the globe, on teams as small as two developers and as large as twenty. Early on I made a few indie apps of my own. One of them, Funnel, showed up on a slide at WWDC 2018, and I was there in person to see it.",
  'Over time my work spread across the stack: Kotlin Multiplatform, Android and React Native on mobile, React and Next.js on the web, Python and Node.js on the backend, and the cloud underneath it all. Along the way I moved into designing app architectures, improving how teams build, leading teams and mentoring developers.',
  'These days most of my time goes into Generative AI: LLM apps, inference, RAG, <a href="#ai">agents</a>, evals, post-training, reinforcement learning environments, and the cloud infrastructure that runs them. <mark class="hl">I\'m a <strong>Claude Certified Architect – Foundations</strong>, and my focus is building AI-powered software that\'s reliable.</mark>',
  'I enjoy working across the stack, trying new things, and turning hard engineering problems into practical systems that scale. I learn by building, and I write down what I find.',
];

// The short bio, built only from sentences in the long one.
export const introShort = [
  "I'm a software engineer and technical lead. For 13+ years I've built software that people use every day, including 25+ iOS <a href=\"#apps\">apps</a>.",
  "Now I'm gradually moving into <a href=\"#ai\">AI</a>: LLMs, inference, reinforcement learning and AI infrastructure, from post-training small models to building agents.",
];

// Talks Venkat has given. Decks get added as he sends them.
export const talks = {
  heading: 'Talks',
  // One photo of Venkat speaking, shown under the heading (not tied to one talk).
  photo: { src: 'images/talk-1.jpg', label: 'Talk photo', alt: 'Venkat giving a talk to a seated audience' } as Picture,
  items: [
    {
      title: 'Winter is coming. So are the birds.',
      event: 'Internal talk, Grid Dynamics' as string | null,
      date: null as string | null,
      blurb: "How to recognise a bird by its outline, posture and size, and the residents and winter visitors you can find at Chennai's Pallikaranai marsh.",
      photo: null as Picture | null,
      links: [{ text: 'View slides', href: 'https://github.com/venkatchm/talks/blob/main/birds-of-pallikaranai/birds-of-pallikaranai.pdf' }] as { text: string; href: string; internal?: boolean }[],
    },
    {
      title: 'Bayesian Reasoning: How to be less wrong',
      event: 'Internal talk, Grid Dynamics' as string | null,
      date: null as string | null,
      blurb: 'From a plane lost in the Atlantic to spam filters and few-shot prompting: how evidence should update what you believe.',
      photo: { src: 'images/talk-bayes.jpg', label: 'Title slide', alt: 'Title slide: Bayesian Reasoning, How to be less wrong' } as Picture | null,
      links: [{ text: 'View slides', href: 'https://github.com/venkatchm/talks/blob/main/bayesian-reasoning/bayesian-reasoning.pdf' }] as { text: string; href: string; internal?: boolean }[],
    },
    {
      title: 'SwiftUI',
      event: 'Swift India, Hyderabad',
      date: null as string | null,
      photo: null as Picture | null,
      blurb: null as string | null,
      links: [{ text: 'Demo code', href: 'https://github.com/venkatchm/SwiftIndia-SwiftUI-Talk' }],
    },
  ],
};

// Books Venkat has read. Covers from Open Library, saved in the repo.
export const books = {
  heading: "Books I've read",
  items: [
    { title: 'When Breath Becomes Air', author: 'Paul Kalanithi', cover: 'images/books/when-breath-becomes-air.jpg' },
    { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', cover: 'images/books/thinking-fast-and-slow.jpg' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', cover: 'images/books/sapiens.jpg' },
    { title: 'Humankind', author: 'Rutger Bregman', cover: 'images/books/humankind.jpg' },
    { title: "Why Fish Don't Exist", author: 'Lulu Miller', cover: 'images/books/why-fish-dont-exist.jpg' },
    { title: 'The Long Tail', author: 'Chris Anderson', cover: 'images/books/the-long-tail.jpg' },
    { title: 'The Luck Factor', author: 'Richard Wiseman', cover: 'images/books/the-luck-factor.jpg' },
    { title: 'The Art of Statistics', author: 'David Spiegelhalter', cover: 'images/books/the-art-of-statistics.jpg' },
    { title: 'From Volga to Ganga', author: 'Rahul Sankrityayan', cover: 'images/books/from-volga-to-ganga.jpg' },
    { title: 'Hit Refresh', author: 'Satya Nadella', cover: 'images/books/hit-refresh.jpg' },
    { title: 'Gene Machine', author: 'Venki Ramakrishnan', cover: 'images/books/gene-machine.jpg' },
  ] as { title: string; author: string; cover: string | null }[],
};

export const skills = [
  'Swift, SwiftUI, UIKit & Objective-C',
  'Kotlin Multiplatform (KMP), Android & React Native',
  'React, Next.js & TypeScript',
  'Python & Node.js',
  'Combine, Reactive Programming & Structured Concurrency',
  'Software Architecture & Design Patterns',
  'LLMs, RAG, AI Agents & AI Evals',
  'LLM Inference, Post-Training & Reinforcement Learning',
  'AI Infrastructure, Cloud & Kubernetes',
  'CI/CD & Engineering Automation',
  'Technical Leadership, Mentoring & Code Quality',
  'Agile Development, Estimation & Delivery',
];

export const now = {
  month: 'December 2026',
  items: [
    'Building <strong>pi</strong>, a coding agent, and learning how reinforcement learning trains agents like it.',
    'Running small models on-device with MLX and Core ML.',
  ],
};

export const apps = {
  heading: "Apps in people's pockets",
  lede: '25+ iOS apps over 13+ years, for clients around the globe and a few indie apps of my own. Here are four.',
  items: [
    {
      category: 'Finance',
      name: 'Experian',
      body: [
        "Experian's consumer app: free credit reports and FICO Scores, credit monitoring, and card and loan offers matched to your profile.",
        'I built the chatbot feature, EVA, where users can ask questions like "My credit score" or "How to improve my score". I also helped the team migrate from Combine to modern Swift concurrency.',
      ],
      meta: 'EVA chatbot · Combine to Swift concurrency',
      link: 'https://apps.apple.com/us/app/experian-credit-score-more/id1087101090' as string | null,
      screen: { src: 'images/experian.jpg', label: 'Experian screen', alt: 'Chat with EVA, the Experian Virtual Assistant, showing a credit score' } as Picture,
    },
    {
      category: 'Finance · India',
      name: 'Fi Money',
      body: [
        'A digital savings account in an app: track your spending, pay over UPI, invest in mutual funds, and set rules that save for you.',
        'I was one of the core members who built Fi from the ground up. I mainly redesigned the whole home page, built the entire FIT feature and delivered it in under two weeks, and worked on features like mutual fund flows and quick links.',
      ],
      meta: 'Core team · Home page redesign · FIT rules',
      link: null as string | null,
      screen: {
        src: 'images/fi-rules.jpg',
        label: 'Fi Money screen',
        alt: 'Fi Money screens: setting up a rule, a recurring payment, and personalised shortcuts',
        screens: ['images/fi-recurring.jpg', 'images/fi-shortcuts.jpg'],
      } as Picture,
    },
    {
      category: 'Parenting',
      name: 'EveryParent',
      body: ['Age-by-age parenting tips, local resources and family activities for parents in Palm Beach County, Florida.'],
      meta: '',
      link: 'https://apps.apple.com/us/app/everyparent/id1230602242' as string | null,
      screen: { src: null, label: 'EveryParent screen' } as Picture,
    },
    {
      category: 'Indie app',
      name: 'Funnel',
      body: [
        "In my early career, I built a few indie apps. One of them, Funnel, was a spam filter. It's no longer on the App Store, but its icon was featured in a slide at WWDC 2018 to showcase apps using the latest iOS features.",
        'Guess what? I was actually at the WWDC venue, attending the event in person!',
      ],
      meta: 'Spam filter · WWDC 2018',
      link: null as string | null,
      noStore: true,
      screen: { src: null, label: 'Funnel icon' } as Picture,
    },
  ],
};

export const ai = {
  heading: "What I'm building with AI",
  lede: 'Post-training, agents and simulations. Each one started as a question I wanted to answer by building.',
  items: [
    {
      category: 'Post-training',
      name: 'Halo ToolRL',
      body: 'I post-trained Qwen3-4B for tool calling with LoRA SFT, then two rounds of online GRPO. It makes fewer wrong tool calls on the official BFCL benchmark, and the write-up is honest about where it got worse.',
      links: [
        { text: 'Read the case study', href: 'work/halo-toolrl/', internal: true },
        { text: 'Model', href: 'https://huggingface.co/venkatchm/qwen3-4b-toolcall-grpo-v2-ck100' },
      ],
      terminal: [
        'qwen3-4b-toolcall-grpo-v2-ck100',
        '→ LoRA SFT, then two rounds of online GRPO',
        '→ BFCL live AST       76.59 → 77.65',
        '→ held-out exact      69.7% → 75.8%',
        '→ about $36.5 of GPU time, all in',
      ],
    },
    {
      category: 'Agents',
      name: 'CreditAssistant',
      body: "A backend that runs a bounded AgenticRAG flow: tool use, retrieval and retries, a fallback when there isn't enough evidence, and a check that every answer is grounded.",
      links: [{ text: 'See the code', href: 'https://github.com/venkatchm/CreditAssistant' }],
      terminal: [
        'question → bounded AgenticRAG flow',
        '→ use a tool',
        '→ retrieve the documents',
        '→ retry if needed',
        '→ not enough evidence? say so',
        '→ grounded answer, validated',
      ],
    },
    {
      category: 'Visual storytelling',
      name: 'venus-phases-2026',
      body: 'A Python and Taichi simulation, and an explainer film, of the Venus occultation on 14 Sep 2026, with 74 checks against published values.',
      links: [{ text: 'See the code', href: 'https://github.com/venkatchm/venus-phases-2026' }],
      venus: true,
      // 10-second clip (130s to 140s) from the repo's film, media/venus_the_whole_story.mp4
      video: { src: 'video/venus.mp4', poster: 'images/venus-poster.jpg', label: 'Simulation of Venus moving towards inferior conjunction, its crescent growing' },
    },
    {
      category: 'Browser game',
      name: 'Apex Line',
      body: 'A motorcycle racing game for desktop and phone browsers, built with Babylon.js and TypeScript. Race up to nine rivals or ride against your own ghost, with changing weather, tyre wear and crashes.',
      links: [
        { text: 'Play it', href: 'https://venkatchm.github.io/bikeracing/' },
        { text: 'See the code', href: 'https://github.com/venkatchm/bikeracing' },
      ],
      // 10-second clip (4.5s to 14.5s) from the repo's highlights video (release "demo").
      video: { src: 'video/apex-line.mp4', poster: 'images/apex-line-poster.jpg', label: 'Apex Line: the start of a race, from the grid to full speed' },
    },
    {
      category: 'Browser game',
      name: 'First Light',
      body: "A birdwatching game set at dawn in Chennai's Pallikaranai marsh. Walk the bank, raise your binoculars and photograph 40 species, then confirm them in your field journal.",
      links: [
        { text: 'Play it', href: 'https://venkatchm.github.io/birdwatching/' },
        { text: 'See the code', href: 'https://github.com/venkatchm/birdwatching' },
      ],
      // The repo keeps its videos outside the repository, so this shows the game's own sunrise screenshot.
      still: { src: 'images/first-light.jpg', alt: 'First Light: ducks crossing Pallikaranai marsh at sunrise' },
    },
  ] as { category: string; name: string; body: string; links: { text: string; href: string; internal?: boolean }[]; terminal?: string[]; venus?: boolean; video?: { src: string; poster: string; label: string }; still?: { src: string; alt: string } }[],
  chips: [
    { name: 'pi', note: 'a coding agent' },
    { name: 'Alavu', note: 'LLM cost control' },
    { name: 'VoteReady TN', note: 'find your polling booth' },
  ],
};

export const life = {
  heading: 'Off the keyboard',
  lede: 'Cricket, MotoGP, mountains, birds and old stones.',
  items: [
    {
      id: 'racing',
      short: 'Racing',
      tag: 'MotoGP and cricket',
      title: 'Racing in my twenties',
      body: ['In my twenties, I used to participate in motorcycle races. Nowadays, I mostly just watch MotoGP on TV.'],
      note: "I'm a big fan of cricket, too.",
      credit: 'Photo: Praharsha Majeti Photography' as string | null,
      photo: { src: 'images/racing.jpg', label: 'Motorcycle racing photo', alt: 'Venkat leaning into a corner on a Yamaha race bike, number 71' } as Picture,
    },
    {
      id: 'himalayas',
      short: 'Himalayas',
      tag: 'The Himalayas',
      title: 'Umling La, 19,000 feet',
      body: [
        "I like the Himalayas. Once a year or at least once every two years, I go there for trekking or motorcycle riding. In October 2023, I completed the Umling La Pass, the world's highest motorable road, 19,000 feet above sea level.",
      ],
      note: 'October 2023',
      photo: { src: 'images/umling-la.jpg', label: 'Umling La photo', alt: 'Venkat beside the Umling La sign, the highest motorable pass in the world at 19,024 ft', screens: ['images/umling-la-2.jpg'] } as Picture,
    },
    {
      id: 'trekking',
      short: 'Trekking',
      tag: 'Trekking',
      title: 'On foot in the Himalayas',
      body: ['Some of my Himalaya trips are on foot.'],
      note: null as string | null,
      photo: { src: 'images/trek.jpg', label: 'Trekking photo', alt: 'Venkat in a hooded jacket with a snow-capped range behind', screens: ['images/trek-2.jpg'] } as Picture,
    },
    {
      id: 'birds',
      short: 'Birds',
      tag: 'Bird watching',
      title: 'Winter birds in Chennai',
      body: [
        "In recent times, I've developed an interest in bird watching. Chennai has many bird hotspots, so it's easier to see many birds during the winter season.",
      ],
      note: null as string | null,
      photo: {
        src: 'images/birds-heron.jpg',
        label: 'Bird watching',
        alt: 'A grey heron in flight over water, then Venkat with a telephoto lens by a lake, with binoculars, and on a birding walk with a group',
        screens: ['images/birds-camera.jpg', 'images/birds-binoculars.jpg', 'images/birds-group.jpg'],
      } as Picture,
    },
    {
      id: 'history',
      short: 'History',
      tag: 'South Indian history',
      title: 'Connecting historical dots',
      body: [
        "I'm an amateur South Indian historian. Some weekends, I travel to monuments, temples and caves, where I study idols, architecture and old scripts. It feels like deciphering pieces of the past.",
        'Recently, I travelled to one of the lesser-known hills in Odisha, in search of a 1,000-year-old king\'s emblem.',
      ],
      note: null as string | null,
      photo: { src: 'images/history-cave.jpg', label: 'Temple, cave or old script', alt: 'Venkat at a rock-cut cave entrance, with an old emblem on the rock traced in red' } as Picture,
    },
  ],
};


// All projects page: the three AI projects come from `ai`; the rest are his
// public GitHub repos (venkatchm), grouped. Descriptions only where the repo has one.
export const projects = {
  heading: 'Projects',
  lede: 'Everything I have in public, from recent AI work back to my early iOS experiments.',
  building: [
    { name: 'pi', note: 'a coding agent' },
    { name: 'Alavu', note: 'LLM cost control' },
    { name: 'VoteReady TN', note: 'find your polling booth' },
  ],
  groups: [
    {
      name: 'AI and Python',
      repos: [
        { name: 'rubrix', year: '2025', lang: 'Python' },
        { name: 'Chat', year: '2025', lang: 'Dockerfile' },
        { name: 'PythonLearning', year: '2025', lang: 'Jupyter Notebook' },
        { name: 'CursorExperiment', year: '2025' },
        { name: 'Movie', year: '2025' },
      ],
    },
    {
      name: 'iOS and Swift',
      repos: [
        { name: 'SwiftIndia-SwiftUI-Talk', year: '2019', lang: 'Swift', desc: 'Demo code from my SwiftUI talk at Swift India, Hyderabad.' },
        { name: 'SwiftUI-Learning', year: '2020' },
        { name: 'AdTesting', year: '2016', lang: 'Objective-C' },
        { name: 'LivePlayground', year: '2016', lang: 'Swift' },
        { name: 'codebeat', year: '2016', lang: 'Swift' },
        { name: 'UniversalLink', year: '2015', lang: 'HTML' },
        { name: 'Xcode-Documentation', year: '2013' },
      ],
    },
    {
      name: 'Web',
      repos: [
        { name: 'ReactLearning', year: '2021' },
        { name: 'AngularExperiments', year: '2018', lang: 'TypeScript' },
        { name: 'NodeJSExperiments', year: '2018', lang: 'JavaScript' },
        { name: 'PWA', year: '2017', desc: 'Progressive web apps using React.' },
      ],
    },
    {
      name: 'Talks',
      repos: [{ name: 'talks', year: '2026', desc: 'Slides from my talks.' }],
    },
  ] as { name: string; repos: { name: string; year: string; lang?: string; desc?: string }[] }[],
};

// Resume page, from Venkat's resume PDF (Dec 2). The PDF itself is the download.
export const resume = {
  pdf: 'resume/Venkatachalam_Perumal_Resume.pdf',
  title: 'Technical Lead, iOS Development · Machine Learning and Gen AI',
  location: 'Chennai, India',
  summary:
    'iOS Technical Lead with 13+ years of experience delivering 25+ apps using Swift, Objective-C, UIKit and SwiftUI. Skilled in scalable architectures, structured concurrency and modern design patterns, with proven leadership in mentoring teams and driving tech adoption. Currently pursuing an Advanced Certificate Programme in Machine Learning, Gen AI and LLMs for Business Applications from IITM Pravartak, to bring AI into mobile products.',
  experience: [
    {
      role: 'Experian Consultant',
      org: 'Grid Dynamics · Mutual Mobile',
      when: 'Nov 2024 – Present',
      where: 'Remote',
      points: [
        "Leading development of Experian's chat module, including the migration from Combine to structured concurrency.",
        'Designing and implementing core features with a focus on scalability and maintainability.',
        'Performing detailed code reviews to keep quality high and in line with best practices.',
        'Driving automation best practices in unit testing and CI/CD.',
        'Working with stakeholders to align technical solutions with business goals.',
        'Improving performance and responsiveness by optimising concurrency and UI frameworks.',
        'Building reusable components and practices for scaling across modules.',
      ],
    },
    {
      role: 'Associate → Software Engineer → Senior Software Engineer → Epifi Consultant → Technical Lead',
      org: 'Mutual Mobile',
      when: 'Aug 2014 – Nov 2024',
      where: 'Remote',
      points: [
        'Led the full iOS app lifecycle, from requirements to deployment, delivering on time and with quality.',
        'Designed scalable architectures (MVVM, VIPER, Redux) for complex enterprise apps.',
        'Mentored iOS engineers and drove adoption of SwiftUI, Combine, structured concurrency and modern practices.',
        'Worked with QA, design, Android and product teams across geographies to streamline delivery.',
        'Led performance audits, optimisations and security improvements.',
        'Ran regular code reviews and enforced coding standards.',
        'Partnered with clients to turn business needs into technical solutions, estimates and architecture.',
        'Managed large iOS teams of up to 25 people.',
      ],
    },
    {
      role: 'App Developer',
      org: 'BNB Infotech',
      when: 'Mar 2013 – Jul 2014',
      where: 'Chennai, India',
      points: ['Designed and built iOS apps from scratch to production.', 'Handled bug fixes, performance tuning and App Store submissions.'],
    },
  ],
  achievements: [
    { name: 'WWDC recognition', note: "SMS filter app featured in Apple's WWDC presentation for innovative Core ML use (2018)." },
    { name: 'Industry award', note: "Runner-up in the Government of India's Open Data Challenge (2014)." },
    { name: 'App performance', note: 'Led the migration from Combine to structured concurrency, improving performance and maintainability.' },
    { name: 'Team enablement', note: 'Guided teams in adopting modern iOS patterns, reducing development time by 20%.' },
  ],
  projects: [
    { name: 'Experian', when: '2024 – Present', note: 'Chat module lead developer', href: 'https://apps.apple.com/us/app/experian/id1087101090' },
    { name: 'Fi Money', when: '2021 – 2023', note: 'Core banking app features, optimisation', href: 'https://apps.apple.com/in/app/fi-money-save-invest-smart/id1531564767' },
    { name: 'Skyguard', when: '2018 – 2021', note: 'Safety and security mobile solution', href: 'https://apps.apple.com/us/app/skyguard/id1434567346' },
    { name: 'EveryParent', when: '2016 – 2018', note: 'Parenting resource platform', href: 'https://apps.apple.com/us/app/everyparent/id1230602242' },
  ],
  education: [
    { name: 'Advanced Certificate Programme in Machine Learning, Gen AI and LLMs for Business Applications', org: 'IITM Pravartak', when: '2025 – Present' },
    { name: 'PG Diploma in System Software Development', org: 'Centre for Development of Advanced Computing (C-DAC)', when: '2012 – 2013' },
    { name: 'Bachelor of Engineering, EEE', org: 'Rajalakshmi Engineering College', when: '2011' },
  ],
  skills: ['Swift', 'Objective-C', 'SwiftUI', 'UIKit', 'macOS', 'RxSwift', 'Combine', 'Structured Concurrency', 'MVVM', 'Redux', 'VIPER', 'Core Data', 'Core ML', 'GitHub Actions', 'Xcode Cloud', 'Jira', 'CI/CD', 'Solution Architecture', 'App Store Deployment', 'Unit Testing', 'Automation Testing'],
  languages: ['English (proficient)', 'Tamil (native)'],
};
