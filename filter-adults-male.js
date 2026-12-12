function filterAdultsMale(users) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].age >= 18 && users[i].gender === "male") {
            return users[i];
        }
    }
}

const users=[ {
    name:"ankit",
    age:19,
    gender:"male"

},{
    name:"ankita",
    age:20,
    gender:"female"
}]
console.log(filterAdultsMale(users) );
