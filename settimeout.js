function timeout() {
    console.log('heyyy');
}

console.log ("before timeout");
setTimeout(timeout, 1000);
console.log ("after timeout");

let c =0
//2-3 sec (cpu intensive operation)
for (let i = 0; i < 1000000000; i++) {
    c += i;
}  
console.log("expensive operation done");

//5000 milliseconds = 5 seconds 