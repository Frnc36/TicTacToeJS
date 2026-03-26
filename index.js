import { adatlista } from "./adat.js";
import Tabla from "./Tabla.js";

const szuloElem = document.querySelector(".cella");

const TABLA = ["", "X", "", "", "O", "", "", "", ""];
let kor = 0;
new Tabla(TABLA, szuloElem);

window.addEventListener("katt", function (event) {
  console.log(event.detail);
  TABLA[event.detail] = "X";
  new Tabla(TABLA, szuloElem);
});
