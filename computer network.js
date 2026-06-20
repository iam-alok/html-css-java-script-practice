const prompt = require("prompt-sync")();

let ip = prompt("Enter IP Address: ");
let mask = prompt("Enter Subnet Mask: ");

let ipArr = ip.split(".");
let maskArr = mask.split(".");

let networkId = [];

for (let i = 0; i < 4; i++) {
    networkId.push(Number(ipArr[i]) & Number(maskArr[i]));
}

console.log("Network ID =", networkId.join("."));