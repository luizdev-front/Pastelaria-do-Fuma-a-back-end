const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Lista de bairros autorizados
const bairrosAutorizados = [
  { bairro: "maré mansa", taxa: 4.00 },
  { bairro: "vila rã", taxa: 6.00 },
  { bairro: "areião", taxa: 6.00 },
  { bairro: "península", taxa: 6.00 },
  { bairro: "pedreira", taxa: 8.00 }
];

// Rota para retornar bairros e taxas
app.get('/bairros-taxas', (req, res) => {
  res.json(bairrosAutorizados);
});

// Rota para validar endereço e retornar taxa
app.post('/validar-endereco', (req, res) => {
  const { endereco } = req.body;
  const enderecoLower = endereco.toLowerCase();

  const bairroEncontrado = bairrosAutorizados.find(item =>
    enderecoLower.includes(item.bairro)
  );

  if (!bairroEncontrado) {
    return res.status(400).json({ erro: "Endereço fora da área de entrega." });
  }

  res.json({ taxa: bairroEncontrado.taxa });
});

// Rota para retornar chave Pix (simulada)
app.post('/pix-info', (req, res) => {
  const { valor } = req.body;
  if (!valor || valor <= 0) {
    return res.status(400).json({ erro: "Valor inválido." });
  }

  res.json({
    chave: "13988799046",
    valor: valor.toFixed(2),
    instrucoes: "Envie o comprovante após o pagamento."
  });
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
