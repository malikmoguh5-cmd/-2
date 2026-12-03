// let arr = [ "Киви", "Апельсин", "Банан"]
// ////           0        1           2

// //find() - преребирает элементы массива и возврашает элемент по условию
// console.log(arr.find((item)=> item == "Апельсинн"));


// let cars = [ "Mersedes", "Audi", "BMW"]
// ////             0         1       2

// console.log(cars.find((item)=> item == "Audi"));

// let fruit = cars.find((item , index , array)=>{
//     console.log(index);
    
    
//     return item == "BMW"
// })
// console.log(cars);



// filter() - ищет элементы из массива и возврошает все что совпадает с условием

// let cars2 = [ "Mersedes", "Audi", "BMW"]
// ////               0         1       2
// let fruitFilter = cars2.filter((item)=> item == "Банан" || item == "Апельсин")

// console.log(fruitFilter);

// let arr2 = [ "Киви", "Апельсин", "Банан"]
// ////           0        1           2
// let fruitFilter = arr2.filter((item)=> item == "Банан" || item == "Апельсин" )

// console.log(fruitFilter);


// let phons = [ "samsung", "apll", "nokio", "rredmi"]
// ////             0          1       2        3
// let phonsFilter = phons.filter((item)=> item == "apll" || item == "samsung" || item == "nokio" )

// console.log(phonsFilter);


// map() - перебирает элементы массива и возвращает новый массив

let arr3 = [ "Киви", "Апельсин", "Банан"]

let newArray = arr3.map((item)=>{
    return "Фрукт: " + item
})
console.log(newArray);



/*
Методы arr.reduce и arr.reduceRight используются для вычисления 
какого-нибудь единого значения на основе всего массива.

Функция применяется по очереди ко всем элементам массива 
и «переносит» свой результат на следующий вызов
*/


let number = [ 22,1,2,7,6,2,1,5];

let result = number.reduce((sum, item) => sum + item, 0);

console.log(result); 