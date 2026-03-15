let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
let even = []; // Массив для четных
let odd = [];  // Массив для нечетных

for (let i = 0; i < array.length; i++) {
    
    if (array[i] % 2 === 0) {
        even.push(array[i]); 
    } else {
        odd.push(array[i]); 
    }
}

console.log('Массив с четными числами:', even);
console.log('Массив с нечетными числами:', odd);










let cart = []; 

while (true) {
    let input = prompt('Введите команду (например: add, Иван или del, Иван). Для выхода введите stop:');

    
    if (input === 'stop') {
        break;
    }}