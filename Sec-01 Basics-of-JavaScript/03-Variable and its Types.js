/**
 * 
 * 
 * Features             |          var          |           let            |           const
 * Scope                |        Function       |          Block           |           Block 
 * Reassignable         |          Yes          |           Yes            |            No
 * Redeclaration        |          Yes          |           Yes            |            No
 * Hoisting             |         Yes(NI)       |          Yes(NI)         |          No(NI)
 *
 * 
 * NI-->Not Initialized
 * 
 * 
 * For let and const --- selecting is allowed  but uninitialized means it lead to temporal dead zone.
 * 
 */

//Automatically:
 x= 10;
 y= 20;
 console.log(x);
 console.log(y);

 //var:
 var a1= 35;
 var a2= 45;
 console.log(a1);
console.log(a2);
 //let:
 let name1= "Riya";
 let age= 18;
console.log(name1);
console.log(age);

//:
const a= 7.30;
API_KEY= "jhascg123jsagyn";
console.log(a);
console.log(API_KEY);

/**
 * Most frequently used variable in javascript is const.
 */