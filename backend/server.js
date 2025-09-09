const express = require("express");
const axios = require("axios");
const cors = require("cors");

require("dotenv").config();

const app = express();
const PORT = 3001;
const RAWG_API_KEY = process.env.RAWG_API_KEY;

app.use(cors());

app.get("/", (req, res) => {
  res.send("api funcionando");
});
app.get("/api/games", async (req, res) => {
  const { title } = req.query;
  if (!title) {
    return res
      .status(400)
      .json({ error: "O parâmetro 'title' é obrigatório." });
  }
  try {
    const response = await axios.get(
      `https://api.rawg.io/api/games?key=${RAWG_API_KEY}&search=${title}`
    );
    res.json(response.data);
  } catch (error) {
    console.error("ERRO DETALHADO:", error.response?.data || error.message);

    res.status(500).json({ error: "Erro ao buscar jogos" });
  }
});

app.listen(PORT, () => {
  console.log(`servidor rodando na porta ${PORT}`);
});
