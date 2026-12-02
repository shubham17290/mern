const data = {
  email: "smourya1046@gmail.com",
  password: "123456",
  name: "Sourya"
};
//  creating the new object with the help of spread operator
// and also with some new properties

let dataCopy = {
  ...data,
  id: 123
};

//  coverting the array into the object with the help of spread operator
let _arr = [1, 2, 3, 4, 5];
let _obj = { ..._arr };
console.log(_obj);

let _obj_02 = { ..."hi shubham" };
