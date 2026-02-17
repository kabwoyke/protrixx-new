// builders/sitemap.js

import GenerateSitemap from "react-router-sitemap-maker";
import Routes from "../src/App.tsx";

const sitemapData = await GenerateSitemap(Routes(), {
	baseUrl: "https://protrixxtechsolutions.com",
	hashrouting: true,
	changeFrequency: "monthly"
});

sitemapData.toFile("./dist/sitemap.xml");