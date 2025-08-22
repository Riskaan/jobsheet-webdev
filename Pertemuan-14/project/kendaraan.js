class kendaraan {
    constructor(merek, tahun) {
        this.merek = merek;
        this.tahun = tahun;
    }

    info () {
        return `Kendaraan: ${thsi.merek}, tahun: ${this.tahun}`;
    }
}

//class turunan 1
class mobil extends kendaraan {
    constructor(merek, tahun, jenis) {
        super(merek, tahun); // memanggil constructor perent
        this.jenis = jenis;
    }

    // Polymorphism
    info() {
        return `Mobil: ${this.merk}, Tahun: ${this.tahun}, Jenis: ${this.jenis}`;
    }
}

//class turunan 2 
class Motor extends Kendaraan {
    constructor(merk, tahun, tipe) {
        super(merk, tahun);
        this.tipe = tipe;
    }

    // Polymorphism (override method info)
    info() {
        return `Motor: ${this.merk}, Tahun: ${this.tahun}, Tipe: ${this.tipe}`;
    }
}

// Contoh Overloading (simulasi dengan parameter opsional)
class Kalkulator {
    tambah(a, b, c) {
        if (c !== undefined) {
            return a + b + c;
        }
        return a + b;
    }
}

// ===============================
// Testing Program
// ===============================

let kendaraan1 = new kendaraan("Generic", 2010);
let mobil1 = new Mobil("Toyota", 2022, "SUV");
let motor1 = new Motor("Honda", 2021, "Matic");


// Tampilkan hasil Inheritance & Polymorphism
console.log(kendaraan1.info());
console.log(mobil1.info());
console.log(motor1.info());


// Tampilkan hasil Overloading
let hitung = new Kalkulator();
console.log("Tambah 2 angka:", hitung.tambah(5, 7));
console.log("Tambah 3 angka:", hitung.tambah(2, 3, 4));