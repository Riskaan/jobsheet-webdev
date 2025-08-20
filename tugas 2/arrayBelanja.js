let modal=120000;

let Belanjaan=[
    {nama : "new balance NB530", harga: 3900000},
    {nama : "nike vomero 5", harga: 3500000},
    {nama : "adidas samba", harga: 1800000},
    {nama : "onitsuka tiger mexico", harga: 4200000},
]

let no=1
let totalHarga=0;
for (let i=0; i < Belanjaan.length; i++) {
    console.log(no+"." +Belanjaan[i].nama+" - Rp. "+ Belanjaan[i].harga.toLocaleString("id-ID"));
    no++;

    totalHarga+= Belanjaan[i].harga;
}

console.log("total belanjaan= Rp. " + totalHarga.toLocaleString("id-ID"));

if (totalHarga<50000) {
    let diskon=totalharga*0/100;
    let setelahDiskon=totalHarga-diskon;

    console.log("diskon: 0%");
    console.log("total setelah diskon: Rp. " + setelahDiskon.toLocaleString("id-ID"));
} else if (totalHarga>=250000 &&  totalharga<500000) {
    let diskon=totalHarga*5/100;
    let setelahDiskon=totalHarga-diskon;

    console.log("diskon: 5%");
    console.log("total setelah diskon: Rp. " + setelahDiskon.toLocaleString("id-ID"));
} else if (totalHarga>=500000 && totalHarga<800000) {
    let diskon=totalHarga*10/100;
    let setelahDiskon=totalHarga-diskon;

    console.log("diskon: 10%");
    console.log("total setelah diskon: Rp. " + setelahDiskon.toLocaleString("id-ID"));
}else{
    let diskon=totalHarga *15/100;
    let setekahDiskon=totalHarga-diskon;
    onsole.log("diskon: 15%");
    console.log("total setelah diskon: Rp. " + setelahDiskon.toLocaleString("id-ID"));
}

let diskon=totalHarga<250000?0: totalharga500000?5:totalHarga<80000?10;15
let setelahDiskon=totalHarga-(totalHarga*diskon/1000)

console.log("diskon: "+diskon +"%");
console.log("total setelah diskon: Rp. " + setelahDiskon.toLocaleString("id-ID"));

console.log("pembayaran: Rp."+modal.toLocaleString("id-ID"));

let kembalian=modal-setelahDiskon:
console.log("kembalian: Rp. " + kembalian.toLocaleString("id-ID"));