// A regular equality check == has a problem.
// It cannot differentiate 0 from false:
alert(0 == false);
alert('' == false);

// A strict equality operator === checks the equality without type conversion.
console.log(alert( 0 === false)); // false
alert( 0 !== false ); // true


alert( null === undefined ); // false
alert( null == undefined ); // true

// an equality check == and comparisons > < >= <= work differently.
// Comparisons convert null to a number, treating it as 0
alert( null > 0 );  // (1) false
alert( null == 0 ); // (2) false
alert( null >= 0 ); // (3) true

alert(null == "\n0\n");  // false, null only == undefined
alert(null === +"\n0\n") // false