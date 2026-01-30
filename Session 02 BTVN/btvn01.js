let bookName = prompt("Nhập tên sách:");
let author = prompt("Nhập tên tác giả:");
let yearPublish = Number(prompt("Nhập năm xuất bản:"));

const yearCurrent = new Date().getFullYear();

if (yearPublish === yearCurrent) {
  console.log("Đây là sách mới!");
} else if (yearCurrent - yearPublish <= 5) {
  console.log("Sách khá mới");
} else {
  console.log("Sách đã cũ");
}
