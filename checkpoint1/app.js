// Các biến quản lý trạng thái game
let cards = [];
let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];
let score = 0;

// Lấy dữ liệu từ file JSON
fetch('./data.json')
    .then(response => {
        if (!response.ok) {
            throw new Error("Không tìm thấy file JSON!");
        }
        return response.json();
    })
    .then(data => {
        // Nhân đôi mảng để tạo 8 cặp (16 thẻ)
        cards = [...data, ...data];

        // Dùng hàm .sort() và Math.random() để sắp xếp ngẫu nhiên Array cards
        cards.sort(() => 0.5 - Math.random());

        // Khởi tạo bàn chơi
        createBoard();
    })
    .catch(error => {
        console.log("Lỗi:", error);
    });

// Tạo hàm có dùng vòng lặp để hiển thị những cards lên giao diện
function createBoard() {
    const container = document.getElementById('grid');

    cards.forEach((item, index) => {
        // Tạo thẻ div đại diện cho card
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-id', index);

        // Tạo phần tử ảnh
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;

        // Thêm ảnh vào card
        card.appendChild(img);

        // Thêm event listener mỗi khi click vào card
        card.addEventListener('click', flipCard);

        // Thêm card vào container
        container.appendChild(card);
    });
}

// Hàm lật card khi click
function flipCard() {
    const cardId = this.getAttribute('data-id');

    // Tránh việc click lại vào thẻ đã chọn hoặc đã biến mất
    if (cardsChosenId.includes(cardId)) {
        return;
    }

    cardsChosen.push(cards[cardId].name);
    cardsChosenId.push(cardId);

    // Lật thẻ bài
    this.classList.add('flipped');

    // Khi người dùng click vào card thứ 2
    if (cardsChosen.length === 2) {
        // Dùng setTimeout/setInterval để delay hành động kiểm tra tiếp theo
        setTimeout(checkMatch, 500);
    }
}

// Hàm kiểm tra xem 2 card được chọn có giống nhau không
function checkMatch() {
    const allCards = document.querySelectorAll('.card');
    const optionOneId = cardsChosenId[0];
    const optionTwoId = cardsChosenId[1];

    if (optionOneId === optionTwoId) {
        alert('Bạn vừa bấm vào cùng một thẻ!');
        allCards[optionOneId].classList.remove('flipped');
    } else if (cardsChosen[0] === cardsChosen[1]) {
        alert('Cặp thẻ giống nhau!');
        
        // Nếu giống thì ẩn 2 card đó đi và cộng điểm score
        allCards[optionOneId].style.visibility = 'hidden';
        allCards[optionTwoId].style.visibility = 'hidden';
        
        allCards[optionOneId].removeEventListener('click', flipCard);
        allCards[optionTwoId].removeEventListener('click', flipCard);

        cardsWon.push(cardsChosen);
        score += 10;
        document.getElementById('score').textContent = score;
    } else {
        alert('Không giống nhau, thử lại nhé!');
        // Nếu không giống thì lật úp lại
        allCards[optionOneId].classList.remove('flipped');
        allCards[optionTwoId].classList.remove('flipped');
    }

    // Reset lại mảng chọn cho lượt tiếp theo
    cardsChosen = [];
    cardsChosenId = [];

    // Kiểm tra chiến thắng
    if (cardsWon.length === cards.length / 2) {
        document.getElementById('score').textContent = score + " - Chúc mừng bạn đã chiến thắng!";
    }
}