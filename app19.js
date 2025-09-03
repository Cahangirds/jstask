//ededin reqemlerinin cemi
let x =Number(prompt("ededi daxil edin"));
let cem =0;
while (x>0) {
    cem = cem + (x%10);
    x = Math.floor(x / 10);
    
}
console.log(cem);
