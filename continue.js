/*************Loop Skip & End Rules****************************
*
*
*
***01** Break: End This Entire Loop.
***02** Continue : Skip This Item Loop.
*
*
*/

// for(let num = 1; num <= 20; num++){
//     if(num % 2 ===0){
//         continue;
//     }
//     console.log(num);
// }



let number = 1;

while(number <=50){
    number++;
    if(number % 5 !== 0){
        continue;
    }
    console.log(number);

}