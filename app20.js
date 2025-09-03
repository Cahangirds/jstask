//ededin reqemlerinin hasili
let z =Number(prompt("ededi daxil edin"));
let hasil=1;
while (z>0) {
    hasil=hasil * (z%10);
    z = Math.floor(z/ 10);
    
}
console.log(hasil);
