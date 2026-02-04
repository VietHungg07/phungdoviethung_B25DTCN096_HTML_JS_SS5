let bookReturn = [];
let n = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?  (Số nguyên dương)");

for( let i = 0; i < n; i++){
    let bookName = prompt(`Nhập tên cho cuốn sách thứ ${i + 1}`);
    bookReturn.push(bookName);
}

console.log(`Tổng số sách được trả là: ${bookReturn.length}`);
console.log("Tất cả sách đã trả muộn là:");

for (let i = 0; i < bookReturn.length; i++) {
    console.log(`${i + 1}. ${bookReturn[i]}`);
}

let longName = 0;
for (let i = 0; i < bookReturn.length; i++) {
    if (bookReturn[i].length > 20) {
        longName++;
    }
}

console.log("Số lượng sách có tên dài hơn 20 ký tự:",longName);