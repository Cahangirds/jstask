//Bolenlerinin hasili
let b = Number(prompt("ededi daxil edin"));
let hasil = 1;
for(let i=1;i<=b;i++){
    if (b%i==0) {
        hasil*=i;
    }
}
console.log("bolenlerin hasili:"+hasil);
