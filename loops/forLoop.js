//-----------------------------Loops------------------------

//syntax :   for(initialization, condition, inc / dec){
            //  code execute
// }


// for(let i = 10; i <= 20; i++){
//     console.log(i)
// }


// for(let i = 20; i > 0; i-- ){

//     if(i <= 15 && i >= 10){
//         continue;
//     }  
//         console.log(i)  
// }



let coins = [2, 1, 20, 10, 5] 


let bigNum = 0


for(let i = 0 ; i < coins.length; i++){
    
    if(coins[i] > bigNum){
        bigNum = coins[i]
    }
}


console.log(bigNum)






