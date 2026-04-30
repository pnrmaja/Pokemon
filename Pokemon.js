export default class Pokemon {
    #adat = {}
    constructor(adat, szuloElem) {
        this.#adat = adat
        this.szuloElem = szuloElem
        this.megjelenit();
    }
    megjelenit(){
        console.log(this.#adat)
        let kod=`<img src="${this.#adat.sprites.front_default}" alt ="${this.#adat.types[0].type.name}">`
        this.szuloElem.insertAdjacentHTML("beforeend",kod)
        const kep = this.szuloElem.querySelector("img:last-child")
        console.log(kep)
         kep.addEventListener("click", () =>{
            console.log(this.#adat)
            const esemeny = new CustomEvent("pokemonKattintas",{
                detail : this.#adat
            })
            window.dispatchEvent(esemeny)
        }) 
    }
}