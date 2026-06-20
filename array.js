let arr = [10,20,30,true , "aks", 5.9];

console.log(arr);


console.log(arr[4]);

console.log("length is ",arr.length);


//   Push (End Mein Add) ✨✨❗
let arr2 = [10, 20];

arr2.push(30);

console.log("new arr2 is ",arr2);


//  unshift -> start me add karna ✨✨❗

arr2.unshift(15);
console.log("new added in the front",arr2);


//  shift -> start se remove karna ✨✨

arr2.shift();
console.log("new removed in the front",arr2);

arr2.pop();
console.log("remove from end",arr2);



//  includes()  -> check karta hai ki element hai ya nahi 

console.log("checking element in the array")
console.log(arr2.includes(20));
console.log(arr2.includes(30));


//  indexOf()     ->  index check karta hai

console.log("index checking ",arr2.indexOf(20));


//  reverse()       -> reverse the array

arr2.reverse();
console.log(arr2);


// sort
let aks = [45,23,96,10,19,5,7,90,100];
aks.sort((a, b) => a - b);
console.log("sorting",aks);



