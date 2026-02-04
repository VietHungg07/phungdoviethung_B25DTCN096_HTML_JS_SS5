let bookId = [];
let bookName = [];
let bookQuantity = [];


let n = parseInt(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));
for (let i = 0; i < n; i++) {
   let id;
    do {
        id = prompt("Nhập mã sách:");
    } while (id === null || id.trim() === "");
    let name;
    do {
        name = prompt("Nhập tên sách");
    } while (name === null || name.trim() === "");
    let quantity;
    do {
        quantity = parseInt(prompt("Nhập số lượng tồn kho của sách thứ"));
    } while (isNaN(quantity) || quantity < 0);
    bookId.push(id);
    bookName.push(name);
    bookQuantity.push(quantity);
}


console.log("Tổng số loại sách đang kiểm tra:",bookId.length);
let count = 0;
for (let i = 0; i < bookQuantity.length; i++) {
    if (bookQuantity[i] <= 5) {
        count++;
    }
}


console.log("Số lượng sách cần ưu tiên bổ sung (≤ 5 bản):",count);
console.log("Các mã sách đã hết hàng:");
let bookEnd = false;
for (let i = 0; i < bookQuantity.length; i++) {
    if (bookQuantity[i] === 0) {
        console.log("- " + bookId[i]);
        bookEnd = true;
    }
}


console.log("Danh sách chi tiết các sách đang kiểm tra:");
for (let i = 0; i < bookId.length; i++) {
    console.log(
        `${i + 1}. Mã sách: ${bookId[i]} - Tên: ${bookName[i]} - Tồn kho: ${bookQuantity[i]}`
    );
}
