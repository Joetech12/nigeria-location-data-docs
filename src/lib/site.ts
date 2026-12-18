export const site = {
  name: "nigeria-location-data",
  title: "States, LGAs, and checkout locations",
  description:
    "Resolve a Nigerian state from its name, code, or ISO code, then keep the LGA inside that state. Get familiar and relatable locations used by top platforms in Nigeria, from Ikeja (Allen Avenue) to Onitsha (Main Market). 37 states, 774 LGAs, and 875 checkout locations.",
  url: "https://nigeria-location-data.vercel.app",
  npm: "https://www.npmjs.com/package/nigeria-location-data",
  github: "https://github.com/Joetech12/nigeria-location-data",
  issues: "https://github.com/Joetech12/nigeria-location-data/issues",
  author: "Ifeanyi Umeh",
} as const;

export const nav = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/api", label: "API" },
  { href: "/docs/guides", label: "Guides" },
  { href: "/docs/coverage", label: "Coverage" },
  { href: "/explorer", label: "Explorer" },
] as const;

export const installCommands = [
  { id: "npm", command: "npm install nigeria-location-data" },
  { id: "yarn", command: "yarn add nigeria-location-data" },
  { id: "pnpm", command: "pnpm add nigeria-location-data" },
  { id: "bun", command: "bun add nigeria-location-data" },
] as const;
