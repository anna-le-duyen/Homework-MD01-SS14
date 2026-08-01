/**
 * 1. Khai báo đúng tên đối tượng person 
 * và chứa chính xác 3 thuộc tính theo mô tả */
const person = {
    name: "John Doe",
    age: 25,
    job: "Developer"
};

/**
 * 2. Sử dụng console để in ra //
 */
// In ra duy nhất giá trị của thuộc tính name //
console.log(person.name);

// In ra toàn bộ thông tin cấu trúc dữ liệu của đối tượng person //
console.log(person);

/**
 * 3. UI: Tự động bóc tách dữ liệu thuộc tính 
 * để render mượt mà lên giao diện Card Profile */
window.addEventListener("DOMContentLoaded", () => {
    // Trích xuất ký tự đầu tiên của Name để làm Avatar động (Ví dụ: "John Doe" lấy chữ "J") //
    const initialChar = person.name.charAt(0);
    
    // Đổ dữ liệu động từ Object person vào các ID thẻ HTML giao diện tương ứng //
    document.getElementById("avatar").innerText = initialChar;
    document.getElementById("cardName").innerText = person.name;
    document.getElementById("cardAge").innerText = person.age + " tuổi";
    document.getElementById("cardJob").innerText = person.job;
});
