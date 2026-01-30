export default async function handler(req, res) {
  const uid = req.query.uid;
  if (!uid) return res.status(400).json({ error: "UID missing" });

  try {
    const r = await fetch(
      `https://new-spam-ind.vercel.app/spam?uid=${uid}&key=AJAY`
    );
    const data = await r.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: "API failed" });
  }
}