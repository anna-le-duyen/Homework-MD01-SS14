/**
 * 1. Khai báo đối tượng book ban đầu 
 * chứa chính xác 3 thuộc tính theo mô tả */
const book = {
    title: "JavaScript Basics",
    author: "John Smith",
    page: 200
};

/**
 * 2. Sử dụng từ khóa delete để xóa thuộc tính page khỏi đối tượng */
delete book.page;

/**
 * 3. In ra đối tượng sau khi đã xóa ra màn hình console */
console.log(book);

/**
 * 4. UI: Render trực quan hóa trạng thái thuộc tính bị xóa 
 * lên giao diện ứng dụng */
window.addEventListener("DOMContentLoaded", () => {
    // Đổ dữ liệu thông tin cơ bản của sách //
    document.getElementById("cardTitle").innerText = book.title;
    document.getElementById("cardAuthor").innerText = "Tác giả: " + book.author;
    
    // Kiểm tra xem thuộc tính page còn tồn tại trong Object hay không //
    if ("page" in book) {
        document.getElementById("cardPage").innerText = book.page + " trang";
    } else {
        // Nếu đã bị xóa, hiển thị trạng thái đã gỡ bỏ cực kỳ trực quan //
        document.getElementById("cardPage").innerHTML = `<span class="deleted-status">Đã xóa (undefined)</span>`;
    }
});