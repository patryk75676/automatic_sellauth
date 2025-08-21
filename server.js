import express from "express";
const app = express();
app.use(express.json());

app.post("/webhook/order-complete", (req, res) => {
  console.log("Nowe zamówienie:", req.body);
  res.sendStatus(200);
});

app.listen(3000, () => console.log("Serwer działa na porcie 3000"));
