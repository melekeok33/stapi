/*
(con node.js)
1. ejecutar el servidor en una terminal
2. en otra terminal ejectuar el cliente
*/


const express = require("express");
const app = express();

const peliculas = {
  "1": { id: 1, titulo: "Una Nueva Esperanza" },
  "2": { id: 2, titulo: "El Imperio Contraataca" }
};

const personajes = {
  "luke": { nombre: "Luke Skywalker", rol: "Jedi" },
  "vader": { nombre: "Darth Vader", rol: "Sith" }
};

app.get("/peliculas", (req, res) => {
  res.json(Object.values(peliculas));
});

app.get("/peliculas/:id", (req, res) => {
  const item = peliculas[req.params.id];
  if (!item) return res.status(404).json({ error: "No existe" });
  res.json(item);
});

app.get("/personajes", (req, res) => {
  res.json(Object.values(personajes));
});

app.get("/personajes/:id", (req, res) => {
  const item = personajes[req.params.id];
  if (!item) return res.status(404).json({ error: "No existe" });
  res.json(item);
});

app.listen(3000);
