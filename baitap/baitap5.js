let bookId = [];
let bookName = [];
let bookCate = [];
let bookQuantity = [];

let n = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");
while (isNaN(n) || n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}
for (let i = 0; i < n; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`).trim();
        if (id === "") {
            alert("Mã sách không được để trống!");
            continue;
        }
        if (bookId.includes(id)) {
            alert("Mã sách đã tồn tại, vui lòng nhập mã khác!");
            continue;
        }
        break;
    }

    let name;
    while (true) {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`).trim();
        if (name === "") {
            alert("Tên sách không được để trống!");
        } else {
            break;
        }
    }

    let cate = prompt(
        `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`
    ).trim();

    let quantity;
    while (true) {
        quantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
        if (isNaN(quantity) || quantity < 0) {
            alert("Số lượng phải là số nguyên ≥ 0!");
        } else {
            break;
        }
    }

    bookId.push(id);
    bookName.push(name);
    bookCate.push(cate);
    bookQuantity.push(quantity);
}
let count = 0;
for (let i = 0; i < bookCate.length; i++) {
    if (bookCate[i].toLowerCase().includes("lập trình")) {
        count++;
    }
}

console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${count}`);
console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");

for (let i = 0; i < bookCate.length; i++) {
    let cate = bookCate[i].toLowerCase();
    if (cate.includes("javascript") && cate.includes("web")) {
        console.log(bookId[i]);
    }
}
let min = 0;
for (let i = 1; i < bookQuantity.length; i++) {
    if (bookQuantity[i] < bookQuantity[min]) {
        min = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã sách: ${bookId[min]} 
    Tên sách: ${bookName[min]}  
    Tồn kho: ${bookQuantity[min]}`
);
