
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Serveur de jeu Google Home opérationnel !");
});

app.post("/game", (req, res) => {
  const command = req.body.command;

  let response = "Je n'ai pas compris.";

  if (command === "start") {
    response = "Bienvenue dans ton jeu ! Que veux-tu faire ?";
  }

  res.json({ response });
});

app.listen(process.env.PORT || 3000);
