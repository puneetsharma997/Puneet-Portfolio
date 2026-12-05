import glassEmoji from "../assets/images/hero/glassEmoji.png";
import heroCharacter from "../assets/images/hero/hero.png";
import vectorOrangeSvg from "../assets/images/hero/vectorOrange.svg";
import chatapp from "../assets/images/projects/chatapp.png";
// import dictionary from "../assets/images/projects/dict.png";
import emailgenerator from "../assets/images/projects/emailgenerator.png";
import jsonlab from "../assets/images/projects/jsonlab.png";
import googledocs from "../assets/images/projects/googledoc.png";
import signeo from "../assets/images/projects/signeo.png";
// import translator from "../assets/images/projects/translator.png";
import videoformatconverter from "../assets/images/projects/videoformatconverter.png";
// import weather from "../assets/images/projects/weather.png";
import antdesign from "../assets/images/skills/antdesign.svg";
import css from "../assets/images/skills/css.png";
import eslint from "../assets/images/skills/eslint.png";
import git from "../assets/images/skills/git.png";
import githubb from "../assets/images/skills/github.png";
import html from "../assets/images/skills/html.png";
import js from "../assets/images/skills/javascript.png";
import jest from "../assets/images/skills/jest.svg";
import jira from "../assets/images/skills/jira.svg";
import mui from "../assets/images/skills/mui.png";
import nextjs from "../assets/images/skills/nextjs.png";
import nodejs from "../assets/images/skills/node.webp";
import py from "../assets/images/skills/py.png";
import reactjs from "../assets/images/skills/reactjs.png";
import redux from "../assets/images/skills/redux.svg";
import slack from "../assets/images/skills/slack.svg";
import sass from "../assets/images/skills/sass.svg";
import chakraui from "../assets/images/skills/chakraui.svg";
import typescript from "../assets/images/skills/typescript.svg";
import python from "../assets/images/skills/python.svg";
import redbird from "../assets/images/angrybirds/redbird.png";
import bluebird from "../assets/images/angrybirds/bluebird.png";
import yellowbird from "../assets/images/angrybirds/yellowbird.png";
import piggy1 from "../assets/images/angrybirds/piggy1.png";
import piggy2 from "../assets/images/angrybirds/piggy2.png";
import piggy3 from "../assets/images/angrybirds/piggy3.png";
import slingshotImg from "../assets/images/angrybirds/slingshot.png";
import proxymock from "../assets/images/projects/proxymock.png";


// HERO ICONS
export const heroIcons = {
  heroCharacter,
  glassEmoji,
  vectorOrangeSvg
};

// TECH ICONS
export const skillsIcon = {
  html,
  css,
  js,
  reactjs,
  antdesign,
  mui,
  nextjs,
  jest,
  redux,
  nodejs,
  git,
  eslint,
  githubb,
  jira,
  py,
};

// ANGRY BIRDS IMAGES
export const angryBirdsImages = {
  redbird, bluebird, yellowbird,
  piggy1, piggy2, piggy3,
  slingshotImg
}

// NAVBAR DATA
export const navbarLinks = [
  {
    id: 1,
    label: ".home()",
    target: "home",
  },
  {
    id: 2,
    label: ".about()",
    target: "about",
  },
  {
    id: 3,
    label: ".projects()",
    target: "projects",
  },
  {
    id: 4,
    label: ".skills()",
    target: "skills",
  },
  {
    id: 5,
    label: ".experience()",
    target: "experience",
  },
];


// INTRODUCTION
export const introduction = {
  text: [
    "Hello there, I'm so happy you are here! :)",

    "My name is Puneet, I'm 28 and a self taught frontend engineer based in Bikaner, Rajasthan. I have a strong passion for the technologies related UI and UX.",

    "Outside of my regular activities, I'm into sketching whenever I have some free time. I'm also a huge music lover and enjoy skating for fun.",

    "I'm continuously thrilled to partner with individuals and teams who wholeheartedly embrace my fervor for crafting extraordinary experiences. Your visit to my portfolio is deeply appreciated !",
  ],
};

