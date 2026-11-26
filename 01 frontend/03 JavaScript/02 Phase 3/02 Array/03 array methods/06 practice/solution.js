let months = ["january", "july", "march", "august"];

// splice(startIndex, deleteCount, item1, item2, ...)
months.splice(0, 2, "july", "june");

console.log(months);
// Output: ['july', 'june', 'march', 'august']

// wait 01
let _months = ["january", "july", "march", "august"];

months.splice(0, 1); // Removes 'january' -> ['july', 'march', 'august']
months.splice(1, 0, "june"); // Inserts 'june' at index 1 -> ['july', 'june', 'march', 'august']
