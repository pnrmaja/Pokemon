import Services from "./Services.js";
import Pokemon from "./Pokemon.js";
import Info from "./Info.js";

const VEGPONT = "https://pokeapi.co/api/v2/pokemon/12";

const service = new Services();

const articleElem = document.querySelector("article");
const sectionElem = document.querySelector("section");


service.getData(VEGPONT, function(adat) {

  new Pokemon(adat, articleElem);
});


window.addEventListener("pokemonKattintas", function(event) {
  new Info(event.detail, sectionElem);
});