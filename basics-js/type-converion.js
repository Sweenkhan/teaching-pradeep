let age = "23"
let name = "pradeep"


//------------------------------type conversion ------------------------------

//A. number conversion
let stringTONumber = Number(name)


console.log(Number("23"))          //number
console.log(Number("23abc"))       //NaN
console.log(Number(false))         // 0 or 1


//B.string conversion
console.log(String(23))            //"23"
console.log(typeof String(true))   //"true"


//C. boolean conversion
console.log(Boolean("true"))



let firstName ;
let address = null                 //typeof object
let array = []                     //typeof object


console.log(typeof firstName, typeof address, typeof array)



 