
import { Project, Skill, Poem } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Checkmate Dashboard",
    description: "A high-performance real-time analytics engine built with Node.js and Socket.io for managing global logistics.",
    tags: ["React", "Express", "MongoDB", "Redis"],
    link: "#"
  },
  {
    title: "Grandmaster API",
    description: "A scalable GraphQL microservice handling millions of chess move simulations per hour with sub-50ms latency.",
    tags: ["Node.js", "Apollo", "TypeScript", "PostgreSQL"],
    link: "#"
  },
  {
    title: "Gambit UI Library",
    description: "An accessible, high-performance design system for fintech applications, ensuring strategic user flows.",
    tags: ["React", "Tailwind", "Framer Motion"],
    link: "#"
  }
];

export const SKILLS: Skill[] = [
  { name: "MongoDB", level: 90 },
  { name: "Express", level: 95 },
  { name: "React", level: 98 },
  { name: "Node.js", level: 94 },
  { name: "TypeScript", level: 92 },
  { name: "AWS", level: 85 }
];

export const POEMS: Poem[] = [
  {
    text: "Logic is the board,\nCreativity the move,\nBetween the lines of code,\nI find my groove.",
    author: "The Developer"
  }
];

export const PIECE_METAPHORS = {
  KING: "The Strategy: Deep understanding of architecture and long-term vision.",
  QUEEN: "The Power: Mastering the MERN stack with unparalleled versatility.",
  ROOK: "The Foundation: Building robust, scalable systems that stand their ground.",
  KNIGHT: "The Creativity: Taking non-linear paths to solve complex problems.",
  PAWN: "The Growth: Continuous learning, one small move at a time toward perfection."
};
