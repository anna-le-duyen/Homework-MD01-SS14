/**
 * ỨNG DỤNG QUẢN LÝ SÁCH THƯ VIỆN
 * Thao tác với mảng đối tượng trong JavaScript */

// 1. Khởi tạo cơ sở dữ liệu mẫu ban đầu (Mảng chứa các Object sách) //
const library = [
    { id: "B01", title: "Dế Mèn Phiêu Lưu Ký", author: "Tô Hoài", year: 1941 },
    { id: "B02", title: "Đất Rừng Phương Nam", author: "Đoàn Giỏi", year: 1957 }
];

/**
 * Hàm điều khiển chính (Menu Loop)
 * Đảm bảo chương trình lặp lại liên tục cho đến khi người dùng chọn 5 */
function startApplication() {
    let choice;
    do {
        // Hiển thị menu //
        choice = prompt(
            "--- QUẢN LÝ SÁCH ---\n\n" +
            "1. Thêm sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách theo tên\n" +
            "4. Xóa sách theo ID\n" +
            "5. Thoát chương trình\n\n" +
            "Nhập lựa chọn của bạn:"
        );

        // Điều hướng tính năng dựa trên lựa chọn nhập vào //
        switch (choice) {
            case "1":
                executeAddBook();
                break;
            case "2":
                executeShowBooks();
                break;
            case "3":
                executeSearchBook();
                break;
            case "4":
                executeDeleteBook();
                break;
            case "5":
                alert("Chương trình kết thúc.");
                break;
            default:
                // Xử lý khi người dùng nhập sai số hoặc ký tự lạ //
                alert("Lựa chọn không hợp lệ! Vui lòng nhập lại.");
        }
    } while (choice !== "5");
}

/**
 * Chức năng 1: Thêm sách mới
 * Nhập ID, Tên sách, Tác giả, Năm xuất bản. Kiểm tra trùng ID */
function executeAddBook() {
    let id = prompt("Nhập ID của sách:");
    if (id === null) return; // Người dùng nhấn Hủy (Cancel) //
    id = id.trim();
    if (!id) {
        alert("Lỗi: ID sách không được để trống!");
        return;
    }

    // Kiểm tra trùng lặp ID (không phân biệt chữ hoa/chữ thường) //
    let isDuplicate = library.some(book => book.id.toLowerCase() === id.toLowerCase());
    if (isDuplicate) {
        alert("Lỗi: Mã ID sách này đã tồn tại trong hệ thống!");
        return;
    }

    let title = prompt("Nhập Tên sách:");
    if (title === null) return;
    title = title.trim();

    let author = prompt("Nhập Tác giả:");
    if (author === null) return;
    author = author.trim();

    let yearInput = prompt("Nhập Năm xuất bản:");
    if (yearInput === null) return;
    let year = parseInt(yearInput);

    // Kiểm tra tính hợp lệ của toàn bộ dữ liệu đầu vào //
    if (!title || !author || isNaN(year) || year <= 0) {
        alert("Lỗi: Thông tin sách nhập vào không hợp lệ. Thêm mới thất bại!");
        return;
    }

    // Thêm đối tượng sách mới vào mảng //
    library.push({ id, title, author, year });
    alert("Thêm sách mới thành công!");
}

/**
 * Chức năng 2: Hiển thị danh sách sách
 * Duyệt qua mảng và in thông tin từng sách ra màn hình */
function executeShowBooks() {
    if (library.length === 0) {
        alert("Danh sách sách hiện tại đang trống!");
        return;
    }

    let message = "--- DANH SÁCH SÁCH HIỆN CÓ ---\n\n";
    library.forEach((book, index) => {
        message += `${index + 1}. [ID: ${book.id}] - Tên: ${book.title} - Tác giả: ${book.author} (${book.year})\n`;
    });

    alert(message);
}

/**
 * Chức năng 3: Tìm kiếm sách theo tên
 * Nhập từ khóa, tìm kiếm tương đối không phân biệt hoa thường */
function executeSearchBook() {
    let keyword = prompt("Nhập từ khóa tên sách cần tìm:");
    if (keyword === null) return;
    keyword = keyword.trim().toLowerCase();

    if (!keyword) {
        alert("Lỗi: Từ khóa tìm kiếm không được để trống!");
        return;
    }

    // Lọc ra các sách có tên chứa từ khóa //
    let filteredResult = library.filter(book => book.title.toLowerCase().includes(keyword));

    if (filteredResult.length === 0) {
        alert(`Không tìm thấy sách nào khớp với từ khóa: "${keyword}"`);
    } else {
        let message = `--- KẾT QUẢ TÌM KIẾM (${filteredResult.length} sách) ---\n\n`;
        filteredResult.forEach((book, index) => {
            message += `${index + 1}. [ID: ${book.id}] - ${book.title} (Tác giả: ${book.author})\n`;
        });
        alert(message);
    }
}

/**
 * Chức năng 4: Xóa sách theo ID
 * Nhập ID. Xóa nếu có, báo lỗi nếu không tồn tại */
function executeDeleteBook() {
    let idToDelete = prompt("Nhập ID của sách cần xóa:");
    if (idToDelete === null) return;
    idToDelete = idToDelete.trim().toLowerCase();

    // Tìm kiếm vị trí (chỉ số index) của sách trong mảng //
    let targetIndex = library.findIndex(book => book.id.toLowerCase() === idToDelete);

    if (targetIndex === -1) {
        // Nếu sách không tồn tại, thông báo lỗi //
        alert("Lỗi: Không tìm thấy ID sách này trong hệ thống!");
    } else {
        // Nếu sách tồn tại, xóa khỏi danh sách //
        library.splice(targetIndex, 1);
        alert("Xóa sách khỏi danh sách thành công!");
    }
}
// 3. Kích hoạt chạy ứng dụng ngay khi file script được tải xong //
startApplication();