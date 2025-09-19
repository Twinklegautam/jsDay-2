const score = 400
console.log(score);

const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length);

console.log(balance.toFixed(2));


const newNumber=1455.776
console.log(newNumber.toPrecision(4));

//valueOF

const numObj =new Number(40);
console.log(typeof numObj);

const num = numObj.valueOf();
console.log(num);

console.log(typeof num);



//+++++++++++++++++++++++++   math   ++++++++++++++++++++++++


console.log(Math.E);
console.log(Math.abs(-23));
//floor()
console.log(Math.floor(5.8));
//ceil()
console.log(Math.ceil(5.1));

console.log(Math.round(5.4));           //round()
console.log(Math.sqrt(25));              //sqrt()
console.log(Math.min(2,1,4,5,9));        //min()
console.log(Math.max(2,1,4,5,9));        //max()
console.log(Math.pow(7,3));              //pow()
console.log(Math.trunc(12.67));          //trunc()

console.log((Math.random()*10) +1);
console.log(Math.floor(Math.random()*10) +1); //for avoiding floating value use Math.floor()

const min=12
const max=20

console.log(Math.floor(Math.random()*(max-min+1)) +min);