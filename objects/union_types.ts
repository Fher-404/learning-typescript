
type Hero = {
    nombre: string;
    edad: number;
    poderes: string[];
    getName?: () => string;
}

let myCustonVariable: string | number | Hero = "Fernando"
console.log(typeof myCustonVariable)

