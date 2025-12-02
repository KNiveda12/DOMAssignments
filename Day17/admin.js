const imageUrl = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";
    const books = [];
    function addBook() {
        const title = document.getElementById("title").value.trim();
        const author = document.getElementById("author").value.trim();
        const category = document.getElementById("category").value;

        const book = {
            title,
            author,
            category
        };
        books.push(book);
        renderbooks(books);

    }
    function renderbooks(data) {
        const bookGrid = document.getElementById("bookGrid");
        bookGrid.innerHTML="";
        data.forEach((book,i) => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
             <img src="${book.imageUrl}" style="width:80px";>
            <h2>Book Title: ${book.title}</h2>
            <h2>Author: ${book.author}</h2>
            <p>Category: ${book.category}</p>
            <button onclick="deletes(${i})">Delete</button>`
            bookGrid.appendChild(card);
        });
    }
    function deletes(i) {
        books.splice(i,1);
        renderbooks(books);
    }
    function sortBooksAZ() {
        books.sort((a,b) => a.title.localeCompare(b.title));
        renderbooks(books);
    }
    function sortBooksZA() {
        books.sort((a,b) => b.title.localeCompare(a.title));
        renderbooks(books);
    }
    function filterBooks() {
        const filteredValue = document.getElementById("filterCategory").value;
        if(filteredValue==="All") {
            renderbooks(books);
        }
        else {
            filtered = books.filter(book => book.category === filteredValue);
            renderbooks(filtered);
        }
    }