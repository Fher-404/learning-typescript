

// Valores booleanos

let isDone: Boolean = false;
let isReady: boolean = true;

// Valores numéricos (Tanto en decimal, como en entero, hexadecimal, binario y octal)
let numero: number = 23;
let numeroDecimal: number = 23.5;
let numeroHexadecimal: number = 0xff;
let numeroBinario: number = 0b1010;
let numeroOctal: number = 0o744;

// Valores de cadena de texto (con \n para salto de línea \\ para barra invertida y \t para tabulación)
let nombre: string = "Juan Pérez";

// null sirve para representar un valor nulo
let nulo: null = null;
// undefined sirve para representar un valor indefinido
let indefinido: undefined = undefined;
//void se utiliza para funciones que no retornan ningún valor
let vacio: void = undefined;

// Valores de tipo any (puede contener cualquier tipo de dato)
let cualquierValor: any = 5;
cualquierValor = "Ahora soy una cadena de texto";
cualquierValor = true;



//arrays
let listaNumeros: number[] = [1, 2, 3, 4, 5];
let listaCadenas: Array<string> = ["uno", "dos", "tres"];
let listaMixta: any[] = [1, "dos", true, 4.5];

//tuplas (a las tuplas se les debe asignar el tipo de dato y nombre de cada posición)
let tupla: [nombre: string, edad : number];
tupla = ["Hola", 42];









