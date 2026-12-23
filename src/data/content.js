
// All portfolio content lives here.
// To use your own images, copy them into public/images.

export const site = "https://areeshah.netlify.app";

export const me = {
  name: "Arisha Shahid",
  city: "Karachi, Pakistan",
  email: "shahidarisha15@gmail.com",
  linkedin: "",
  instagram: "",
  photo: `${site}/images/portfolio.jpg`,
  resume: `${site}/images/cv.jpg`,
};

export const skillsList = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Bootstrap",
  "ASP.NET",
  "SQL Server",
  "PHP",
  "Laravel",
  "API Integration",
  "UI Design",
  "SEO",
  "Dart",
  "Mobile App Development",
];

export const projects = [
  {
    title: "EventSphere",
    text: "A team-based event management web application developed using the MERN stack.",
    tags: "Team Project, MongoDB, Express, React, Node.js",
    image:  "/images/eventsphere.png",
    link: "https://eventsphere-elfo.vercel.app/",
  },
  {
    title: "Elfo Innovations",
    text: "Digital marketing agency website.",
    tags: "React",
    image: "elfo.png",
    link: "https://elfoinnovation.lovable.app/",
  },
  {
    title: "Online Auction",
    text: "E-commerce live bidding platform.",
    tags: "ASP.NET, Entity Framework",
    image: "aotion.png",
    link: "https://github.com/elfo-innovations/online-auction",
  },
  {
    title: "Care, hospital store",
    text: "Frontend for a client e-commerce project.",
    tags: "PHP, Laravel, JavaScript",
    image: "videoframe_6006.png",
    link: "https://www.linkedin.com/posts/shehriyal-aziz_laravel-healthcaretech-webdevelopment-ugcPost-7422567365818875904-8Thp/",
  },
  {
    title: "Currency Converter",
    text: "Real-time currency exchange app powered by live API data.",
    tags: "JavaScript, API, CSS",
    image: "Screenshot%202026-06-20%20161925%20(1).png",
    link: "https://livecurrencies.netlify.app/",
  },
  {
    title: "Weather API app",
    text: "Live weather updates from a public API in a clean interface.",
    tags: "JavaScript, API, HTML",
    image: "062129ed-3b73-4985-8d36-ed6dceff846e.png",
    link: "https://climatedatadive.tiiny.site/",
  },
  {
    title: "Tic Tac Toe",
    text: "Game with turn tracking and automatic win detection.",
    tags: "HTML5, Bootstrap, JavaScript",
    image: "tictac.jpg",
    link: "https://nightblade.tiiny.site/",
  },
  {
    title: "First Portfolio",
    text: "My first portfolio, showing the web skills I learned early on.",
    tags: "HTML, CSS, Bootstrap, JavaScript",
    image: "1%20portfolio.png",
    link: "https://arishaportfolio.netlify.app/",
  },
  {
    title: "Coffee Shop Website",
    text: "Responsive landing page for a coffee store.",
    tags: "HTML, CSS, Bootstrap",
    image: "1e9780151717459.6310c39d66acf.webp",
  },
];

export const education = [
  {
    place: "Aptech Learning, Scheme 33",
    when: "Jan 2025 to present",
    text: "Professional training in web development, databases, API integration and software development.",
  },
  {
    place: "Morning Glory Academy",
    when: "Sep 2023 to present",
    text: "School studies. Improved from 60.67% in Class 6 to 80.78% in Class 8, and earned a Writing Certificate.",
  },
  {
    place: "Kutyana Memon Academy",
    when: "2020 to 2022",
    text: "Primary and middle school.",
  },
];

export const skills = [
  {
    title: "Front-End Development",
    text: "HTML5, CSS3, JavaScript, React, Bootstrap, responsive UI",
    level: null,
  },
  {
    title: "Back-End Development",
    text: "ASP.NET, PHP and Laravel, now learning Node.js and Express",
    level: null,
  },
  {
    title: "Databases",
    text: "SQL Server, now learning MongoDB",
    level: null,
  },
  {
    title: "API Integration",
    text: "Live data in my weather and currency apps",
    level: null,
  },
  {
    title: "UI Design",
    text: "Clean, easy-to-use layouts focused on usability",
    level: null,
  },
  {
    title: "Mobile App Development",
    text: "Learning Dart for mobile application development.",
    level: null,
  },
  {
    title: "SEO",
    text: "Fast, well-structured sites that search engines can read",
    level: null,
  },
];

export const steps = [
  [
    "Understand",
    "Start from what the person or business needs.",
    "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  ],
  [
    "Design",
    "Sketch a clean, responsive interface.",
    "M4 20l4-1 11-11-3-3L5 16zM14 7l3 3",
  ],
  [
    "Build",
    "Code it and connect the data and APIs.",
    "m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  ],
  [
    "Launch",
    "Test on real screens, then publish.",
    "M5 21V4M5 4h13l-3 4 3 4H5",
  ],
];

export const faq = [
  [
    "Which technologies do you use?",
    "HTML5, CSS3, JavaScript, React, Bootstrap, ASP.NET, SQL Server, PHP, Laravel and Dart. I’m also building my MERN skills with Node.js, Express and MongoDB.",
  ],
  [
    "Are you open to projects and internships?",
    "Yes. If you have a project, internship opportunity or any query, send me an email.",
  ],
  ["Where are you based?", "Karachi, Pakistan."],
  ["Can I see your resume?", "Yes, use the Resume button in the About section."],
];

export const contactCards = [
  [
    "M4 5h16v11H9l-5 4z",
    "Send me a message",
    "Fill in the form and your email app opens with the message ready to send.",
  ],
  [
    "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6",
    "Email me directly",
    me.email,
  ],
  [
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    "Open to opportunities",
    "Projects, internships and freelance work. I read every message.",
  ],
];
