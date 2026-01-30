let bookName = prompt("Nhập tên sách:");
let borrowerName = prompt("Nhập tên người mượn:");
let bookStatus = prompt("Nhập tình trạng sách (co san / da muon / khong co san):");
let borrowDays = Number(prompt("Nhập số ngày mượn:"));
let isLibraryCard = prompt("Bạn có thẻ thư viện không? (co / khong):");

bookStatus = bookStatus.toLowerCase();
isLibraryCard = isLibraryCard.toLowerCase();

if (bookStatus !== "co san" && bookStatus !== "da muon" && bookStatus !== "khong co san") {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}
else if (bookStatus === "co san" && isLibraryCard === "co") {
    console.log("Chúc mừng, bạn có thể mượn sách này");
}
else if (bookStatus === "da muon" && borrowDays < 30) {
    if (hasLibraryCard === "co") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    } else {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
}
else if (bookStatus === "Sách không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}
else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}