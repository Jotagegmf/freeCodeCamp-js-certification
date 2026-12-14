/*
JAVASCRIPT ARRAYS
1. Key characteristics
2. Adding and removing elements (and performance)
3. One-dimensional vs two-dimensional arrays
4. Array destructuring
*/

// =====================================================
// 1. KEY CHARACTERISTICS


/*
An array is an ordered collection of values, where each value
is identified by its position (index).

Syntax:
  let nameArr = [value0, value1, value2];
*/

const fruits = ["apple", "banana", "mango"];
console.log(fruits); // [ 'apple', 'banana', 'mango' ]


//Zero-indexed
/*
The first element is at index 0, not 1.
Why? Think of the index as an OFFSET: "how many positions do I have
to move from the start?" For the first element, the answer is zero.

This convention comes from languages like C, where the index is used
to calculate a memory address (start + index * size).
JavaScript kept the same convention.

  value:   "apple"   "banana"   "mango"
  index:      0          1         2
*/

//Accessing elements

console.log(fruits[0]); // apple
console.log(fruits[1]); // banana
console.log(fruits[fruits.length - 1]); // mango (last element)
console.log(fruits.at(-1)); // mango (shorter way to get the last one)

// The same syntax lets you replace a value
fruits[1] = "kiwi";
console.log(fruits); // [ 'apple', 'kiwi', 'mango' ]


//1.3 The length property
console.log(fruits.length); // 3

// The last index is always length - 1.
// length can also be changed: making it smaller cuts the array
const numbers = [10, 20, 30, 40];
numbers.length = 2;
console.log(numbers); // [ 10, 20 ]

//1.4 Arrays are dynamic (even with const)

const colors = ["red"];
colors.push("blue"); // grows
colors[0] = "green"; // changes
console.log(colors); // [ 'green', 'blue' ]

// colors = ["black"]; // TypeError: Assignment to constant variable.

/*
Why does this work?
const does NOT make the value immutable. It only stops the variable
from being reassigned.

An array is an object, and the variable holds a REFERENCE to it:

  colors  ───►  [ "green", "blue" ]
  (the arrow is fixed)   (the content can change)
*/

// Consequence: "=" does not copy an array, both names point to the same one
const sameColors = colors;
sameColors.push("yellow");
console.log(colors); // [ 'green', 'blue', 'yellow' ]

// To make a (shallow) copy, use the spread operator
const colorsCopy = [...colors];
colorsCopy.push("pink");
console.log(colors.length); // 3
console.log(colorsCopy.length); // 4


//1.5 Accessing an index that doesn't exist
const animals = ["dog", "cat"];
console.log(animals[2]); // undefined
console.log(animals[10]); // undefined
console.log(animals[-1]); // undefined ([] does not accept negative positions)

// =====================================================
// 2. ADDING AND REMOVING ELEMENTS


/*
  Method      Where        Action     Returns
  push()      end          adds       the new length
  pop()       end          removes    the removed element
  unshift()   beginning    adds       the new length
  shift()     beginning    removes    the removed element

All four modify the original array.
*/

const queue = ["Bia", "Caio"];

const lengthAfterPush = queue.push("Duda");
console.log(queue); // [ 'Bia', 'Caio', 'Duda' ]
console.log(lengthAfterPush); // 3

const removedLast = queue.pop();
console.log(removedLast); // Duda
console.log(queue); // [ 'Bia', 'Caio' ]

const lengthAfterUnshift = queue.unshift("Ana");
console.log(queue); // [ 'Ana', 'Bia', 'Caio' ]
console.log(lengthAfterUnshift); // 3

const removedFirst = queue.shift();
console.log(removedFirst); // Ana
console.log(queue); // [ 'Bia', 'Caio' ]

// push() and unshift() can add several elements at once
queue.push("Edu", "Fabi");
queue.unshift("Gabi", "Hugo");
console.log(queue); // [ 'Gabi', 'Hugo', 'Bia', 'Caio', 'Edu', 'Fabi' ]
// pop() and shift() remove only ONE element per call.


