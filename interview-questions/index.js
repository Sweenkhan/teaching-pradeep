//Note: javascript defination
// javascript is a high level interpreted programming language primarly used to create dynamic and interactive 
// content on website . it is one of the core tech of the web, alongside HTML and css..
// runs on: BOTH clientside (browser) and server side (via Node.js)
//- Use cases: DOM manipulation, form validation, animations, API calls, single-page applications, real-time apps







// 1. data types in javascript

//primitve data type: 7
//not-primitve data type: 3


//2. diffrence between null and undefined:
//null : intenional absence of value
//undefined: variable declared but not assigne value.


//3. Hoisting:
// javaScript moves variable and function declration to the top of their scope before execution.
//only declartion are hoisted, not initializations
// console.log(name)
// var name

 
console.log(sum(4, 5))
function sum(a, b){
    return a + b
}


//4. Closure:
// a function that remembers variable from its outer scope even after the outer function has finished exexuting

function outer(){
    let count  = 0
    return function inner(){
        count++
        return count
    }
}

// let data = outer()
// console.log(data())
// console.log(data())
// console.log(data())



//5. what is a callback
// A function passed into another fucntion as an argument and executed later.
setTimeout(() => {
    console.log("yes its working")
}, 2000)



//6. what is callBack hell.
// callback hell is a setutaion, where deeply nested function are used. its hard to read , understand , maintain.
// its typically often used for asynchronous task.

login(() => {
    fetchData(() => {
       updateUI(() => {
        sendEmail(() => {
            console.log("all taks has been completed")
        })
       })
    })
})



//7. what is a promise in javascipt?
// a promise is an object, eventualy hold your completion taks result(or failure) of your asynchronous operation.
// a promise has three state:-          pending, fullfilled, reject

fetch("http://randomuser.me")
.then((res) => {
  return res.json()
})
.then((res) => {
   console.log(res)
})
.catch((err) => {
  console.log(err.message)
})


//8. deffrence between synchronous and asynchronous prgramming?
//synchronous programming (blocking code)                           aynchronous programming(non-blocking code)
//first task complete only then next task will start                it will not block your code. let to start next task

// console.log("one")  ,                                               console.log("one") 

//                                                                     setTimeout(() => {
//                                                                         console.log("two")
//                                                                     }, 0)

//                                                                     console.log("three")

// for(let i = 0; i < 10; i++){                                                          
//     console.log(i)
// }

// console.log("two")



//9.  what is event loop in javascirpt?
//handles asynchronous callback by placing them in queue and exexuting them after the curret call stack is clear.


//10. let array = [2, 5, 7, 89, 75, 00]



//11. how to select an elemnt in js.
//querySelector , qyerySelecterAll, getELementById


//12. for creating element in javascript
//document.createElement


//13nodeList is a kind of array, but not array. you can use forEach method for applying operationb


// 14. var, let, const:
// - var: function-scoped, hoisted
// - let: block-scoped, not hoisted
// - const: block-scoped, cannot be reassigned



//16. Scope and closure.
// scope defines where vairable are accessible.
// closures allow inner function to access outer function vairalble

let name = "sween"
if(true){
    let age = 23
    //you can only access here
}



//17 loops 
// loops in js are essential for running the same block of code multiple times- iteration over array, proccessing data, applying actions .
// for loop, for in, for of, while, do-while, forEach

let profile = {name: "chanchal", age: 22, gender: "female"}
let names = ["chanchal", "kanha", "sagar"]

for(let key in profile){
    console.log(key)
    console.log(profile[key])
}

for(let name of names){
    console.log(name)
}