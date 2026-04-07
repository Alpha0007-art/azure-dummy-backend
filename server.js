const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mega AI backend is live on Azure 🚀");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running fine",
    platform: "Azure App Service",
  });
});

app.post("/chat", (req, res) => {
  const { message } = req.body;

  res.json({
    reply: message
      ? `Dummy Azure reply for: ${message}`
      : "Dummy Azure reply working",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});