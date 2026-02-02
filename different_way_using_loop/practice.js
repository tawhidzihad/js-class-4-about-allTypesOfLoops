// for (let num = 0; num <5; num+=3){
//     console.log(num);
// }

// let number = 0;

// while(number <5 ){
//     console.log(number);
//     number++;
// }

// for(let num = 5; num <=100; num++){
//     console.log(num);
// }

// let count = 0;

// while(count < 3){
//     console.log('hello');
//     count = count + 1;
// }

// For Sum
let sum = 0;

for (let num = 1; num <=20; num++){
    if(sum >=100){
        break;
    }
    console.log(num);
    sum = sum + num;
}

console.log('This total sum number:', sum);
