function formatName(firstName, lastName) {
    let trimmedFirstName = firstName.trim();
    let trimmedLastName = lastName.trim();
    let formattedFirstName = trimmedFirstName.charAt(0).toUpperCase() + trimmedFirstName.slice(1);
    return `${trimmedLastName.toUpperCase()}, ${formattedFirstName}`;
}

console.log(formatName(' jephthah ', '  jolaoso'));