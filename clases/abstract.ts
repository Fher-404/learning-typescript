

(()=> {

    abstract class Mutante{
        constructor(
            public name: string,
            public realName: string
        ){}
    }
    class xmen extends Mutante{
        salvarMundo(){
            return "Salvar Mundo"
        }

    }

    const wolverine = new xmen("wolverine", "logan")
    console.log(wolverine)
    console.log(wolverine.salvarMundo)
    
})