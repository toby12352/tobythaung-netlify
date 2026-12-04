import reloopThumb from "./assets/reloop/Reloop Logo.png";
import enbThumb from "./assets/eNb/eNotebook Logo.png";
import muditaThumb from "./assets/mudita/logo.png";

const logotext = "TAT";
const meta = {
  title: "Tun Aung (Toby) Thaung",
  description:
    "Hello, I’m Toby, a software devloper, currently working for a research project in Oregon State University",
};

const introdata = {
    title: "I’m Tun Aung (Toby) Thaung",
    animated: {
        zero: "Full-Stack Developer",
        first: "Front-End Developer",
        second: "Back-End Developer",
        third: "Freelancer",
        // forth: "Web Designer"
    },
    description: "You've made it here! 🥂",
    description2: "I build web and mobile apps that are clear to use and solid under the hood.",
    your_img_url:"https://storage.ko-fi.com/cdn/useruploads/post/0a340988-1a6c-46bf-a17f-96c926d246ae_cloudshoritzonalwm.png",
};

const dataabout = {
    title: "Abit about myself",
    aboutme: "I graduated from Oregon State University in 2023 with a B.S in Computer Science, focus in A.I. After working as an Undergraduate Learning Assistant in college, I became a Lead Developer for a SaaS Startup at Clark Research and a Lead Web Developer for EECS Department at Oregon State University, working two jobs simultaneously. Now, I'm a Freelance developer helping people achieve their goals through building reliable SaaS applications.",
};

const worktimeline = [
  {
    jobtitle: "Freelance Full Stack/Mobile Developer",
    where: "Portland, Oregon",
    date: "June 2026 - Present",
    detail:
      "Building reliable web and mobile SaaS products for clients, from architecture through shipping. Currently working on a project called Reloop helping build a SaaS mobile application.",
    learnMore: {
      label: "learn more about Reloop",
      to: "/reloop",
      from: "work-timeline",
    },
  },
  {
    jobtitle: "Lead Web Developer",
    where: "Corvallis, Oregon",
    date: "August 2024 - July 2026",
    detail:
      "Led web development for Oregon State’s EECS department. Partnered with Corporate Relations to design event experiences for students and industry partners (Intel, NVIDIA, Meta, Boeing, and others); owned the full technical side for graduations, workshops, career fairs, and related programs.",
  },
  {
    jobtitle: "Faculty Research Assistant",
    where: "Corvallis, Oregon",
    date: "August 2023 - June 2026",
    detail:
      "Supported research software and product work at Oregon State University under RAD4STEM education research lab. Worked on a project called eNotebook as one of the lead developers which turns into a SaaS mobile application that helps students learn and track their progress.",
    learnMore: {
      label: "learn more about eNotebook",
      to: "/enb",
      from: "work-timeline",
    },
  },
  {
    jobtitle: "Software Engineer Intern",
    where: "Yangon, Myanmar",
    date: "Jan 2023 - Jun 2023",
    detail:
      "Contributed to production engineering work as a software engineer intern, shipping features with the team.",
  },
  {
    jobtitle: "Undergraduate Learning Assistant",
    where: "Corvallis, Oregon",
    date: "Jan 2023 - Jun 2023",
    detail:
      "Helped students with course material and assignments as an undergraduate learning assistant at Oregon State University.",
  },
];

const skills = [
  {
    name: "Python",
    value: 75,
    yearsLabel: "3–4 years",
  },
  {
    name: "React/React Native",
    value: 75,
    yearsLabel: "3–4 years",
  },
  {
    name: "JavaScript",
    value: 75,
    yearsLabel: "3 years",
  },
  {
    name: "HTML",
    value: 75,
    yearsLabel: "3 years",
  },
  {
    name: "CSS",
    value: 75,
    yearsLabel: "3 years",
  },
  {
    name: "MySQL",
    value: 60,
    yearsLabel: "2–3 years",
  },
  {
    name: "MongoDB",
    value: 60,
    yearsLabel: "2–3 years",
  },
  {
    name: "AWS (EC2, S3)",
    value: 35,
    yearsLabel: "1–2 years",
  },
  {
    name: "TypeScript",
    value: 35,
    yearsLabel: "1 year",
  },
];

const tools = [
  {
    title: "Amazon Web Services (EC2, RDS, Route 53)",
  },
  {
    title: "Node.js",
  },
  {
    title: "React.js",
  },
  {
    title: "TailWind CSS",
  },
  {
    title: "Google Cloud",
  },
  {
    title: "OpenAI API (GPT-3.5-Turbo, GPT-4, GPT-4-Vision)",
  },
  {
    title: "Docker",
  },
];

