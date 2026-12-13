import gol from "../assets/images/gol.png";
import smart from "../assets/images/smart.png";
import goodcode from "../assets/images/goodcode.png";
import investorradar from "../assets/images/investorradar.png";
import snowball from "../assets/images/snowballskirmish.png";
import sikhya from "../assets/images/sikhyapunjab.png";
import caloriemate from "../assets/images/caloriemate.png";
export const projects = [
  {
    id: "dispatch",
    name: "Dispatch & Fleet Management Platform",
    category: "Logistics · Workflow design",
    summary:
      "A trucking operations platform design connecting dispatch, fleet records and document processing.",
    detail:
      "I mapped how booking emails and scanned documents become proposed shipment updates, with dispatcher approval before any record changes.",
  },
  {
    id: "game-of-liars",
    name: "Game of Liars",
    category: "Real-time multiplayer",
    image: gol,
    summary:
      "A multiplayer trivia game that brings people together, with AI-generated questions and live game sessions.",
    detail:
      "Built the lobby and session system, JWT authentication, and Gemini-powered question generation and answer validation. Timeouts and fallbacks keep sessions responsive.",
    outcome: "125+ unique visitors and 150+ games played in its first month.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Gemini API",
    ],
    source: "https://github.com/Vanier-Solutions/GameOfLiars",
  },
  {
    id: "souvenote",
    name: "Souvenote",
    category: "Full-stack development · RiipenUp",
    summary:
      "A mobile-friendly platform for creating and sending digital greeting cards.",
    detail:
      "Developed card creation and delivery APIs, integrated AWS Cognito and OAuth authentication, and structured PostgreSQL schemas, migrations, and service layers.",
    technologies: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "AWS Cognito",
      "Zustand",
      "Tailwind CSS",
    ],
  },
  {
    id: "smart-parking",
    name: "Smart Parking Management System",
    category: "Database systems",
    image: smart,
    summary:
      "A full-stack system for managing vehicles, parkades, passes, and parking operations.",
    detail:
      "Designed a normalized Oracle database with 16+ tables, foreign keys, and constraints. Implemented CRUD workflows and advanced SQL queries for analytics and reporting.",
    technologies: ["React", "Node.js", "Express", "Oracle", "SQL"],
    source: "https://github.com/slitt9/Smart-Parking-Management-System",
  },
  {
    id: "goodcode",
    name: "GoodCode",
    category: "Developer tooling",
    image: goodcode,
    summary:
      "A GitHub App that reviews pull requests with Ruff, Black, and Gemini to surface security risks, style issues, and technical debt before merge.",
    technologies: ["Ruff", "Black", "Gemini API", "GitHub"],
    source: "https://github.com/apps/goodcodeapp",
    sourceLabel: "GitHub App",
  },
  {
    id: "investorradar",
    name: "InvestorRadar",
    category: "Data exploration",
    image: investorradar,
    summary:
      "A web app for exploring stock market data, identifying trends, and making market information easier to understand.",
    source: "https://github.com/slitt9/investorradar",
  },
  {
    id: "snowball-skirmish",
    name: "Snowball Skirmish",
    category: "Browser game",
    image: snowball,
    summary:
      "A fast-paced browser game that combines snowball fights, reflexes, and strategy.",
    source: "https://github.com/slitt9/Snowball-Skirmish",
    live: "https://crazygames.com/game/snowball-skirmish",
  },
  {
    id: "sikhya-punjab",
    name: "Sikhya Punjab",
    category: "Language learning",
    image: sikhya,
    summary:
      "An educational web app for Punjabi language and culture, with speaking, reading, and listening lessons, games, and historical content.",
    technologies: ["React", "Vite", "styled-components"],
    source: "https://github.com/randeepsidhu1/SikhyaPunjab",
    live: "https://sikhyapunjab.vercel.app",
  },
  {
    id: "caloriemate",
    name: "CalorieMate",
    category: "Personal health tool",
    image: caloriemate,
    summary:
      "A calorie tracker for logging daily food intake and monitoring consumed and remaining calories against personal goals.",
    source: "https://github.com/slitt9/CalorieMate",
  },
];
