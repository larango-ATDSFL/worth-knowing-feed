module.exports = async function handler(req, res) {
  try {
    const upstream = await fetch("https://media.rss.com/worth-knowing/feed.xml");
    const xml = await upstream.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.status(upstream.ok ? 200 : 502).send(xml);
  } catch (e) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(502).send("Feed unavailable");
  }
};
