// ========================================
// LEARN - BASIC LOOPS
// ========================================


// ========================================
// 1. WHILE LOOP
// ========================================

// while: cek kondisi dulu, baru jalankan isi loop
let i = 0;

while (i < 3) {
    console.log("while:", i);
    i++;
}


// ========================================
// 2. DO...WHILE LOOP
// ========================================

// do...while: jalankan dulu, baru cek kondisi
let j = 5;

do {
    console.log("do...while:", j);
    j++;
} while (j < 3);  
// output jalan sekali meskipun kondisi awal false


// ========================================
// 3. FOR LOOP (BASIC)
// ========================================

// bentuk dasar: for (begin; condition; step)
for (let k = 0; k < 3; k++) {
    console.log("for basic:", k);
}


// ========================================
// 4. INLINE VARIABLE DECLARATION
// ========================================

// variabel i hanya hidup di dalam loop
for (let x = 0; x < 3; x++) {
    console.log("inline i:", x);
}
// console.log(x); // ERROR: x tidak terdefinisi


// ========================================
// 5. FOR LOOP DENGAN VARIABEL DI LUAR
// ========================================

let y = 0;

for (y = 0; y < 3; y++) {
    console.log("loop dengan var luar:", y);
}

console.log("akses di luar loop:", y);  
// valid karena y dibuat di luar for


// ========================================
// 6. SKIPPING PARTS
// ========================================

// skip 'begin'
let a = 0;
for (; a < 3; a++) {
    console.log("skip begin:", a);
}

// skip 'step'
let b = 0;
for (; b < 3;) {
    console.log("skip step:", b);
    b++;
}

// skip everything → infinite loop
// for (;;) {}


// ========================================
// 7. LATIHAN: CETAK ANGKA 1–10
// ========================================

for (let n1 = 1; n1 <= 10; n1++) {
    console.log("1–10:", n1);
}


// ========================================
// 8. LATIHAN: ANGKA GENAP 2–20
// ========================================

// versi dengan if
for (let n2 = 2; n2 <= 20; n2++) {
    if (n2 % 2 === 0) {
        console.log("even:", n2);
    }
}

// versi clean
for (let n2b = 2; n2b <= 20; n2b += 2) {
    console.log("even clean:", n2b);
}


// ========================================
// 9. LATIHAN: LOOP TANPA BEGIN
// ========================================

let start = 5;

for (; start <= 9; start++) {
    console.log("tanpa begin:", start);
}


// ========================================
// 10. LATIHAN: LOOP TANPA STEP
// ========================================

for (let s = 3; s <= 5; ) {
    console.log("tanpa step:", s);
    s++;
}


// ========================================
// 11. SCOPE PADA FOR
// ========================================

for (let z = 0; z < 3; z++) {
    console.log("loop ke:", z);
}

// console.log(z); // ERROR (block scoped)


// ========================================
// 12. PRAKTIK: BIKIN SEGITIGA MENGGUNAKAN LOOP
// ========================================

let wall = "";

for (let t = 0; t < 6; t++) {
    wall += "#";
    console.log(wall);
}

