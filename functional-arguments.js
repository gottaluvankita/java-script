function sum(a, b) {
    return a + b;
}

function doOperation(a, b, op) {
    return op(a, b);
}  
const result = doOperation(5, 10, sum);
console.log(result);
//function arguments means passing functions as arguments to other functions