const datafeatured = [
    {
        title: "Mudita Hospital",
        img: muditaThumb,
        description:
          "Mudita Hospital: offline LAN clinic software (billing, stock, inpatient, permissions)",
        timeline: "Timeline: September 2026 – October 2026",
        link: "/mudita",
        linkLabel: "Read More",
        imageFit: "contain",
        bg: "#F4F3EE",
    },
    {
        title: "Reloop",
        img: reloopThumb,
        description:
          "Reloop: surplus marketplace for Vientiane — reserved bags, local pickup, Save More. Waste Less.",
        timeline: "Timeline: Ongoing Project",
        link: "/reloop",
        linkLabel: "Read More",
        website: "https://reloop.lbylimited.com/",
        websiteLabel: "Visit Site",
        bg: "#F4F3EE",
    },
    {
        title: "eNotebook",
        img: enbThumb,
        description:
          "eNotebook: AI learning notebook overview (STEM study strategies, tutor, artifacts)",
        timeline: "Timeline: August 2023 - June 2026",
        link: "/enb",
        linkLabel: "Read More",
        website: "https://enotebook.ai/",
        websiteLabel: "Visit Site",
        bg: "#F4F3EE",
    },
];

const datapersonal = [
    // {
    //     img:"https://media1.giphy.com/media/4XXo8A7CIW1lZGgdhm/giphy.gif?cid=6c09b952f8ibj4v9hsw7z87sql8yqkcaqnoqc8q7ajiziqrk&ep=v1_internal_gif_by_id&rid=giphy.gif&ct=s",
    //     description: "eNotebook StartUp - A virtual notebook powered by multiple AI models",
    //     link: "https://enotebook.ai/"
    // },
    {
        title: "Pixel Chatroom",
        img:"https://i.pinimg.com/originals/c7/d5/9d/c7d59ddc9346ba8d41f83de6718f7d57.gif",
        description: "A pixel theme chatroom using websocket and socket.io",
        link: "https://github.com/toby12352/Pixel-Chatroom",
        linkLabel: "Visit Site",
    },
    {
        title: "Sky Island",
        img:"https://art.ngfiles.com/images/2655000/2655047_urutaudevstudios_airplane-animation-pixel-art-game.gif?f1659140280",
        description: "3D Interactable Sky Island",
        link: "https://verdant-cupcake-e6a27a.netlify.app/",
        linkLabel: "Visit Site",
    },
    {
        title: "Nike Landing",
        img:"https://art.pixilart.com/170f54c4f7fa6cb.gif",
        description:"Nike landing page website's recreation (Frontend only)",
        link:"https://gorgeous-mermaid-314b25.netlify.app/",
        linkLabel: "Visit Site",
    },
    {
        title: "OpenWeather",
        img:"https://media.istockphoto.com/id/1015350564/vector/pixel-art-vector-weather-application-icons-set.jpg?s=612x612&w=0&k=20&c=OVdCKUnMuuaD9OuFwU0UO3N5pbClY70s42gOvysdD-I=",
        description: "An android application, designed to deliver daily weather forecasts to users in a day-to-day life.",
        link: "https://github.com/toby12352/OpenWeather",
        linkLabel: "Visit Site",
    },
    {
        title: "Tarpaulin API",
        img:"https://community.gamedev.tv/uploads/db2322/original/3X/0/a/0a86cbc5e12df24cb8c1ae277c4332a2d2a95ad4.png",
        description: "A lightweight course management API, designed for education industry's use and powered with enhanced database security and scalability. Similar to Canvas.",
        link: "https://github.com/toby12352/Tarpaulin-Restful-API",
        linkLabel: "Visit Site",
    },
    {
        title: "Eivom",
        img:"https://img.freepik.com/premium-vector/take-board-with-pixel-art-style_475147-252.jpg",
        description: "An android application which provides users with the most recent trending movies and TVseries information like IMDB.",
        link: "https://github.com/toby12352/Eivom",
        linkLabel: "Visit Site",
    },
];

const dataresumeCard = [
    {
        title: "Resume",
        img:"https://i.ibb.co/ygvbhVM/resume-logo3.png",
        description: "Full résumé — experience, education, skills",
        link: "/resume",
        linkLabel: "Read More",
    },
];

