function renderStudents() {
    const container = document.getElementById('studentList')
    
    students.forEach(student => {
        // tao the li cho tung student
        const li = document.createElement('li');
        li.textContent = `${student.name} - ${student.age} tuoi`;
        container.appendChild(li);
    });
}
renderStudents();
// Lấy data từ file data.json để hiển thị lên website
// Lấy dữ liệu từ file JSON
fetch('./data.json')
    // Kiểm tra phản hồi từ server
    .then(response => {
        if (!response.ok) {
            throw new Error("Không tìm thấy file JSON!");
        }
        return response.json();
    })
    // Xử lý dữ liệu sau khi chuyển đổi
    .then(data => {
        // Lấy container
        const container = document.getElementById('productionList');
        // Duyệt danh sách sản phẩm
        for (let item of data) {
            // Tạo thẻ div
            const card = document.createElement('div');
            card.className = 'product-card';
            // Tạo ảnh sản phẩm
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            img.width = 150;
            // Tạo tên sản phẩm
            const name = document.createElement('h3');
            name.textContent = item.name;

            // Tạo giá sản phẩm
            const price = document.createElement('p');
            price.textContent = item.price.toLocaleString('vi-VN') + ' VNĐ';

            // Thêm các phần tử vào card
            card.appendChild(img);
            card.appendChild(name);
            card.appendChild(price);

            // Thêm card vào container
            container.appendChild(card);
        }
    })

    // Bắt lỗi nếu fetch thất bại
    .catch(error => {
        console.log("Lỗi:", error);
    });