// PROJECTS
export const projects = [
  {
    title: "Proxy Mock",
    description: "A full-stack API mocking platform that accelerates frontend development by simulating realistic backend responses, featuring real-time traffic monitoring via SSE and chaos engineering.",
    tech: ["React", "TypeScript", "TanStack Query", "Node.js", "MongoDB"],
    image: proxymock,
    demo_link: "https://proxymock.netlify.app/",
    github: 'https://github.com/puneetsharma997/proxymock'
  },
  {
    title: "JSON Lab",
    description: "A browser-based JSON toolkit for formatting, validating, comparing, and converting data. It also generates TypeScript interfaces and Zod schemas, with all processing performed securely in the browser.",
    tech: ["Next.js", "Zustand", "Ant Design"],
    image: jsonlab,
    demo_link: "https://jsonlabonline.netlify.app/",
    github: 'https://github.com/puneetsharma997/json-lab'
  },
  {
    title: "AI Email Generator",
    description: "An AI-powered email generation platform built to simplify professional communication. It combines a modern frontend, secure authentication, and efficient state management to generate accurate, context-aware emails in real time.",
    tech: ["React.js", "Zustand", "Express.js", "Supabase"],
    image: emailgenerator,
    demo_link: "https://free-ai-email-generator.netlify.app/",
    github: 'https://github.com/puneetsharma997/ai-email-generator'
  },
  {
    title: "Signeo - Sign PDFs online",
    description: "App for signing PDFs online for free, built with React, Sass, Zustand, and RSuite. It leverages react-pdf for viewing and pdf-lib to modify the pdf, enabling seamless PDF signing and downloading.",
    tech: ["React.js", "Sass", "Zustand", "RSuite"],
    image: signeo,
    demo_link: "https://signeo.netlify.app/",
    github: 'https://github.com/puneetsharma997/signeo',
  },
  {
    title: "Video Format Converter",
    description: "A free, fully responsive video format converter built with React and Chakra UI, powered by FFmpeg. Upload any video and convert it to MP3, WAV, AAC, FLAC, or WMA. Fast, clean, and optimized for any device.",
    tech: ["React.js", "Chakra UI", "FFmpeg.wasm"],
    image: videoformatconverter,
    demo_link: "https://video-format-converter.netlify.app/",
    github: 'https://github.com/puneetsharma997/video-format-converter',
  },
  // {
  //   title: "Lumen Translate",
  //   description: "A fast, intuitive, and multilingual text translation tool powered by modern frontend architecture and a robust Python backend. Translate text across languages with clarity, speed, and a clean user experience.",
  //   tech: ["Solid.js", "Kobalte UI", "Python Fast API"],
  //   image: translator,
  //   demo_link: "https://lumen-translate.netlify.app/",
  //   github: 'https://github.com/puneetsharma997/lumen-translate',
  // },
  // {
  //   title: "Dictionary",
  //   description: "A modern dictionary application that helps users explore word definitions, and meanings through a clean, responsive, and intuitive interface powered by real-time API integration.",
  //   tech: ["React.js", "Tailwind", "APIs", "Redux"],
  //   image: dictionary,
  //   demo_link: "https://dictionary-997.netlify.app/",
  //   github: 'https://github.com/puneetsharma997/dictionary-app',
  // },
  // {
  //   title: "Weather Application",
  //   description: "A modern weather application that provides weather updates through API integration. Built with a responsive interface and efficient state management to deliver a fast and seamless user experience.",
  //   tech: ["React.js", "APIs", "Redux"],
  //   image: weather,
  //   demo_link: "https://weather-app-882dc.web.app/",
  //   github: 'https://github.com/puneetsharma997/weather-app',
  // },
  {
    title: "Google Docs",
    description: "A real-time collaborative document editor inspired by Google Docs, enabling multiple users to edit, and sync content instantly through live updates and seamless document sharing.",
    tech: ["MERN", "Socket.io"],
    image: googledocs,
    demo_link: "https://doc-fs.web.app",
    github: '',
  },
  {
    title: "Realtime Chat Application",
    description: "A real-time chat application built with React to enable seamless messaging and instant communication. It features secure authentication and live message synchronization.",
    tech: ["React.js", "Sass", "Firebase"],
    image: chatapp,
    demo_link: "https://talkrrchat.netlify.app/",
    github: 'https://github.com/puneetsharma997/chat-app',
  },
];