//2.1 Performance: beginning and middle 

/*
Adding at the BEGINNING forces every element to change its index:

  before:            A(0)  B(1)  C(2)
  unshift("X"):  X(0)  A(1)  B(2)  C(3)   <- A, B and C were all reindexed

The same happens with shift(), and with insertions or removals in
the middle. The bigger the array, the more work: O(n).

push() and pop() don't move the other elements: O(1) (amortized).

For small arrays you won't notice. For large arrays, or inside loops,
prefer working at the end.
*/

// Inserting and removing in the middle: splice(start, deleteCount, ...items)
const letters = ["a", "b", "d", "e"];

letters.splice(2, 0, "c"); // at index 2, remove 0, insert "c"
console.log(letters); // [ 'a', 'b', 'c', 'd', 'e' ]  ("d" and "e" moved right)

letters.splice(1, 1); // at index 1, remove 1 element
console.log(letters); // [ 'a', 'c', 'd', 'e' ]  (everything after moved left)


// =====================================================
// 3. ONE-DIMENSIONAL VS TWO-DIMENSIONAL ARRAYS

/*
A one-dimensional array is like a single row: one index is enough.

A two-dimensional array is like a grid of lockers, with rows and
columns. In JavaScript it is simply an array of arrays, so you need
two indexes: array[row][column].
*/

// 1D
const weekDays = ["Mon", "Tue", "Wed"];
console.log(weekDays[1]); // Tue

// 2D
const lockers = [
  // col 0  col 1  col 2
  ["A1", "A2", "A3"], // row 0
  ["B1", "B2", "B3"], // row 1
  ["C1", "C2", "C3"], // row 2
];

console.log(lockers[0][0]); // A1
console.log(lockers[1][2]); // B3 (row 1, column 2)
console.log(lockers[2]); // [ 'C1', 'C2', 'C3' ] (a whole row)

console.log(lockers.length); // 3 (number of rows)
console.log(lockers[0].length); // 3 (columns in the first row)

lockers[1][1] = "EMPTY";
console.log(lockers[1]); // [ 'B1', 'EMPTY', 'B3' ]

// Visiting every element: one loop for rows, another for columns
for (let row = 0; row < lockers.length; row++) {
  for (let col = 0; col < lockers[row].length; col++) {
    console.log(`lockers[${row}][${col}] = ${lockers[row][col]}`);
  }
}

// =====================================================
// 4. ARRAY DESTRUCTURING

/*
Destructuring is a syntax that "unpacks" values from an array into
separate variables, based on their POSITION.
It does not modify the original array.
*/

const rgb = [255, 128, 0];

// Without destructuring:
//   const red = rgb[0];
//   const green = rgb[1];
//   const blue = rgb[2];

// With destructuring:
const [red, green, blue] = rgb;
console.log(red, green, blue); // 255 128 0

//4.1 Skipping elements 
const [gold, , bronze] = ["Ana", "Bia", "Caio"];
console.log(gold, bronze); // Ana Caio

//4.2 Default values
// The default is used only when the value is undefined
const [host, port = 3000] = ["localhost"];
console.log(host, port); // localhost 3000

// With no value and no default, you get undefined
const [x, y] = [10];
console.log(x, y); // 10 undefined


// 4.3 Rest syntax (...)
// Collects the remaining elements into a new array (must come last)
const [winner, ...others] = ["Ana", "Bia", "Caio", "Duda"];
console.log(winner); // Ana
console.log(others); // [ 'Bia', 'Caio', 'Duda' ]


//4.4 Swapping variables 

let a = 1;
let b = 2;
[a, b] = [b, a]; // no temporary variable needed
console.log(a, b); // 2 1


//4.5 Destructuring a 2D array

const [[topLeft], [, center]] = lockers;
console.log(topLeft, center); // A1 EMPTY