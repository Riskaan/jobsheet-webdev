const { log } = require("console")
const fs=require("fs")

const teks=fs.readFileSync("data.json")
const data=JSON.parse(teks)

console.log("data awal: ",data);

// data.push({id:4, Nama:"jeremy", usia:28})

// fs.writeFileSync("data.json", JSON.stringify(data, null, 2))
// data.pop()
// fs.writeFileSync("data.json", JSON.stringify(data,null,2))


data.push({id:4, Nama:"jeremy", usia:28})

fs.writeFileSync("data.json", JSON.stringify(data, null, 2))
console.log(data);