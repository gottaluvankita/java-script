//greeting fuction

function greet(yourname) {
    return "Hello " + yourname;
}

let ans= greet("ankita");
console.log(ans);

//vote fuction

function vote(age) {
    if (age >= 18) {
        return "You are eligible to vote";
    } else {
        return "You are not eligible to vote";
    }
}
console.log(vote(20));