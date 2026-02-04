let choose;
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];


do{
    choose = +prompt(`
        THƯ VIỆN KHÓA HỌC
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách
        4. Sửa tên sách
        5. Sắp xếp sách theo tên
        0. Thoát
        `)
        switch(choose){
            case 0:
                console.log("Thoát chương trình !!!");
            break;

            case 1:
                console.log("Xem danh sách");
                for ( let i = 0; i < books.length; i++){
                    console.log(`${i} - ${books[i]} `)
                }
            break;

            case 2:
                //console.log("Thêm sách");
                //Nhập tên sách, kiểm tra xem sách đã tồn tại hay chưa 
                //Nếu chưa thì thêm vào cuối, tồn tại thì báo đã tồn tại
                let newBook = prompt("Nhập tên sách mới");
                if(books.includes(newBook)){
                    console.log("Sách đã tồn tại");
                }else{
                    books.push(newBook)
                    alert("Thêm sách thành công");   
                }
            break;

            case 3:
                //console.log("Mượn sách");
                let bookBorrow = prompt("Nhập tên sách muốn mượn");
                let chec_index = books.indexOf(bookBorrow);
                if(check == -1){
                    console.log("Sách không tồn tại");
                }else{
                    console.log(`Đã cho mượn sách ${book[check_index]} `)
                    books.splice(check_index, 1);
                }
            break;

            case 4:
                //console.log("Sửa sách");
                let bookUpdate = prompt("Mời nhập tên sách cần sửa");
                let index = books.indexOf(bookUpdate);
                if(index == -1){
                    console.log(` Scahs ${books[index]} không tồn tại !`);     
                }else{
                    let newBook = prompt("Nhập tên sách mới");
                    books[index] = newBook;
                }
            break;

            case 5:
                //console.log("Sắp xếp");
                books.sort();
                console.log(` Sách đã được sắp sếp`);
                console.log(` ${books}`);
      
            break;

            default:
                console.log("Lựa chọn không hợp lệ !");
            break;
        }
}while(choose != 0);