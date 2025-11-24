const express = require('express');
const cors = require('cors');
const { checkPasswordStrength, estimateCrackTime } = require('./passwordAnalyzer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/analyze-password', (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: 'Password is required' });
  }

  const strength = checkPasswordStrength(password);
  const crackTime = estimateCrackTime(password);

  res.json({
    strength,
    crackTime,
    password: password // Include for frontend display
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

