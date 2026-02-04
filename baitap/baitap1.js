let bookReturn = [];
let n = +prompt("Bạn muốn trả bao nhiêu cuốn sách (Số nguyên dương)");

for( let i = 0; i < n; i++){
    let bookName = prompt(`Nhập tên cho cuốn sách thứ ${i + 1}`);
    bookReturn.push(bookName);
}

console.log(`Tổng số sách được trả là: ${bookReturn.length}`);
console.log("Tất cả sách đã trả là:");

for (let i = 0; i < bookReturn.length; i++) {
    console.log(`${i + 1}. ${bookReturn[i]}`);
}