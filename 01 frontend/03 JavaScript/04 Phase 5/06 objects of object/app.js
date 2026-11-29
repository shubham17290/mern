// 1. Defining the object of objects
const classInfo = {
  aman: {
    grade: "A+",
    city: "Delhi"
  },
  shradha: {
    grade: "A",
    city: "Pune"
  },
  karan: {
    grade: "O",
    city: "Mumbai"
  }
};

// 2. Printing the entire object
console.log(classInfo);

// 3. Accessing nested properties (Dot Notation)
console.log("Aman's grade is:", classInfo.aman.grade);
// Output: Aman's grade is: A+

// 4. Accessing nested properties (Bracket Notation)
console.log("Shradha's city is:", classInfo["shradha"]["city"]);
// Output: Shradha's city is: Pune

// 5. Updating a nested property
classInfo.karan.grade = "A+";
console.log("Karan's updated info:", classInfo.karan);
// Output: { grade: 'A+', city: 'Mumbai' }

// 6. Adding a new nested object
classInfo.smriti = {
  grade: "B+",
  city: "Bangalore"
};
console.log("Final class info:", classInfo);
