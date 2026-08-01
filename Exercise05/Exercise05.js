/**
 * ENCAPSULATION & DATA-DRIVEN ARCHITECTURE
 * Đóng gói toàn bộ ứng dụng quản lý sinh viên tránh ô nhiễm bộ nhớ toàn cục */
const studentApp = (function () {
    // Mảng chứa danh sách đối tượng sinh viên (Private State) //
    const students = [];

    // Chức năng 2: Hiển thị danh sách sinh viên ra bảng giao diện HTML //
    function renderTable() {
        const tbody = document.getElementById("tableBody");
        
        if (students.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" class="empty-msg">Danh sách hiện đang trống...</td></tr>`;
            return;
        }

        // Dùng .map() kết xuất chuỗi HTML đồng loạt chỉ với 1 dòng lệnh //
        tbody.innerHTML = students.map(student => `
            <tr>
                <td><b>${student.id}</b></td>
                <td>${student.name}</td>
                <td>${student.age} tuổi</td>
            </tr>
        `).join("");
    }

    // Chức năng 1: Thêm sinh viên mới (Nhập tên, tuổi, ID) //
    function addStudent() {
        const nameInput = document.getElementById("stuName");
        const ageInput = document.getElementById("stuAge");
        const idInput = document.getElementById("stuId");

        const name = nameInput.value.trim();
        const age = parseInt(ageInput.value);
        const id = idInput.value.trim();

        // Kiểm tra dữ liệu ảo gác cổng (Validation phòng thủ) //
        if (!name || isNaN(age) || age <= 0 || !id) {
            alert("Lỗi: Vui lòng nhập đầy đủ thông tin sinh viên hợp lệ!");
            return;
        }

        // Sử dụng .some() kiểm tra trùng lặp ID trước khi chèn vào bộ nhớ //
        const isDuplicate = students.some(stu => stu.id.toLowerCase() === id.toLowerCase());
        if (isDuplicate) {
            alert(`Lỗi: Mã số sinh viên (ID) "${id}" đã tồn tại trong hệ thống!`);
            return;
        }

        // Tạo object sinh viên mới và push vào mảng //
        students.push({ name: name, age: age, id: id });

        // Duyệt qua danh sách và in thông tin từng sinh viên ra console //
        console.clear();
        console.log("--- DANH SÁCH SINH VIÊN HIỆN TẠI (CONSOLE LOGS) ---");
        students.forEach(stu => console.log(`ID: ${stu.id} - Tên: ${stu.name} - Tuổi: ${stu.age}`));

        // Khôi phục trạng thái form trống và cập nhật UI //
        nameInput.value = "";
        ageInput.value = "";
        idInput.value = "";
        renderTable();
        alert("Thêm sinh viên mới thành công!");
    }

    // Chức năng 3: Xóa sinh viên theo ID //
    function deleteStudent() {
        const idInput = document.getElementById("stuId");
        const idToDelete = idInput.value.trim();

        if (!idToDelete) {
            alert("Vui lòng điền Mã ID sinh viên cần xóa vào ô trống!");
            return;
        }

        // Dùng .findIndex() tìm nhanh vị trí đối tượng thay cho vòng lặp thủ công //
        const foundIndex = students.findIndex(stu => stu.id.toLowerCase() === idToDelete.toLowerCase());

        // Nếu ID tồn tại (foundIndex khác -1) -> Tiến hành xóa //
        if (foundIndex !== -1) {
            students.splice(foundIndex, 1); // Xóa đối tượng khỏi mảng //
            
            console.clear();
            console.log(`Đã xóa sinh viên có ID: ${idToDelete}`);
            console.log("Danh sách sinh viên còn lại:", students);
            
            idInput.value = "";
            renderTable();
            alert(`Xóa thành công sinh viên có ID: ${idToDelete}`);
        } else {
            // Nếu ID không tồn tại -> Thông báo lỗi //
            alert(`Lỗi: Không tìm thấy mã số sinh viên (ID) "${idToDelete}" trong danh sách!`);
        }
    }

    // Xuất bản các API công khai cho nút bấm gọi hành động ngoài HTML //
    return {
        add: addStudent,
        delete: deleteStudent
    };
})();