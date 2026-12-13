import gol from "../assets/images/gol.png";
import smart from "../assets/images/smart.png";
import goodcode from "../assets/images/goodcode.png";
import investorradar from "../assets/images/investorradar.png";
import snowball from "../assets/images/snowballskirmish.png";
import sikhya from "../assets/images/sikhyapunjab.png";
import caloriemate from "../assets/images/caloriemate.png";
export const projects = [
  {
    id: "goodcode",
    name: "GoodCode",
    category: "Developer tooling",
    image: goodcode,
    summary: "A GitHub App that posts automated code reviews on pull requests.",
    detail:
      "A FastAPI webhook verifies GitHub signatures and routes changed files to Python or JavaScript analyzers. The Python analyzer parses Ruff’s JSON output and Black’s formatting diffs. The reporting layer groups findings by severity and posts a single summary comment.",
    technologies: [
      "Python",
      "FastAPI",
      "Ruff",
      "Black",
      "Gemini API",
      "GitHub Apps",
    ],
    source: "https://github.com/apps/goodcodeapp",
    sourceLabel: "GitHub App",
  },
  {
    id: "souvenote",
    name: "Souvenote",
    category: "Full-stack development · RiipenUp",
    summary:
      "Digital greeting cards with a Next.js editor and a NestJS backend.",
    live: "https://souvenote.com/",
    contributions: [
      "Integrated AWS Cognito and OAuth for user authentication.",
      "Built NestJS API endpoints for creating and delivering cards.",
      "Designed PostgreSQL schemas and wrote database migrations.",
    ],
  },
  {
    id: "game-of-liars",
    name: "Game of Liars",
    category: "Real-time multiplayer",
    image: gol,
    summary:
      "Real-time multiplayer trivia built with React, TypeScript, Socket.IO and MongoDB.",
    detail:
      "I built the lobby and session logic. The server verifies each player’s JWT and lobby membership before joining a Socket.IO room. A per-player timer delays removal after a disconnect, and rejoining clears the timer. Gemini requests use timeouts and fallbacks for question generation and answer validation.",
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
    id: "sikhya-punjab",
    name: "Sikhya Punjab",
    category: "Language learning",
    image: sikhya,
    summary:
      "A React app for practicing Punjabi reading, listening and pronunciation.",
    detail:
      "The speaking exercise captures microphone input with MediaRecorder and uses a Web Audio AnalyserNode to render a live waveform. The browser creates a local URL for each recorded audio blob so learners can replay it alongside the reference pronunciation.",
    technologies: ["React", "Vite", "styled-components"],
    source: "https://github.com/randeepsidhu1/SikhyaPunjab",
    live: "https://sikhyapunjab.vercel.app",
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
    id: "caloriemate",
    name: "CalorieMate",
    category: "Personal health tool",
    image: caloriemate,
    summary:
      "A calorie tracker for logging daily food intake and monitoring consumed and remaining calories against personal goals.",
    source: "https://github.com/slitt9/CalorieMate",
  },
];
export const featured = projects.slice(0, 4);