// SKILLS
export const skills = [
  {
    id: "html",
    title: "HTML",
    icon: html,
    description: "I have a strong command of HTML for organizing web pages and generating meaningful content that can be accessed by all users.",
  },
  {
    id: "css",
    title: "CSS",
    icon: css,
    description: "I possess expertise in utilizing CSS to design web pages and craft visually captivating layouts that enhance the overall user experience.",
  },
  {
    id: "javascript",
    title: "JavaScript",
    icon: js,
    description: "I have substantial experience in employing JavaScript to introduce interactivity and functionality into web pages, resulting in dynamic user interfaces.",
  },
  {
    id: "react",
    title: "React",
    icon: reactjs,
    description: "I am well-versed in React, proficient in creating reusable components and managing application state using hooks and context.",
  },
  {
    id: "nextjs",
    title: "Next.js",
    icon: nextjs,
    description: "I have used Next.js for building web applications with its file-based routing system and SEO-friendly architecture to improve site structure and discoverability.",
  },
  {
    id: "sass",
    title: "Sass",
    icon: sass,
    description: "",
  },
  {
    id: "antdesign",
    title: "Ant Design",
    icon: antdesign,
    description: "I utilize Ant Design's comprehensive set of components (buttons, forms), patterns, and guidelines to create seamless and intuitive web applications.",
  },
  {
    id: "mui",
    title: "MUI",
    icon: mui,
    description: "I am skilled in using Material UI’s component library, theming capabilities, and layout tools to develop clean, responsive, and consistent web applications.",
  },
  {
    id: "chakraui",
    title: "Chakra UI",
    icon: chakraui,
    description: "",
  },
  {
    id: "redux",
    title: "Redux",
    icon: redux,
    description: "I possess expertise in writing actions, reducers, and selectors to handle application logic and state updates in Redux.",
  },
  {
    id: "ts",
    title: "Typescript",
    icon: typescript,
    description: "",
  },
  {
    id: "eslint",
    title: "Eslint",
    icon: eslint,
    description: "I utilize ESLint to identify and resolve code issues, as well as standardize the structure of my projects. With ESLint, I ensure code quality and consistency.",
  },
  {
    id: "jest",
    title: "Jest",
    icon: jest,
    description: "I am well-versed in writing test cases using Jest's features such as test assertions, mocking and coverage reports to ensure code quality.",
  },
  {
    id: "git",
    title: "Git",
    icon: git,
    description: "I am proficient in Git, managing code changes, collaborating with others, and resolving conflicts effectively.",
  },
  {
    id: "github",
    title: "GitHub",
    icon: githubb,
    description: "I am skilled in using GitHub for seamless project collaboration, code sharing, and issue tracking. I efficiently create and manage repositories throught GitHub.",
  },
  {
    id: "node",
    title: "Node",
    icon: nodejs,
    description: "I prefer using Node as my runtime environment over Yarn. I have expertise in leveraging Node.js to develop powerful and scalable web applications.",
  },
  {
    id: "python",
    title: "Python",
    icon: python,
    description: "",
  },
  {
    id: "jira",
    title: "Jira",
    icon: jira,
    description: "I have experience in creating and managing user stories, epics, tasks, and subtasks within Jira to facilitate project planning and execution.",
  },
  {
    id: "slack",
    title: "Slack",
    icon: slack,
    description: "I have strong understanding of Slack's features and functionalities, including instant messaging, file sharing, voice/video calls, and integrations.",
  },
];

// SOCIAL LINKS
export const socialLinks = {
  linkedin: "https://linkedin.com/in/puneetsharma997",
  github: "https://github.com/puneetsharma997",
}

// EXPERIENCE
export const experience = [
  {
    time: "January 2026 - August 2026",
    companyName: "Spicy Carrot Technologies",
    role: "Senior Engineer II (Frontend)",
    description: [
      "Developed reusable, scalable, and maintainable UI components using the Tako UI library, reducing code duplication across the application.",

      "Implemented comprehensive unit test cases using React Testing Library and Playwright to improve application reliability, maintainability, and test coverage."
    ],
  },
  {
    time: "April 2024 - Sept 2025",
    companyName: "ideaForge Technology",
    role: "Engineer I",
    description: [
      "Developed a Flight Test Management System for drones to manage projects, test cases, and issue tracking for drone components.",

      "Implemented Role-Based Access Control (RBAC) to manage permissions across projects and test modules.",
    ],
  },
  {
    time: "June 2022 - March 2024",
    companyName: "Text Mercato Solutions",
    role: "Full Stack Developer",
    description: [
      "Built reusable React.js components, reducing development effort and improving consistency across projects.",

      "Maintained code quality by writing unit tests using Jest and Enzyme.",
    ],
  },
]