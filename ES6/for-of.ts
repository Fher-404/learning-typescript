


type avenger = {
    name: string
    weapon: string
}

const ironman: avenger = {
    name: "Ironman",
    weapon: "Armorsuit"
}
const america: avenger = {
    name: "Steven Rogers",
    weapon: "Escudo"
}
const thor: avenger = {
    name: "Thor",
    weapon: "Mjonir"
}

const avengers = [ironman, america, thor]

for (const avenger of avengers) {
    console.log(avenger)
}