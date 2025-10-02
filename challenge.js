/*
    Deskripsi Soal:
    Buat sebuah program JavaScript yang dapat menyembunyikan 3 angka terakhir dari sebuah nomor telepon 
    dengan menggantinya menjadi ***.

    Ketentuan:
    1. Input berupa number yang mewakili nomor telepon (ex. 6287811003030) -> 6287811003***
    2. Program harus menampilkan nomor telepon dengan 3 digit terakhir diganti menjadi ***
    3. Jumlah digit nomor telepon harus sesuai dengan standar panjang digit nomor telepon di Indonesia:
        - Minimum: 10 digit
        - Maksimum: 13 digit
    4. Jika jumlah digit kurang ataupun lebih dari yg sudah ditentukan, tampilkan pesan error: "Nomor telepon tidak valid"
*/

let phone = 6287822001122; // -> '6287822001***'
phone = phone.toString();

if (phone.length - 1 < 10 || phone.length - 1 > 13) {
  console.log('Nomor handphone tidak valid');
} else {
  console.log(`${phone.slice(0, -3)}***`);
  console.log(phone.slice(0, -3) + '***');
}

{
  let phone = 6287822001122;
  phone = phone.toString(); // '6287822001122'
  let hiddenPhone = '';
  for (let i = 0; i < phone.length - 3; i++) {
    console.log(phone[i]);
    hiddenPhone += phone[i];
  }
  console.log(`${hiddenPhone}***`);
}

let string = 'abcdef';
string[0]; // a
string[5]; // f
