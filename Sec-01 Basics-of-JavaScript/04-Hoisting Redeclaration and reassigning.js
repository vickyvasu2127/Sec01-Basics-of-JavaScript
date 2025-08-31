/**
 * Why use or avoid var?
 * var is considered less safe than let or const due
 * to its function scope and re-declaration ability.
 * 
 */

//Re-declaration and Re-assigning:
var data;//declaration
data= "Riya";//assigning
data= "Priya";//reassigning
console.log(data);

let a;//declaration
a= 21;
a= 20;//assigning
console.log(a);

const PI= 3.14;

console.log(name1);
var name1;
console.log(name1);

let name2= "Alan";
console.log(name2);

const PI1= 3.14;

//Function scope and Block scope:
/**
 * Function Scope:
 * Syntax:
 * function function_name(){
 *         statement;
 * }
 * function_name(); --> function call
 * -------------------------------------------------------
 * Block Scope:
 * Syntax:
 * function Function_name(){
 *      if(condition){
 *            statement; --> Block scope
 *      }
 * }
 * function_name(); --> function call
 * 
 */


//Hoisting with function(Example):
greet();
function greet(){
    console.log("Hellow!!");
}

//Hoisting with functional exoressions:
//sayHello();
var sayHello= function(){
    console.log("Function Expression");
}

//Real-Time example for hoisting:
function processData(){
    if(true){
        console.log(data);//undefined
        var data= "Data Loaded";
        console.log(data);//data loaded
    }
}
processData();

//Re-Declaration with Function Scope:
function test(){
    var data1= 25;//declaration
    var data1= 26;//Allowed
    console.log(data1);//35 --> Output verified
}
test();

//Re-Declaration in Different Scope:
var num1= 10;
{
    var num1= 20;
    console.log(num1);//Output: 20
}
console.log(num1);//Output: 10

//Reassigning in array using const
const arr= [1,2,3];
arr[0]= 10;
console.log(arr);//Output: [10,2,3]

//Reassigning properties in const objects:
const obj= {name:"Riya",age:"18"};
obj.age= 20;
console.log(obj);

//Reassigning in Loops:
let sum= 0;
for(i=1;i<=5;i++){
    sum+=i;//Reaasign sum in eah iteration
}
console.log(sum);//Output: 15