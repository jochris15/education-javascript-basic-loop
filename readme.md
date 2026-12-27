# BASIC LOOP

Apa itu looping dalam pemrograman?
Looping dalam pemrograman adalah sebuah konsep yang memungkinkan kita untuk menjalankan sekelompok perintah atau kode secara berulang-ulang hingga kondisi tertentu terpenuhi. Looping sangat berguna ketika kita ingin melakukan tugas yang sama berkali-kali tanpa harus menulis kode yang sama berulang kali.

**Contoh loop dalam sebuah website:**
Misalnya, kita ingin menampilkan daftar produk di sebuah website. Daripada menulis kode HTML untuk setiap produk secara manual, kita bisa menggunakan loop untuk menampilkan semua data produk dalam bentuk list / card.

## How to use loop in javascript?
Looping dalam javascript secara dasar bisa dideclare dengan menggunakan `for`. 
```js
for (let i = 0; i < 10; i++) {
    console.log(i);
}

// bagian pertama (let i = 0) adalah inisialisasi variabel yang akan digunakan sebagai counter.
// bagian kedua (i < 10) adalah kondisi yang harus terpenuhi agar loop terus berjalan.
// bagian ketiga (i++) adalah increment yang akan menambah nilai counter setiap kali loop dijalankan.
// bagian keempat (console.log(i)) adalah perintah yang akan dijalankan setiap kali loop dijalankan.
```
## Loop in javascript
Nah selain menggunakan `for`, ada beberapa jenis loop lain yang bisa digunakan dalam javascript, yaitu:
1. **while loop**: Loop ini akan terus berjalan selama kondisi yang diberikan bernilai true. Biasa digunakan ketika kita tidak tahu berapa kali loop akan dijalankan.
    ```js
    let i = 0;
    while (i < 10) {
        console.log(i);
        i++;
    }
    ```

2. **do while loop**: Loop ini mirip dengan while loop, namun perintah di dalamnya akan dijalankan setidaknya satu kali sebelum kondisi diperiksa.
    ```js   
    let i = 0;
    do {
        console.log(i);
        i++;
    } while (i < 10);
    ```

3. **for ...of loop**: Loop ini digunakan untuk mengiterasi elemen-elemen dalam sebuah iterable (seperti array atau string).
    ```js
    // contoh menggunakan string, karena belum belajar array, nanti akan dibahas lebih detail
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    for (const letter of alphabet) {
        console.log(letter);
    }
    ```

4. **for ...in loop**: Loop ini digunakan untuk mengiterasi properti-properti dari sebuah objek. **Karena kita belum membahas object, nanti akan dibahas lebih detail**

