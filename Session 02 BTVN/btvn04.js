let bookName = prompt("Nhập tên sách: ");
let borrowName = prompt("Nhập tên người mượn: ");
let favRates = prompt("Mức độ yêu thích (1-5): ");

if (favRates === "5" || favRates === "4") {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (favRates === "3") {
    console.log("Sách này khá ổn, có thể mượn");
} else {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}
