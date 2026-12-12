import { existsSync, readFileSync, statSync } from "node:fs";

// Next's static export doesn't check whether string-based image URLs exist.
const required = [
  "index.html", "en/index.html", "fr/index.html", "robots.txt", "sitemap.xml", "CNAME",
  "island.svg", "images/coast.svg",
  "images/reunion-work-from-home.webp", "images/orientation.webp", "images/remote-work.webp",
  "images/share-fr.jpg", "images/share-en.jpg",
];
const missing = required.filter((file) => {
  const stat = statSync(`out/${file}`, { throwIfNoEntry: false });
  return !stat?.isFile() || stat.size === 0;
});
if (missing.length) {
  console.error("Not ready to publish. Missing or empty files in out/:\n" + missing.join("\n"));
  process.exit(1);
}

const domain = readFileSync("out/CNAME", "utf8").trim();
if (process.env.PAGES_HOST !== undefined && process.env.PAGES_HOST !== domain) {
  throw new Error(`Set the Pages custom domain to ${domain} before deploying.`);
}
if (existsSync("out/api")) throw new Error("API routes cannot run on GitHub Pages.");
console.log(`Static site files ready for ${domain}.`);
