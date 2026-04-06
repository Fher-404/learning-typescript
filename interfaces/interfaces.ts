

interface Hero  {
    nombre: string;
    edad: number;
    poderes: string[];
    getName?: () => string;
}


let flash: Hero = {
    nombre: "Barry Allen",
    edad: 24,
    poderes: ["super velocidad", "viajar en el tiempo"],
    getName() {
        return this.nombre
    }
};


let Superman: Hero = {
    nombre: "Clark Kent",
    edad: 27,
    poderes: ["super velocidad"],
};

