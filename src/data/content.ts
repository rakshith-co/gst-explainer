export const SECTIONS = [
    {
        id: 'what-is-oidar',
        title: "What is OIDAR?",
        heading: "If a server delivers it, GST applies — even if the company is in Dublin.",
        content: "The entry point. The goal is to make the pattern recognition instant: automated + internet + minimal human touch = OIDAR."
    },
    {
        id: 'registration-penalties',
        title: "Registration & Penalties",
        heading: "Register late. Pay daily. Every single day.",
        content: "Make the thresholds and penalties feel real through a scenario-based penalty simulator."
    },
    {
        id: 'composition-scheme',
        title: "Composition Scheme",
        heading: "Simple rates, serious restrictions. Know before you opt in.",
        content: "The composition scheme is attractive to small startups but has hard restrictions that exclude most digital businesses."
    },
    {
        id: 'oidar-deep-dive',
        title: "OIDAR Deep Dive",
        heading: "The server is in Ireland. The consumer is in Mumbai. India still gets the tax.",
        content: "The legal characteristics, the B2C cross-border logic, and the 'why does India care?' question answered."
    },
    {
        id: 'foreign-vs-domestic',
        title: "Foreign vs Domestic",
        heading: "Indian startup: register above ₹20L. Foreign platform: register from rupee one.",
        content: "Registration rules differ sharply between domestic and foreign OIDAR providers."
    },
    {
        id: 'tech-verticals',
        title: "Tech Verticals",
        heading: "18% on everything. Except when it isn't. Here's the map.",
        content: "Every service has a SAC code, a rate, and an ITC implication."
    },
    {
        id: 'entertainment-payments',
        title: "Entertainment & Payments",
        heading: "One percentage point can kill a business model. Gaming learned this the hard way.",
        content: "The 28% gaming rate is the sharpest example of how GST classification directly impacts a business model."
    },
    {
        id: 'ecommerce-conclusion',
        title: "E-Commerce & Conclusion",
        heading: "2026 is automated. The portal will catch you before your CA does.",
        content: "Synthesises everything into actionable compliance steps."
    }
];

export const CLASSIFIER_CARDS = [
    { id: 'netflix', name: 'Netflix India', correct: true, reason: 'Streamed automatically via internet. Zero human intervention per view.', logo: '🎥' },
    { id: 'aws', name: 'AWS Cloud Storage', correct: true, reason: 'Infrastructure delivered entirely via IT. Classic IaaS OIDAR.', logo: '☁️' },
    { id: 'google_ads', name: 'Google Ads Platform', correct: true, reason: 'Automated programmatic ad serving. No human reviews each placement.', logo: '📈' },
    { id: 'zoom_tutor', name: 'Live 1-on-1 Zoom Tutoring', correct: false, reason: 'Human instructor required. Cannot be automated. Excluded by definition.', logo: '👩‍🏫' },
    { id: 'byjus', name: 'Byju\'s Pre-recorded Course', correct: true, reason: 'Automated delivery of digital content. No teacher needed per session.', logo: '📚' },
    { id: 'zomato', name: 'Zomato Food Delivery App', correct: false, reason: 'The app is OIDAR but the underlying food delivery is a physical service.', logo: '🍔' },
    { id: 'steam', name: 'Steam (PC Gaming Platform)', correct: true, reason: 'Automated game delivery and access via internet. Classic OIDAR.', logo: '🎮' },
    { id: 'ca_firm', name: 'CA Firm Filing Returns', correct: false, reason: 'Professional human service. Cannot be automated. Outside OIDAR scope.', logo: '💼' }
];

export const PENALTY_RULES = {
    lateFeePerDay: 50,
    nilReturnLateFeePerDay: 20,
    interestRatePerAnnum: 0.18,
    evasionPenaltyMultiplier: 1.0
};

export const DEEP_DIVE_CARDS = [
    {
        id: 'c1',
        front: 'Delivered through the internet',
        example: 'Spotify streaming music to your phone',
        testCase: 'Is a postal CD delivery OIDAR? No — physical delivery breaks the chain.'
    },
    {
        id: 'c2',
        front: 'Automated — minimal human intervention',
        example: 'GitHub Copilot generating code suggestions',
        testCase: 'Is a live code review call OIDAR? No — human expert required per session.'
    },
    {
        id: 'c3',
        front: 'Impossible to provide without IT',
        example: 'Google Analytics processing your website data',
        testCase: 'Is a financial audit OIDAR? No — the human judgment is the core of the service.'
    }
];

export const DEEMED_SUPPLIER_QUIZ = [
    { id: 'q1', scenario: 'An indie developer sells an app on Google Play. Google processes payment and controls the delivery mechanism.', options: ['Developer', 'Google Play (App Store)'], answer: 'Google Play (App Store)', reason: 'Google controls both payment and delivery — deemed supplier rule applies. Google pays the GST, not the developer.' },
    { id: 'q2', scenario: 'A SaaS company sells directly via its own website. Stripe processes payment but the company controls the product.', options: ['The SaaS Company', 'Stripe'], answer: 'The SaaS Company', reason: 'The company controls delivery. Stripe is only a payment processor — not a deemed supplier.' },
    { id: 'q3', scenario: 'A game sold on Steam. Steam controls the storefront, DRM, and payment.', options: ['Game Developer', 'Steam / Valve'], answer: 'Steam / Valve', reason: 'Full control of delivery and payment by intermediary = deemed supplier.' }
];