const dataresume = {
  name: "Tun Aung Thaung",
  title: "Full-Stack Developer",
  summary:
    "Full-Stack Developer with a proven track record of taking ownership and shipping end-to-end products for local businesses and startups. Experienced in full-stack development, system architecture, API integration, and cloud deployment, with a focus on creating reliable, user-centered software.",
  contact: {
    email: "tobythaung@gmail.com",
    phone: "+1-541-908-2749",
    site: "tobythaung.xyz",
    siteUrl: "https://tobythaung.xyz",
  },
  experience: [
    {
      company: "Reloop (Lby Limited)",
      location: "Vientiane, Laos",
      role: "Lead Full-Stack Engineer",
      dates: "June 2026 – December 2026 (Expected)",
      bullets: [
        "Two-sided marketplace: Sole engineer responsible for building Reloop, a surplus-food marketplace, including separate customer and partner Expo Apps and a Next.js marketing site; currently coordinating a public beta with approximately 40 testers (3 vendors and 37 customers).",
        "Business Management System: Implemented a business management system to allow reloop team to analyze business performance and make data-driven decisions and control customer and vendor relationships.",
        "Concurrency Inventory Reservation: Setup Race conditions and implemented PostgreSQL transactions, row-level locking, and expiring reservations to prevent overselling the last available food bag and release inventory when checkout is abandoned.",
        "Secure Payment Verification: Built a LAK Bank-QR checkout flow with payment-proof uploads and server-side payment confirmation, preventing clients from directly marking orders as paid.",
        "Authentication and Access Control: Integrated shared Supabase authentication across both apps and enforced partner membership and approval requirements using PostgreSQL Row-Level Security, with separate Google, Apple and Email authentication redirect configurations.",
      ],
    },
    {
      company: "Mudita Hospital",
      location: "Yangon, Myanmar",
      role: "Contracted Princinpal Software Engineer",
      dates: "September 2026 – October 2026",
      bullets: [
        "Offline Clinic System: Replaced paper reports and disconnected tools by building an offline desktop application used across the hospital, handling over hundreds of operation and pharmacy billings daily (Go, SQLite, React/Tauri) which help save 2 hours of finance reporting and communication time each day.",
        "Inventory and Billing: Connected 6 portals: IPD, OPD, OT, Pharmacy, Lab and Expenses, so income and expenses are aligned with the actual transactions and reflects the pharmacy stocks realtime.",
        "Patient Personalization: Implemented a patient personalization system to allow patients to view their medical history, doctor note timeline, and prescriptions.",
        "Transaction Integrity: Used SQLite transactions and WAL mode to maintain consistent billing totals and inventory when multiple desks processed transaction simultaneously.",
        "Deployment and Reliability: Delivered a self-contained Window installation with API auto-restart, scheduled backups, and receipt printing, allowing hospital staff to operate the system without cloud access or on-site developer support.",
      ],
    },
    {
      company: "Oregon State University",
      location: "Portland, OR",
      role: "Lead Web Developer",
      dates: "June 2024 – July 2026",
      bullets: [
        "Event Management System: Led development and maintenance of the EECS event system for 39 university events and 2,100+ student participants, including career fairs, graduation ceremonies, and technical workshops.",
        "Applications and Integrations: Built event registration portals, CRM integrations, and internal job and résumé systems, contributing to a 14% increase in student engagement, while webinar production grew from 28 to 41 events year over year.",
        "Reporting and Analytics: Developed dashboards with filtering and CSV/PDF exports, enabling department staff and participating companies to track registrations, review web analytics, and assess event performance.",
      ],
    },
    {
      company: "eNotebook Startup",
      location: "Corvallis, OR",
      role: "Co-Lead Full-Stack Developer",
      dates: "August 2023 – June 2026",
      bullets: [
        "Multi-Tenant SaaS: Co-led development of a SaaS platform using React, Flask, and AWS EC2/S3, implementing tenant-aware backend logic to keep customer data separated.",
      ],
    },
  ],
  education: [
    {
      school: "University of Ottawa",
      location: "Ottawa, Canada",
      degree: "Master of Computer Science (Incoming)",
      dates: "Jan. 2027 – Jan. 2029 (Expected)",
    },
    {
      school: "Oregon State University",
      location: "Oregon, U.S.",
      degree: "B.S. in Applied Computer Science; GPA: 3.39/4.0",
      dates: "Sep. 2018 – Jun. 2023",
    },
  ],
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Go", "SQL", "Python", "PHP"],
    },
    {
      label: "Frameworks & Libraries",
      items: ["React", "React Native (Expo)", "Next.js", "Flask", "Tailwind CSS"],
    },
    {
      label: "Databases & Backend",
      items: ["PostgreSQL", "SQLite", "Supabase", "REST APIs"],
    },
    {
      label: "Cloud & Tools",
      items: ["AWS (EC2, S3)", "Git", "Tauri"],
    },
  ],
};

const dataportfolio = [...datafeatured, ...dataresumeCard, ...datapersonal];

const contactConfig = {
  YOUR_EMAIL: "tobythaung@gmail.com",
  YOUR_FONE: "+1(541)908-2749",
  description: "Contact me via email or phone number!",
  // creat an emailjs.com account
  // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
  YOUR_SERVICE_ID: "service_ox69sum",
  YOUR_TEMPLATE_ID: "template_xa6sgr1",
  YOUR_PUBLIC_KEY: "QLf8DwQXA5_NmsPZL",
};

const socialprofils = {
  github: "https://github.com/toby12352",
  linkedin: "https://linkedin.com/in/tobythaung",
};
export {
  meta,
  dataabout,
  dataportfolio,
  datafeatured,
  datapersonal,
  dataresumeCard,
  dataresume,
  worktimeline,
  skills,
  tools,
  introdata,
  contactConfig,
  socialprofils,
  logotext,
};
