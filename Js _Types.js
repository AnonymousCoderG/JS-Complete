/*
we have total 7 premitive types 
javascript has following types 
 1. undefined - missing value 
 2. null - intentional absence
 3. number - 64 bit float (int and float) NAN - not a number 
 4. boolean - true or false
 5. bigint - big no like 123n
 6. string - text
 7. symbol - unique identifiers



 non premitive 
 object - maps , arrays , functions (functions are callable objects)
 typeof 1 //number
 typeof "hi" //string
 typeof null - object 

 Truthy / Falsy: Values treated as false in conditionals:

Falsy: false, 0, "" (empty string), null, undefined, NaN

Everything else is truthy (including "0", [], {}).



*/


typeof 1;
typeof "";  //false 
typeof [];
typeof 0;  //false
typeof NaN;
typeof null; //false
typeof function(){} ;


//variables , scope , hoisting  

/*
declarations 
var = function scoped , hoisted 
let = block scoped , not re declarable in same block
sonst = block scoped , must be initialized variable binding can’t be reassigned (but objects can be mutated)



//when a function runs js creates an execution call stack 

*/
console.log("1" + 1);