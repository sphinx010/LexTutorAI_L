// Tells Bing (and the other IndexNow engines) that lextutor.online's pages have changed. Run after a deploy is live:
//   node scripts/indexnow.mjs
// The key is public by design: IndexNow checks it against https://lextutor.online/d74b89e758774d5684eb193f6b8d9096.txt.
const KEY = "d74b89e758774d5684eb193f6b8d9096";
const HOST = "lextutor.online";

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("the sitemap lists no pages");
const keyLive = await fetch(`https://${HOST}/${KEY}.txt`).then((r) => (r.ok ? r.text() : ""));
if (keyLive.trim() !== KEY) throw new Error("the key file is not live yet: deploy first");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} pages`);
if (res.status >= 400) process.exit(1);
