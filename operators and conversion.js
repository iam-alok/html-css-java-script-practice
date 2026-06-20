
// This is type conversion

let a ="10";        
console.log(a);

let b = Number(a);
console.log(typeof b);

let x=10;
let y="10";

console.log(x===y);


//  Float no problems

let m=0.2
let n=0.1
let p= m+n
console.log("float",p) // it will give something  0.30000000000000004

let q="0.2"
let r="0.1"

let s = Number(q) + Number(r);

console.log(s.toFixed(1));    // fixed batayega 


console.log("compare",10>true); // pahle no me convert hoga true= 1 which is 10>1

console.log(null>="");  // pahle no me convert hoga 

// Loop

let i=0;

do{
    console.log(i)
    i++;
}
while(i<10)



// while(i<10){
//     console.log(i);
//     i++ ;
// }


// &  || and   or  operator 

let t=-10
let u=20 // always print the second value if true

// if 1st value is false to  first value RETURN hoga 



let v=t&&u;
console.log(v)

console.log(0 && 20);      // 0
console.log(-10 && 20);    // 20
console.log("hi" && 50);   // 50
console.log(null && 50);   // null
