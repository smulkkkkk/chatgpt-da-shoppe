const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'tinyllama',
        prompt: message,
        stream: false
      })
    });

    const data = await response.json();
    res.json({ response: data.response.trim() });
  } catch (err) {
    console.error('Erro na conexão com Ollama:', err);
    res.status(500).json({ error: 'Erro ao conectar com o modelo local.' });
  }
});

app.listen(3000, () => {
  console.log('✅ Servidor rodando em: http://localhost:3000');
});
