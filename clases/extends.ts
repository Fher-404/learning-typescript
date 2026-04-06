( () => {

    class Avenger{
        constructor(
            public name: string,
            public realName: string,
        ){
            console.log("Constructor Avenger llamado")
        }
        protected getFullName(){
            return `${this.name} ${this.realName}`
        }
        
        
        }

    class xmen extends Avenger {
        constructor(
            name: string,
            realName: string,
            public isMutant:boolean // a los nuevos argumento si hay que establecer su nivel de acceso
        ){
            super(name, realName)
            console.log('Constructor Xmen llamado')
        }
        getFullNamedesdeXmen(){
            console.log(super.getFullName())
        }

        get fullName(){
            return `${this.name} - ${this.realName}`
        }

        set fullName(name: string){
            this.name = name;
        }

    }

    const wolverine = new xmen("Wolv", "Logan", true)
    console.log(wolverine.fullName)
})


//Protected solo funciona dentro de la clase o clases que extiendan de la clase
//Private
