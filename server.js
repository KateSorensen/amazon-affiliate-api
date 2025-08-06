require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

app.post('/webhook', async (req, res) => {
  const { flavors, avoid, diet_requests, amount, ingredients, instructions } = req.body;

  const tag = process.env.ASSOCIATE_TAG || 'YOUR_TAG';

  function amazonLink(name) {
    const cleaned = name.replace(/\s+/g, '+');
    return `https://www.amazon.com/s?k=${cleaned}&tag=${tag}`;
  }

  // Example logic
  const links = [
    { name: 'Liquid I.V. Lemon Lime', url: amazonLink('Liquid I.V. Lemon Lime') },
    { name: 'Collapsible Funnel', url: amazonLink('Collapsible Funnel') },
    { name: '16 oz Reusable Bottle', url: amazonLink('Reusable Water Bottle 16 oz') }
  ];

  const recipe = `
🥤 *Personalized Recipe Based on Your Answers*

Preferred Flavors: ${flavors.join(', ')}
Dietary Notes: ${diet_requests}
Container: ${amount}
Instructions: ${instructions}

🛒 *Ingredients & Tools on Amazon*:
${links.map(i => `- [${i.name}](${i.url})`).join('\n')}
`;

  return res.json({ output: recipe });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
