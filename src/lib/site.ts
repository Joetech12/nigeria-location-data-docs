export const site = {
  name: "nigeria-location-data",
  title: "Nigerian states, LGAs, and postcode checks",
  description:
    "Accurate location data for Nigerian apps: 36 states, the FCT, capitals, ISO codes, geopolitical zones, all 774 LGAs, and a 6-digit postcode format check.",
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
