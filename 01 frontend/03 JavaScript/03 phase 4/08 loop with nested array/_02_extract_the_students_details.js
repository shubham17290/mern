let student =
  // this is an array , a nested array buddy  : [ [ ]...]
  [
    ["aman", 95],
    ["shradha", 94.4],
    ["karan", 100]
  ];

for (let i = 0; i < student.length; i++) {
  // accessing the array elements on by one :
  for (let j = 0; j < student[i].length; j++) {
    console.log(student[i][j]);
  }
}
