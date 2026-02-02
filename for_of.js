const numbers = [11, 22, 33, 44, 55, 66];

// console.log(numbers);

// for(const num of numbers){
//     console.log(num);
// }

const fruits = ['orange', 'tomato', 'banana', 'jackfruit', 'watermelon'];

/********For-Of Loop Basic Structure*************
* For : Is a loop Keyword.
* ()  : Under 1st Bracket need to set variable name then (Of) previous variable name.
* {}  : Under 3rd Bracket can i set console.log , if have 2 or more output it gives 1by1 value.
*
*
*
* For Exmple: 
    for(const num of numbers){
        console.log(num);
    }
*/

for (const fruit of fruits) {
    console.log(fruit);
    console.log('I want to eat');
}