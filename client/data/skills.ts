export type SkillIcon =
  | "typescript"
  | "react"
  | "nextjs"
  | "node"
  | "mongodb"
  | "socketio"
  | "redux"
  | "zod"
  | "tailwind"
  | "git"
  | "postgresql"
  | "docker";

export interface Skill {
  name: string;
  icon: SkillIcon;
  /** Où la techno a été utilisée. Chaque preuve a été vérifiée dans le
   *  package.json (ou le code) du projet cité : pas de pourcentage. */
  proof: string;
  /** Fiche de projet vers laquelle la carte renvoie (id de data/projects.ts).
   *  Absent : la carte renvoie vers la liste des projets. */
  projectId?: string;
  /** En cours d'apprentissage : pas de preuve, pas de lien. */
  learning?: boolean;
}

export const skills: Skill[] = [
  { name: "TypeScript", icon: "typescript", proof: "All 5 projects" },
  { name: "React", icon: "react", proof: "All 5 projects" },
  {
    name: "Next.js (App Router)",
    icon: "nextjs",
    proof: "All 5 projects, including this site",
  },
  {
    name: "Node.js and Express",
    icon: "node",
    proof: "DropZone API, Niwa Food API, MB Food API, this site's contact API",
    projectId: "dropzone",
  },
  {
    name: "MongoDB and Mongoose",
    icon: "mongodb",
    proof: "Niwa Food, MB Food, this site's contact messages",
    projectId: "niwa-food",
  },
  {
    name: "Socket.io",
    icon: "socketio",
    proof: "Live order tracking in Niwa Food, one room per store",
    projectId: "niwa-food",
  },
  {
    name: "Redux Toolkit and RTK Query",
    icon: "redux",
    proof: "Redux Toolkit in Niwa Food, HCA ELEC and this site, RTK Query in Niwa Food",
    projectId: "niwa-food",
  },
  {
    name: "Zod",
    icon: "zod",
    proof: "Server validation in DropZone and Niwa Food, order form in HCA ELEC",
    projectId: "hca-elec",
  },
  { name: "Tailwind CSS", icon: "tailwind", proof: "All 5 projects" },
  {
    name: "Git and GitHub",
    icon: "git",
    proof: "Feature branches, pull requests and CI (GitHub Actions) on DropZone",
    projectId: "dropzone",
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    proof: "DropZone: Prisma, migrations, transactions, hosted on Neon",
    projectId: "dropzone",
  },
  {
    name: "Docker",
    icon: "docker",
    proof: "DropZone: Compose and Caddy production setup, ready for a VPS",
    projectId: "dropzone",
  },
];
