// Crear interfaces

// Cree una interfaz para validar el auto (el valor enviado por parametro)

interface auto {
encender: boolean,
velocidadMaxima: number,
acelerar: ()=>void
}

const conducirBatimovil = ( auto: auto ):void => {
  auto.encender = true;
  auto.velocidadMaxima = 100;
  auto.acelerar();
}

const batimovil: auto = {
  encender:false,
  velocidadMaxima:0,
  acelerar(){
    console.log("...... gogogo!!!");
  }
}

// Cree una interfaz con que permita utilzar el siguiente objeto
// utilizando propiedades opcionales
interface guason {
  reir: boolean,
  comer: boolean,
  llorar: boolean,
  accion?: ()=>void
}

const guason: guason = {
  reir: true,
  comer:true,
  llorar:false
}

const reir = ( guason:guason ):void => {
  if( guason.reir ){
    console.log("JAJAJAJA");
  }
}


// Cree una interfaz para la siguiente funcion
interface funcion {
  (ciudadanos:string[]): number
}
const ciudadGotica: funcion = ( ciudadanos:string[] ):number => {
  return ciudadanos.length;
}

// Cree una interfaz que obligue crear una clase
// con las siguientes propiedades y metodos
interface human {
  nombre: string;
  edad: number;
  sexo: string;
  estadoCivil: string;
  imprimirBio: ()=>void
}


/*
  propiedades:
    - nombre
    - edad
    - sexo
    - estadoCivil
    - imprimirBio(): void // en consola una breve descripcion.
*/
class Persona implements human {
  public nombre = "Fernando"
  public edad = 22
  public sexo = "masculino";
  public estadoCivil = "casado";
  public imprimirBio() {
    
  };
};