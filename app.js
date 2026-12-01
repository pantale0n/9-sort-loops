//Дан массив чисел: arr = [1, 40, -5, 10, 0]
//Написать функцию, которая сортирует данный массив при помощи циклов.
//Подсказка:
//Нужно использовать 2 цикла, вложенных друг в друга
//Нужно сравнивать и менять элементы

let arr = [1, 40, -5, 10, 0];

function sort (arr) {
    for (let i =0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp;
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }

    }
    return arr;
}

console.log(sort(arr));