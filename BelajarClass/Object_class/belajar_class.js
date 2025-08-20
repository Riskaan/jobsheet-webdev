class Car {
    constructor(brand){
        this.brand = brand;
    }
}

// var pajero=new Car ("mithsubsi")
// console.log{}

//memberi contoh untuk class
var  pajero = new Car('Mitsubishi');
console.log(pajero.brand); // output: Mitsubishi

//membuat  sebuah Class dengan membuat sebuah variabel.
//Class tersebut boleh diberikan nama atau tidak diberi nama.

var Mobil = class{
    constructor(brand){
        this.brand = brand;
    }
}

var mobil1= class Car2 {
    construtor(brand){
        this.brand = brand;
    }
}

class Car3{
    constructor(brand) {
        this.carname = brand;
    }
    get carname() {
        return this._carname;
    }
    set carname(x) {
        this._carname = x
    }
}

newcar = new Car3 ('Pajero');
newcar.carname = 'Alphard'; //mengubah nilai carname
console.log(newcar.carname); // Output: Alphard
