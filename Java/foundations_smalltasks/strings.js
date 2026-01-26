const string = "The revolution will not be televised.";
console.log(string);

/* Embedding Javascripts */
const name = "John";
const greeting = `Hello, ${name}`;  /* ${var} only works inside `` */
console.log(greeting);

const one = 'Hello, ';
const two = 'how are you?';
const joined = `${one}${two}`;
console.log(joined)

/* Concatenation in context */
const button = document.querySelector('button');

function greet() {
    const name = prompt("What is your name?");
/*Here, we are using the window.prompt() function, 
which prompts the user to answer a question via a popup dialog box
and then stores the text they enter inside a given variable
— in this case name. We then display a string that inserts the name into a generic greeting message.*/
    const greeting = document.querySelector('#greeting');
    greeting.textContent = `Hello ${name}, nice to see you!`;
}

button.addEventListener('click', greet);


/* Concatenation using '+' */
const greeting2 = "Hello";
const name2 = "Bob";
console.log(greeting2 + ", " + name2); // "Hello, Bob"

/* template literals give more readable codes, although it's not needed when str in variable */
const greeting3 = "Howdy";
const name3 = "Ramesh";
console.log(`${greeting3}, ${name3}`); // "Howdy, Ramesh"u7jA<99999I