/**
 * 1. Khai báo đối tượng car ban đầu 
 * chứa chính xác 3 thuộc tính theo mô tả */
const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};

/**
 * 2. Thêm thuộc tính mới bằng toán tử chấm (Dot notation) */
car.color = "red";

/**
 * 3. Cập nhật sửa đổi giá trị của thuộc tính year */
car.year = 2022;

/**
 * 4. In ra đối tượng sau khi cập nhật ra console */
console.log(car);

/**
 * 5. UI: Tự động render dữ liệu động sau khi cập nhật 
 * lên giao diện màn hình Showroom */
window.addEventListener("DOMContentLoaded", () => {
    // Đổ dữ liệu từ object car vào các phần tử giao diện HTML tương ứng //
    document.getElementById("cardBrand").innerText = car.brand;
    document.getElementById("cardModel").innerText = car.model;
    document.getElementById("cardYear").innerText = car.year;
    
    // Tạo cấu trúc badge màu sắc đặc biệt cho thuộc tính color vừa thêm //
    if (car.color === "red") {
        document.getElementById("cardColor").innerHTML = `<span class="color-badge">Đỏ (red)</span>`;
    } else {
        document.getElementById("cardColor").innerText = car.color;
    }
});