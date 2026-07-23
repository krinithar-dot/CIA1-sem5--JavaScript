let patients = [
    { name: "Rahul", age: 25 },
    { name: "Priya", age: 30 },
    { name: "Amit", age: 15 }
];

patients.push({ name: "Sneha", age: 40 });

let oldest = patients[0];

for (let i = 1; i < patients.length; i++) {
    if (patients[i].age > oldest.age) {
        oldest = patients[i];
    }
}

console.log("Oldest Patient:");
console.log(oldest);