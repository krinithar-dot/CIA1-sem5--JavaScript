function checkPatient(name, age) {
    if (age < 18) {
        return name + " is a Minor";
    } else {
        return name + " is an Adult";
    }
}

console.log(checkPatient("Rahul", 25));