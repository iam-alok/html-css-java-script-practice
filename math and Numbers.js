let a = 10;
let b = 432.47934343;

console.log(b.toFixed(2)); // it will only print the no after the . only 2 digit

console.log(b.toPrecision(1));

let n = 432.47934343;

console.log(n.toPrecision(1)); // 4e+2  -> 400 //  kyonki 432 ka round off 400 hoga aur sirf 4 ko show karna hai to
console.log(n.toPrecision(2)); // 4.3e+2 -> 430
console.log(n.toPrecision(3)); // 432
console.log(n.toPrecision(4)); // 432.5
console.log(n.toPrecision(5)); // 432.48

let p = n.toString();

console.log(p);
console.log(typeof p);

// MATH
console.log("Math starts from here ");

console.log(Math.abs(-4));

console.log(Math.PI);

console.log(Math.SQRT2); // predefined

console.log(Math.sqrt(9)); // square root of anything

console.log("ceil", Math.ceil(6.4));

console.log("max", Math.max(45, 23, 9, 6, 100, 6526, 59));

console.log(Math.random()); //  0 - 1  ke beech me sab produce karega

console.log("floor", Math.floor(4.45));

console.log("int no with random", Math.floor(Math.random() * 10));

console.log("random no", Math.floor(Math.random() * 15 + 55));

// otp generation 4 digit

for (let i = 1; i < 100; i++) {

  console.log(Math.floor(Math.random() * 8998) + 1001);
  
}
