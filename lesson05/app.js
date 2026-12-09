// lay du lieu tu API
fetch('https://jsonplaceholder.typicode.com/todos')
// chuyen doi du lieu thanh doi tuong js
.then(response => response.json())
// xu li du lieu sau khi chuyen doi
.then(data => {
    // dung DOM lay container (the div chua danh sach todo)
    const container = document.getElementById('todo-list')
    for(let i = 0; i < 20;i++) {
        const item = data[i];
        // tao the p cho tung todo
        const p = document.createElement('p');
        p.textContent = `ID: ${item.id} - Title: ${item.title}`;
        container.appendChild(p);
    }
})

fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('post-list')
        for(let i = 0; i < 20;i++) {
        const item = data[i];

        const card = document.createElement('div');
        card.className = 'post-card';

        const title = document.createElement('h3');
        title.textContent = item.title;

        const body = document.createElement('p');
        body.textContent = item.body;
        
        card.appendChild(title);
        card.appendChild(body);
        
        container.appendChild(card);
        }
    })
