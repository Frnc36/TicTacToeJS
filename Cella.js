export default class Cella {
  #adat = [];
  #index = 0;
  constructor(adat, index, szuloElem, divElem) {
    this.#adat = adat;
    this.#index = index;
    this.szuloElem = szuloElem;
    this.divElem = divElem;
    this.megjelenit();
  }

  megjelenit() {
    let div = `<div class="cella">
                <p>${this.#adat[this.#index]}
            </div>`;
    this.szuloElem.insertAdjacentHTML("beforeend", div)
  }

  esemenykezelo() {}

  sajatEsemeny() {}
} //class
