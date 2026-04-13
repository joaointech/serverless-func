 export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body;

  const riskMap = {
    q1: "8094806",
    q2: "8094812",
    q3: "8094818",
    q4: "8094824",
    q5: "8094828",
    q6: "8094834",
    q7: "8094842",
  };

  let score = 0;
  for (const [key, riskOptionId] of Object.entries(riskMap)) {
    if (body[key] === riskOptionId) {
      score++;
    }
  }

  const result = score <= 2 ? "acompanamiento" : "cuidado";

  return res.status(200).json({ result, score });
}
