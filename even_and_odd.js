let num = 1;

while (num <= 10){
    console.log(num);

    if (num % 2 === 0){ // Even For ( + ) Numbers.
        console.log('Even Number:', num);
    } 
    
    if (num % 2){ // Odd For ( - ) Numbers.
        console.log('Odd Number:', num);
    }
    
    num = num + 1;
}

