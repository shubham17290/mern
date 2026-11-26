let colors = ["red", "yellow", "blue", "orange", "pink", "white"];

console.log(colors); // this will return whole array element

console.log(colors.splice()); // this will return nothing

console.log(colors.splice(4)); // this will return element after index value 4

console.log(colors.splice(0, 1)); // this will return the element that is at the index 0 and exclude the last index value

console.log(colors.splice()); // this will return the current array after doing all of this shit operation

console.log(colors.splice(0, 1, "black", "grey")); // this will return the -> arra index 1 value only and add the element onwords the right indicated position

console.log(colors); // this will return the whole array
