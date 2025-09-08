// you will get all the keys from object

let profile = {
    name: "pardeep",
    age: 23,
    email: "pardeep@gmail.com",
    mobile: 488585858585
}

// console.log(profile.name)                        // dot notation
// console.log(profile["age"])                      //square notation


for(let key in profile){
    // console.log(key)
    console.log(key + " " + profile[key])
}
