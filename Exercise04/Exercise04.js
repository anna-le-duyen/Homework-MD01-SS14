/**
 * 1. Tạo một đối tượng đặt tên chính xác là original */
const original = {
    name: "Bob",
    age: 30
};

/**
 * 2. Sử dụng cú pháp Spread Operator (...) 
 * Sao chép hoàn toàn giá trị sang ô nhớ mới, độc lập với đối tượng cũ */
const copy = { ...original };

/**
 * 3. Thay đổi giá trị thuộc tính name của copy thành "Charlie"
 * Nhờ có Spread Operator ở trên, đối tượng original vẫn sẽ giữ nguyên name là "Bob" */
copy.name = "Charlie";

/**
 * 4. In cả hai đối tượng ra màn hình console */
console.log("Original Object:", original);
console.log("Copy Object:", copy);

/**
 * 5. Kết xuất hiển thị dữ liệu đồng bộ lên giao diện web */
window.addEventListener("DOMContentLoaded", () => {
    // Đổ dữ liệu của đối tượng gốc //
    document.getElementById("oriName").innerText = `"${original.name}"`;
    document.getElementById("oriAge").innerText = original.age;
    
    // Đổ dữ liệu của đối tượng sao chép đã sửa đổi //
    document.getElementById("copyName").innerText = `"${copy.name}"`;
    document.getElementById("copyAge").innerText = copy.age;
});