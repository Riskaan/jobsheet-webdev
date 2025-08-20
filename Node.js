const a=20;
const b=3;

console.log("penjumlahan", a+b)
console.log("pengurangan", a-b)
console.log("perkalian", a*b)
console.log("pembagian", a/b)
console.log("sisa bagi", a%b)
console.log("pangkat", a**b)

console.log("------------------");
console.log("operator assignment");
console.log("------------------");

let x=10

console.log("x+=2",x+=2) //x=x=2; x=10+2
console.log("x+=2",x-=2)
console.log("x+=2",x/=2)
console.log("x+=2",x*=2)
console.log("x+=2",x%=2)
console.log("x+=2",x**=2)


const nilai = 85
const lulus = nilai >= 75
const hadir = true

//AND
if (lulus && hadir) {
    console.log ("Siswa lulus dan hadir");  
}
//OR
if (lulus || hadir) {
    console.log ("siswa dianggap hdadir"); 
}
//NOT
console.log("tidak hadir", !hadir);