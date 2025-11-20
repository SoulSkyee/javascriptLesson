// LEARN -BASIC ARRAY
let fruits = ["Mango", "Apple", "Kiwi"];

// Access item (index dimulai dari 0)
console.log(fruits[2]); // "Kiwi"

// Update item
fruits[2] = "Banana";
console.log(fruits[2]); // "Banana"

// Lihat seluruh isi array
console.log(fruits);

// Ambil elemen terakhir
console.log(fruits[fruits.length - 1]);


// NOTE - POP, PUSH, SHIFT, UNSHIFT
let car = ["bmw", "avanza", "gallardo"];

// pop: hapus elemen terakhir dan return elemen itu
console.log(car.pop()); // "gallardo"
console.log(car);       // ["bmw", "avanza"]

// push: tambah elemen di akhir, return panjang baru
console.log(car.push("mazda")); 
console.log(car);

// shift: hapus elemen pertama dan return elemen itu
console.log(car.shift());
console.log(car);

// unshift: tambah elemen di awal, return panjang baru
console.log(car.unshift("ferrari"));
console.log(car);

// push/unshift bisa banyak item sekaligus
console.log(car.push("volkswagen", "audi"));
console.log(car);

console.log(car.unshift("ford", "tesla"));
console.log(car);
