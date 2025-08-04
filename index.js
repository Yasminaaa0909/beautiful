let name = document.querySelector(".name");
 let resultSum = document.querySelector(".sum");

name.textContent = "Hello World";

let numbers = [1,2,3,4,5,6,7,8,9,10];
let sum = 0;

for(let i =0; i < numbers.length; i++){
    sum+= numbers[i];
}

resultSum.textContent = `Результат: ${sum}`;