
let userId = [];
let user = [];
let borrowCode = [];
let date = [];

let n = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
while (isNaN(n) || n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < n; i++) {
    // Nhập mã thẻ (duy nhất)
    let cardId;
    while (true) {
        cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`).trim();
        if (cardId === "") {
            alert("Mã thẻ không được để trống!");
            continue;
        }
        if (userId.includes(cardId)) {
            alert("Mã thẻ đã tồn tại, vui lòng nhập mã khác!");
            continue;
        }
        break;
    }
    let name;
    while (true) {
        name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`).trim();
        if (name === "") {
            alert("Tên bạn đọc không được để trống!");
        } else {
            break;
        }
    }
    let book = prompt(`Nhập các mã sách đang mượn của bạn đọc thứ ${i + 1} (cách nhau bởi dấu phẩy):`).trim();
    let day;
    while (true) {
        day = +prompt(`Nhập số ngày quá hạn của bạn đọc thứ ${i + 1}:`);
        if (isNaN(day) || day < 0) {
            alert("Số ngày quá hạn phải là số nguyên ≥ 0!");
        } else {
            break;
        }
    }
    userId.push(cardId);
    user.push(name);
    borrowCode.push(book);
    date.push(day);
}
let count = 0;
for (let i = 0; i < date.length; i++) {
    if (date[i] >= 10) {
        count++;
    }
}
console.log(`Tổng số bạn đọc quá hạn từ 10 ngày trở lên: ${count}`);
console.log("Danh sách mã thẻ bạn đọc mượn cả sách JS và PYT:");
for (let i = 0; i < borrowCode.length; i++) {
    let code = borrowCode[i].toUpperCase();
    if (code.includes("JS") && code.includes("PYT")) {
        console.log(userId[i]);
    }
}
let max = 0;
for (let i = 1; i < date.length; i++) {
    if (date[i] > date[max]) {
        max = i;
    }
}

console.log("Bạn đọc có số ngày quá hạn cao nhất:");
console.log(
    `Tên bạn đọc: ${user[max]}
     Số ngày quá hạn: ${date[max]}`
);

let count7 = 0;
for (let i = 0; i < date.length; i++) {
    if (date[i] >= 7) {
        count7++;
    }
}

if (count7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 >= 1 && count7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
