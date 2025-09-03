// name= "sween"

//hoisting in javascript:      you can access the code before initializing that is hoisting
//note: var vairable name can hoisted, fuction declaration along with code can get hoisted


name = "pardeep"
console.log(name)

var name ;



greet()

function greet(){
    var mobile= 598959995                  //its in functional scope. you cant access outside of this fucntional scope
    console.log("welcome to our website first")  
}




//----------------------scope--------------------------
let fullName = "pradeep pareek"                  //global scope


if(true){
    var age = 24                                //local scope
   console.log("welcome to our website second")
}





console.log(age)