export const RATE_GRID = [
    { id: 'g1', name: 'AWS / Azure (IaaS)', sac: '998314', rate: 18, itc: true, note: 'ITC claimable on server costs if used for taxable output.' },
    { id: 'g2', name: 'Google Cloud (PaaS)', sac: '998315', rate: 18, itc: true, note: 'Platform services fully eligible for ITC against SaaS revenue.' },
    { id: 'g3', name: 'Google Ads / Meta Ads', sac: '998371', rate: 18, itc: true, note: 'Advertising services. ITC available — reduce your marketing tax cost.' },
    { id: 'g4', name: 'SEO / Content Marketing Services', sac: '998371', rate: 18, itc: true, note: 'Same SAC as programmatic ads. Standard rate applies.' },
    { id: 'g5', name: 'SaaS Subscription (e.g. Salesforce)', sac: '997331', rate: 18, itc: true, note: 'Treated as service. ITC available when used for business operations.' },
    { id: 'g6', name: 'Domain Registration', sac: '998439', rate: 18, itc: true, note: 'Often overlooked. Registrar must charge GST; you can claim ITC.' },
    { id: 'g7', name: 'SSL Certificate / Cybersecurity SaaS', sac: '998314', rate: 18, itc: true, note: 'IT infrastructure services. ITC eligible.' },
    { id: 'g8', name: 'WhatsApp Business API (Meta)', sac: '998371', rate: 18, itc: true, note: 'Communication platform — same SAC as digital advertising services.' },
    { id: 'g9', name: 'Outsourced IT Support (offshore)', sac: '998313', rate: 18, itc: true, note: 'If received from outside India — reverse charge mechanism applies.' }
];

export const RATE_GAME_CARDS = [
    { id: 'r1', name: 'Dream11 — Fantasy Cricket (money entry)', rate: 28, reason: 'Real Money Gaming. 28% on full face value of entry fee from Oct 2023.' },
    { id: 'r2', name: 'BGMI / PUBG Mobile (no real money)', rate: 18, reason: 'E-Sports / Casual Gaming. No stakes involved. Platform fee only.' },
    { id: 'r3', name: 'Netflix subscription', rate: 18, reason: 'Streaming service. Classic OIDAR. Standard rate.' },
    { id: 'r4', name: 'Spotify Premium', rate: 18, reason: 'Audio streaming. OIDAR. Standard 18% rate.' },
    { id: 'r5', name: 'Paytm payment gateway fee', rate: 18, reason: 'Payment processing / fintech. Standard rate.' },
    { id: 'r6', name: 'Razorpay transaction fee', rate: 18, reason: 'Payment gateway charges. 18% on the fee (not on transaction value).' },
    { id: 'r7', name: 'WinZO Games (real money tournaments)', rate: 28, reason: 'Real money gaming platform. 28% on entry fee face value.' },
    { id: 'r8', name: 'Ludo King (free with ads)', rate: 18, reason: 'Casual gaming. No stakes. Revenue is from advertising, not entry fees.' }
];

export const CHECKLIST_ITEMS = [
    { id: 'chk1', label: 'GST registration obtained (if turnover > threshold)', warning: 'Unregistered businesses cannot collect GST, issue valid invoices, or sell on e-marketplaces.' },
    { id: 'chk2', label: 'Correct OIDAR classification confirmed', warning: 'Misclassifying an OIDAR service as a regular service can trigger penalty + interest on underpaid tax.' },
    { id: 'chk3', label: 'GSTR-1 filed by 11th every month', warning: '₹50/day late fee starts immediately. GSTR-3B gets blocked if GSTR-1 is not filed.' },
    { id: 'chk4', label: 'GSTR-3B filed by 20th/22nd/24th every month', warning: 'ITC claims are suspended until filed. Late interest at 18% p.a. starts on day 1 after due date.' },
    { id: 'chk5', label: 'ITC reconciled in GSTR-2B monthly', warning: 'Unreconciled ITC gets auto-reversed from Jan 2026. You lose credits you\'ve already paid for.' },
    { id: 'chk6', label: 'Bank account details updated in GST portal', warning: 'From 2026: registration auto-suspended if bank details missing. Invoicing and refunds blocked.' },
    { id: 'chk7', label: 'SAC codes assigned to all services/products', warning: 'Wrong SAC = wrong rate = wrong return = mismatch flag in the GST portal\'s AI reconciliation.' },
    { id: 'chk8', label: 'Foreign OIDAR vendors checked for REG-10 compliance', warning: 'If your foreign SaaS vendor isn\'t GST compliant, reverse charge mechanism applies — you pay their tax.' },
    { id: 'chk9', label: 'TCS from e-marketplace deductions tracked', warning: 'Untracked TCS cannot be offset. You end up paying tax twice on the same income.' },
    { id: 'chk10', label: 'AATO validated against PAN data', warning: 'From Jan 1, 2026: AATO mismatch triggers automatic registration review. Could suspend your GSTIN.' }
];
