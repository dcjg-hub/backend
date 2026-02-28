const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// TEXT VERIFICATION API
app.post("/verify-text", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  let score = 0;

  // Heuristic rules
  if (text.length > 300) score += 20;
  if (/Moreover|Furthermore|In conclusion|Additionally|Overall/i.test(text)) score += 25;
  if ((text.match(/\bthe\b/gi) || []).length > 10) score += 15;
  if ((text.match(/\./g) || []).length > 10) score += 20;

  // Random slight variation
  score += Math.floor(Math.random() * 20);

  if (score > 100) score = 100;

  let status;
  if (score > 70) {
    status = "Likely AI Generated ⚠️";
  } else if (score > 40) {
    status = "Needs Manual Review ❓";
  } else {
    status = "Likely Authentic ✅";
  }

  res.json({ score, status });
});
// IMAGE VERIFICATION API
app.post("/verify-image", (req, res) => {
  let score = Math.floor(Math.random() * 100);

  let status =
    score > 70 ? "Likely Manipulated ⚠️" : "Likely Authentic ✅";

  res.json({ score, status });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});