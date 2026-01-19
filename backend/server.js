const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔹 Rotas
const lancamentosRoutes = require("./routes/lancamentos");
app.use("/lancamentos", lancamentosRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
