export default class Info {
    #adat={}
  constructor(adat, szuloElem) {
    this.#adat = adat;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }

  megjelenit() {
    this.szuloElem.innerHTML = `
      <h2>${this.#adat.name}</h2>
      <p><b>Rend:</b> ${this.#adat.order}</p>
      <p><b>Típus:</b> ${this.#adat.types.map(t => t.type.name).join(", ")}</p>
    `;
  }
}