let a ="alok"

console.log(a);  

const b= `hi this 
is the new
method to write the 
string 
in many lines`

console.log(b)

const c = 18

const str =`mY Birthday is on ${c}`  // to put the value in this string 

console.log(str)

console.log(str.toUpperCase());

console.log(str.toLowerCase());

console.log("index of",str.indexOf('is'));

console.log(str.includes('Bir'))


// Slice

console.log("slice",str.slice(3,7));

// substring   


console.log(str.substring(4));

let j="anuj"
let k="mishra"
let m=j+k
console.log(m);

let strr = "alok kumar sahu" // yaha par string change nahi ho rhi hai , string is immutable

console.log(strr.replace("alok","SHUBHAM"))

let str2 = "     alok     kumar    "
console.log(str2.trim());


//split 

const name ="rahul,aman,vivek,durga,shubham,pradeep,vikas"
console.log(name.split(","));   // array me split kar dega sabhi ko 