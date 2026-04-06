


interface Client {
    name: string;
    age?: number;
    address: address
    getFullAddress (id: string):void
}

interface address {
        id: number,
        zip: string,
        city: string,
}

const client = {
    name: 'Fernando',
    age: 22,
    address: {
        id: 125,
        zip: "KY2",
        city: "Cabimas"
    }
}


const client1: Client = {
    name: 'Jaime',
    age: 39,
    address: {
        id: 125,
        zip: "KY2",
        city: "Cabimas"
    }
}





