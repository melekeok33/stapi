const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function preguntar(txt) {
  return new Promise(res => rl.question(txt, res));
}

async function main() {
  const endpoint = await preguntar("Endpoint: ");
  const url = `http://localhost:3000/${endpoint}`;

  /*  "peliculas",
  "personajes",
  "naves",
  "vehiculos",
  "planetas",
  "especies",
  "buscar"*/

  let r;
  try {
    r = await fetch(url);
  } catch {
    console.log("Servidor no responde");
    rl.close();
    return;
  }

  if (!r.ok) {
    console.log("No disponible");
    rl.close();
    return;
  }

  console.log("Disponible");

  const recurso = await preguntar("Recurso dentro del ámbito: ");
  const url2 = `http://localhost:3000/${endpoint}/${recurso}`;

  let r2;
  try {
    r2 = await fetch(url2);
  } catch {
    console.log("Servidor no responde");
    rl.close();
    return;
  }

  if (!r2.ok) {
    console.log("Recurso no encontrado");
    rl.close();
    return;
  }

  const datos = await r2.json();
  console.log(datos);

  rl.close();
}

main();
