//Q1
let Q1="123"
console.log(Number(Q1)+7)
//Q2
let Q2=0
if(!Q2){
    console.log("invalid")
}
//Q3
for(let number=1;number<=10;number++){
    if(number%2==0){
        console.log(number)
    }
}
//Q4
 let array=[1,2,3,4,5]
 array.filter((number)=>{
     if(number%2==0){
        console.log(number)
     }
 })
//Q5
 function Array(array1,array2){
 return [...array1,...array2]
 }
 console.log(Array([1,2,3],[4,5,6]))
//Q6
let day=2
switch(day){
    case 1:
        console.log("Sunday")
        break;
    case 2:
        console.log("Monday")
        break;


        default:
            console.log("Invalid day")
}
//Q7
function getLengths(arr) {
  return arr.map(str => str.length);
}
console.log(getLengths(["a","ab","abc"]))   

//Q8
function divisible({num=15}){
    if(num%3==0 && num%5==0){
        console.log("divisible by 3 and 5")
    }
}
divisible(15)

//Q9
let x=(num)=>{
    return num**2
}
console.log(x(5))

//Q10
function obj({name ,age}){
    console.log(` ${name} is ${age} years old.`)
}
obj({name:"John",age:30})

//Q11
function PlusNumber(...parameters){
    let startValue=0
    for(let start=0;start<parameters.length;start++){
        startValue+=parameters[start]
    }
    return startValue
}
console.log(PlusNumber(1,2,3,4,5))

//Q12
setInterval(function(){
    console.log("Hello, World!")
},3000)

//Q13
function Maximum(arr){
    return Math.max(...arr)
}
console.log(Maximum([1,2,3,4,5]))

//Q14
function Getobject(Obj){
    return Object.keys(Obj)
}
const Obj = { name: "John", age: 30, city: "New York" };

console.log(Getobject(Obj))

//Q15
function letters(str){
    return str.split(" ")
}
console.log(letters("The quick brown fox"))



//Essay
//Q1: for Each:Array method, Works only on arrays. for ..of: Loop statement, Works on iterable objects like arrays, strings, maps, sets, etc. for Each is used to execute a provided function once for each array element, while for ..of is used to iterate over the values of an iterable object. for Each does not support breaking out of the loop, while for ..of allows the use of break and continue statements.
//Q2:Hoisting:JavaScript moves declarations to the top of their scope before execution. Temporal Dead Zone (TDZ):A period between the start of a block and the point where a variable is declared, during which the variable cannot be accessed. Hoisting allows functions and variables to be used before they are declared, while TDZ prevents access to variables before their declaration, leading to a ReferenceError if accessed.
//Q3:==: Compares values for equality after performing type coercion if necessary. ===: Compares values for strict equality without performing type coercion. == allows for type conversion, while === requires both value and type to be the same for a true comparison. For example, 5 == "5" is true, but 5 === "5" is false.
//Q4:try contains code that may throw an error.catch handles the error.
//Q5:Type Conversion (Explicit):Manually converting one type to another. Type Coercion (Implicit):JavaScript automatically converts types.
