//! BASIC LOOP

//! For Loop
// Buatlah sebuah loop yang mencetak angka dari 1 hingga 10 ke konsol.

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

//! While Loop
// Buatlah program yang menghitung berapa bulan yang dibutuhkan hingga tabungan mencapai Rp1.000.000. Cetak jumlah tabungan setiap bulan.
// let tabungan = 0;
// let bulan = 0;

// while (tabungan < 1000000) {
//     bulan++;
//     tabungan += 50000; // Nabung tiap bulan
//     console.log(`Bulan ${bulan}: Tabungan = Rp${tabungan}`);
// }

// console.log(`Total waktu yang dibutuhkan: ${bulan} bulan`);

//! Do While Loop
// Buatlah sebuah sistem gacha yang akan merandom angka 1-5 , jika dapat 5 berarti jackpot dan loop berhenti, jika tidak maka akan terus melakukan loop hingga mendapatkan jackpot.
// kenapa pakai do while? karena kita minimal gacha 1x dulu untuk dapat hasilnya.

// let jackpot = false

// do {
//     let randomNumber = Math.floor(Math.random() * 5) + 1;
//     console.log(`Random Number: ${randomNumber}`);

//     if (randomNumber === 5) {
//         console.log("Jackpot! You won!");
//         jackpot = true;
//     }
// } while (!jackpot);


//! For of Loop
// Hitung ada berapa huruf a dalam sebuah string 
// lebih mudah digunakan daripada for loop biasa
let str = "Hello Bambang"
let hurufA = 0

for (const char of str) {
    if (char === 'a' || char === 'A') {
        hurufA++
    }
}

console.log(`Jumlah huruf A dalam string ${str} ada ${hurufA}`);
