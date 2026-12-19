// All site content lives here, so text can be updated without touching layout.

export const about = {
  name: "Tyme Suteesopon",
  intro: [
    "I'm a senior from Bangkok, Thailand 🇹🇭 studying Computer Science (Honors) at Northeastern University, graduating in May 2027.",
    "Most recently I was a software engineer co-op at Notability, building iOS features used by over 100K people. Before that I worked at Wellington Management, SIX Network, and Agoda.",
    "Outside of code I play guitar and basketball, go to the gym, and spend time with friends and family.",
  ],
};

export const experience = [
  {
    role: "Software Engineer Co-op",
    company: "Notability (Ginger Labs)",
    logo: "notability",
    location: "San Francisco, CA",
    dates: "Jul – Dec 2026",
    bullets: [
      "Developed iOS features in Swift/SwiftUI across Notability's Core, AI, and Calendar areas over 18 releases.",
      "Shipped share-extension and in-app import for calendars, course syllabi, and YouTube, adopted by 110K+ users.",
      "Owned iOS meeting notifications end to end, building self-syncing schedulers that drove an 89% opt-in rate.",
      "Rebuilt the iPhone onboarding experience for 118K+ new users, using feature flags and A/B experiments.",
      "Adapted onboarding, layouts, and native UIKit components for iPhone Duo and iOS 27.",
    ],
  },
  {
    role: "Software Engineer Co-op",
    company: "Wellington Management",
    logo: "wellington",
    location: "Boston, MA",
    dates: "Jul – Dec 2025",
    bullets: [
      "Developed end-to-end data pipelines covering alternative data for equity research across 15+ holdings.",
      "Identified soft dollar-eligible datasets with Python, contributing to $1.3M+ in total commission savings.",
      "Used ETL techniques like IP rotation and headless browsers, ingesting data into AWS S3 and Snowflake.",
      "Migrated legacy PostgreSQL codebases to Snowflake for equity research, backfilling data and updating dependencies.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "SIX Network",
    logo: "sixnetwork",
    location: "Bangkok, Thailand",
    dates: "Aug – Sep 2024",
    bullets: [
      "Built an internal React app to track $SIX token transactions and asset data, improving price and volume monitoring.",
      "Implemented RESTful CRUD endpoints in NestJS for token and address retrieval, streamlining blockchain data access.",
      "Integrated Web3Auth sign-in for B2B web apps, coordinating multi-platform login and wallet connection.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Agoda",
    logo: "agoda",
    location: "Bangkok, Thailand",
    dates: "May – Jul 2024",
    bullets: [
      "Built a QA automation tool that generates test cases and reviews tickets and PRs, using GPT-4o and Confluence context.",
      "Deployed the tool in the team's CI/CD pipeline, increasing code deployment speed by 30% per sprint.",
      "Tracked adoption and feedback in Grafana with Impala SQL, reaching a 90% positive integration rate.",
    ],
  },
  {
    role: "iOS Software Engineer",
    company: "Chulalongkorn University",
    logo: "chula",
    location: "Bangkok, Thailand",
    dates: "",
    bullets: [
      "Worked on the frontend team for a cognitive screening iOS app for hospitals across Thailand.",
      "Implemented Figma designs in Swift/SwiftUI using MVVM.",
      "Helped doctors at King Chulalongkorn Memorial Hospital field-test the app with 15+ patients.",
    ],
    link: { label: "About the project", href: "https://aimet.tech/en/about-us/" },
  },
];

export const projects = [
  {
    name: "WithU",
    logo: "withu",
    stack: "Swift, SwiftUI, WidgetKit, VisionKit",
    dates: "2022 – Present",
    bullets: [
      "Launched a mental health support iOS app with 200K downloads and a 4.7-star rating.",
      "Worked with Apple Southeast Asia Marketing and ranked #1 in the App Store's Medical top chart.",
      "Accepted into the Vision Pro Developer Lab before launch, optimizing WithU for visionOS.",
      "Featured at WWDC24.",
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/th/app/withu/id1634761458" },
      { label: "WWDC24", href: "https://apple.co/withu" },
    ],
  },
  {
    name: "COVID19TH",
    logo: "covid19th",
    stack: "Swift, SwiftUI, WidgetKit, WebKit",
    dates: "2022",
    bullets: [
      "Built an iOS app that monitors live COVID-19 statistics in Thailand from the government's public API.",
      "Added in-app views of infected-region maps, hotlines, and live news updates.",
      "Received funding and a semi-finalist award at Thailand's National Software Contest (NSC) 2022.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/tymesute/Covid19TH" }],
  },
];

export const spotifyTrack = "2UdCQIDwFvGhslUYZH5tRR";

export const contact = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tymesute/" },
  { label: "GitHub", href: "https://github.com/tymesute" },
  { label: "Instagram", href: "https://www.instagram.com/tymesute/" },
];
