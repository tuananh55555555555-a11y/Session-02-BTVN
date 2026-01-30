let bookName = prompt("Nhập tên sách:");
let tag = prompt("Nhập thể loại sách:");
let bookStatus = prompt("Sách còn sẵn không? (có / không)");

tag =  tag.toLowerCase();
bookStatus = bookStatus.toLowerCase();

if (tag === "khoa học" || tag === "lịch sử") {
    if (bookStatus === "có") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }

} else if (tag === "văn học" || tag === "truyện") {
    console.log("Sách này có thể đọc giải trí");
} else {
    console.log("Thể loại sách khác");
}