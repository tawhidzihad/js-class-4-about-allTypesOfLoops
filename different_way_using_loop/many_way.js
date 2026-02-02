/*******Even Number (Jor Number)********
** number % 2 === 0 (Ba 1 na tailei Even Number)
** 
*/

// Way 1 using modulu % === 0
// for(let number = 1; number <= 20; number+=1){
//     if (number % 2 === 0){
//         console.log('Even Number:', number)
//     }
// }


// // Way 2 using increment with 0 + 2
// for (let number = 0; number <=20; number = number + 2){
//     console.log('Even Number :' , number);
// }


// Way 3 Using (!) Logical not
// for(let number = 1; number <= 30; number++){
//     if(number % 2 !== 1){
//         console.log('Even Number', number);
//     }
// }


/*******Odd Number (Bijor Number)********
** number % 2 === 1 (Ba 0 na tailei Odd Number)
** 
*/

// Way 1 Usig % Modulu === 1
// for (let number = 1; number <= 30; number+=1){
//     if(number % 2 === 1){
//         console.log('Odd Number:', number);
//     }
// }


// Way 2 Using (!) Logical Not 
// for(let number = 1; number <= 30; number++){
//     if(number % 2 !==0){
//         console.log('Odd Number:', number);
//     }
// }


// Way 3 Using increment number +2
// for (let num = 1; num <=30; num=num+2){
//     console.log('Odd Number:', num);
// }


// **************************************************************************************

// ***Using % modulo get 5 divisible number***
// for (let num = 1; num <=30; num++){
//     if(num % 5 === 0){
//         console.log('No Reminders', num);
//     }
// }

// ****Using Increment 5+*************
// for(let num = 0; num <=40; num = num + 5){
//     console.log('Number', num);
// }


//***Get 2 Value using % Modulo 3 and 5 USING (OR).
// for (let num = 1; num <=30; num++){
//     if(num % 3 ===0 || num % 5 === 0){
//         console.log('Number', num);
//     }
// }


// ****Get 2 Value using && And
// for (let num = 1; num <= 30; num=num+1){
//     if (num % 3 === 0 && num % 5 === 0){
//         console.log('Number', num);
//     }
// }

// **************************************************************************

// Give me the SUM number between 1 to 30 that can divisible by 3.

// For get the sum number
let sum = 0;

for(let num = 1; num <=20; num++){
    
    if(num % 3===0){
        console.log('This number can divisible By 3', num);
        sum = sum + num;
        console.log('This is a SUM Number', sum)
    }
}