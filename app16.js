//Ededin bolenlerinin cemi 

let a =Number(prompt("Ededi daxil edin: "));
let cem = 0;
for(let i=1;i<=a;i++){
    if(a%i==0){
        cem+=i;
    }
}
console.log("bolenlerinin cemi: " +cem);

