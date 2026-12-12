// Base URL helper so images resolve properly both on localhost and GitHub Pages (/IT252_WEBPROG_1/)
const BASE = import.meta.env.BASE_URL;

// Profile image path stored in public/images/profile.png
export const profileImage = `${BASE}images/profile.png`;

// Categorized technical skills rendered dynamically in About.jsx
export const skillsData = [
    {
        category: "Frontend & UI/UX",
        items: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Bootstrap 5", "HTML5 & CSS3", "Figma"],
    },
    {
        category: "Cloud & Infrastructure",
        items: ["AWS", "Microsoft Azure", "Linux (Fedora & Ubuntu)", "Cisco Packet Tracer", "Power Automate"],
    },
    {
        category: "Backend, Data & Hardware",
        items: ["Python", "Java (OOP)", "MySQL & SQL", "Git & GitHub", "Arduino (C++)"],
    },
];

// Featured academic & personal IT builds rendered in Projects.jsx
export const projectsData = [
    {
        id: 1,
        title: "FixIT — Campus Facility Maintenance Platform",
        category: "Web & UX",
        description:
            "Full-stack campus repair request system evolved from UX research and Figma wireframes into a responsive React + Tailwind CSS SPA.",
        details:
            "Started as a Python priority-queue backend prototype and USERDES case study (empathy maps, personas, and interactive Figma mobile prototypes), then rebuilt with Bootstrap 5.3 and React with search/status filtering and modal workflows.",
        tech: ["React", "Tailwind CSS", "Python", "Figma"],
        github: "https://github.com/JayyrhenMicael",
        live: "#",
    },
    {
        id: 2,
        title: "Relational Banking Database Schema",
        category: "Systems & Cloud",
        description:
            "Normalized relational database architecture (1NF–4NF) with Entity-Relationship Diagrams and SQL queries.",
        details:
            "Designed in MySQL Workbench and populated with structured relational records, enforcing primary/foreign key integrity and multi-table reporting queries.",
        tech: ["MySQL", "SQL", "Database Normalization", "ERD"],
        github: "https://github.com/JayyrhenMicael",
        live: "#",
    },
    {
        id: 3,
        title: "Fedora Linux Enterprise Server Setup",
        category: "Systems & Cloud",
        description:
            "Configured a local Linux server hosting DNS, HTTP web services, Samba file sharing, and VSFTPD.",
        details:
            "Implemented BIND DNS resolution (jeren.local), Apache HTTP virtual hosting, and cross-platform SMB/FTP file transfers alongside cloud infrastructure coursework in AWS and Azure.",
        tech: ["Fedora Linux", "Apache", "BIND DNS", "AWS / Azure"],
        github: "https://github.com/JayyrhenMicael",
        live: "#",
    },
    {
        id: 4,
        title: "Holiday Chronicles & Expense Tracker",
        category: "Web & UX",
        description:
            "Multi-page responsive blog website and a Vanilla JavaScript Mini Expense Tracker web app.",
        details:
            "Built for Web Programming coursework focusing on semantic HTML5, responsive CSS layouts, DOM manipulation, and clean client-side state tracking.",
        tech: ["HTML5", "CSS3", "JavaScript", "GitHub"],
        github: "https://github.com/JayyrhenMicael/IT252_WEBPROG_1",
        live: "#",
    },
    {
        id: 5,
        title: "PetCare — OOP Pet Care & Vet Tracker",
        category: "Software & IoT",
        description:
            "Object-oriented console application in Java for tracking daily pet care logs and veterinary schedules.",
        details:
            "Applies encapsulation, modular class design, and structured data handling to organize pet health records.",
        tech: ["Java", "OOP", "Data Structures"],
        github: "https://github.com/JayyrhenMicael",
        live: "#",
    },
    {
        id: 6,
        title: "Arduino LED Dimmer & SOS Signaling Circuit",
        category: "Software & IoT",
        description:
            "Embedded microcontroller circuits featuring potentiometer PWM dimming and Morse code visual/audible alerts.",
        details:
            "Programmed in Arduino C++ interfacing analog sensors, LEDs, buzzers, and DC motors.",
        tech: ["Arduino", "C++", "Embedded Systems"],
        github: "https://github.com/JayyrhenMicael",
        live: "#",
    },
];

// Verified LinkedIn Learning certifications rendered in Certifications.jsx
export const certificationsData = [
    {
        id: 1,
        title: "Learning Git and GitHub",
        issuer: "LinkedIn Learning",
        date: "Nov 27, 2026",
        duration: "3h 50m",
        skills: ["Git", "GitHub"],
        credentialId: "b5b40202200018a3802ca29b8a73ae6469ca92ccb99842a902ae47ac7422dfb3",
        image: `${BASE}images/cert-git.png`,
    },
    {
        id: 2,
        title: "Programming Foundations: Databases",
        issuer: "LinkedIn Learning",
        date: "Nov 20, 2026",
        duration: "2h 26m",
        skills: ["Database Development", "Databases", "Programming Foundations"],
        credentialId: "60ddf27472b8d0ad945ce7cd6fb404e11c8dd3d2c9177d96e957bf74c42699e9",
        image: `${BASE}images/cert-databases.png`,
    },
    {
        id: 3,
        title: "Python: Recursion",
        issuer: "LinkedIn Learning",
        date: "May 10, 2026",
        duration: "2h 10m",
        skills: ["Python", "Programming"],
        credentialId: "a949a2772c763d3af9799512919abdbe41e58fdbea2395c704784fe94e28fbaf",
        image: `${BASE}images/cert-python.png`,
    },
    {
        id: 4,
        title: "Get Ready for Your Coding Interview",
        issuer: "LinkedIn Learning",
        date: "Apr 13, 2026",
        duration: "1h 50m",
        skills: ["Interview Preparation", "Career Management", "Tech Career Skills"],
        credentialId: "6a816a9c718f624279a0ee51a78f1c8e76f89da727e3cb1f283791f86b399968",
        image: `${BASE}images/cert-interview.png`,
    },
    {
        id: 5,
        title: "Excel Statistics Essential Training: 1",
        issuer: "LinkedIn Learning",
        date: "Sep 22, 2025",
        duration: "3h 37m",
        skills: ["Statistical Data Analysis", "Microsoft Excel"],
        credentialId: "a54a47af86cdb07093ed08b2b32748249a647abf6508f86a3a1ed4f5673f1484",
        image: `${BASE}images/cert-excel.png`,
    },
    {
        id: 6,
        title: "Working Smarter with Microsoft 365",
        issuer: "LinkedIn Learning",
        date: "Sep 02, 2025",
        duration: "19h 55m",
        skills: ["Microsoft 365", "Cloud Productivity"],
        credentialId: "1fb9ca37a238135067610107938b5b9d441e03569cf99ec97189582b7006b5d1",
        image: `${BASE}images/cert-m365.png`,
    },
];