import { world } from "./world.js";
import { player } from "./player.js";
import { renderScene } from "./renderer.js";

const game = document.getElementById("game");

renderScene(game);

console.log("MUNDO:", world.name);
console.log("PROTAGONISTA:", player.name);
