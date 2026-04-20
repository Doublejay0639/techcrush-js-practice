const myProfile = {
    name: "Jolaoso Jephthah",
    age: 22,
    country: "Nigeria",
    hobby: "writing Codes"
}

function displayProfile(person) {
    return `Hi, I'm ${person.name}, I'm a ${person.age} years old student living in ${person.country} and I love ${person.hobby}`;
}

console.log(displayProfile(myProfile));