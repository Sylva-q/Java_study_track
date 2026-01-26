function add7(num) {
    return num + 7;
}

console.log(add7(10))

function multiply(a, b) {
    return a * b
}

console.log(multiply(3, 2))


function capitalize(str) {
    first_letter = str.charAt(0).toUpperCase();
    result = first_letter.concat(str.substring(1).toLowerCase());
    return result;
}

console.log(capitalize("abcd"));
console.log(capitalize("ABCD"));
console.log(capitalize("aBcD"));

function lastLetter(txt) {
    length = txt.length;
    last_letter = txt.charAt(length - 1);
    return last_letter;
}

console.log(lastLetter("abcd"));