//Ededin bolenlerinin sayi
let n = Number(prompt("Ededi daxil edin: "));
let say=0;
for(let i =1;i<=n;i++){
    if (n%i==0) {
        say++;
    }
}
console.log("bolenlrin sayi: "+say);
