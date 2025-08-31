console.log("This is Console messege in JavaScript!");
console.error("This is an Error!");
console.warn("Warning messege!");
console.info("Information messege!");
console.debug("Debugging Details....!");

//OBJECT:
const students= [
  {sname: "Priya", grade: "A"},
  {sname: "Riya", grade: "B"},
];
console.table(students);

console.group("Groups Logs");
console.log("Messege-1");
console.log("Messege-2");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Messege inside collapsed group");
console.groupEnd();

let isAdult= false;
console.assert(isAdult, "This person is not an adult!!"); 