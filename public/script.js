// Model
class Book{
    constructor(author,title,genre,price,stock){
        this.author=author;
        this.title=title;
        this.genre=genre;
        this.price=price;
        this.stock=stock;
    }
}

// Async-await is needed because fetch returns a Promise
document.getElementById('addBook').addEventListener('click',
async (e)=>{

    const author = document.getElementById('author').value;
    const title = document.getElementById('title').value;
    const price = document.getElementById('price').value;
    const genre = document.getElementById('genre').value;
    const stock = document.getElementById('stock').value;
    const book = new Book(author,title,genre,price,stock);

    // Clear form
    document.getElementById('myForm').reset();

    // Message to the user
    const addMessage = document.getElementById('addBookMessage');
    addMessage.textContent = "";
    const p1Elem = document.createElement('p1');

    // Check for empty fields
    if (author === "" || title === "" || price === "" || stock === "") {
            p1Elem.textContent = "Please fill in all required fields."
            p1Elem.style.color = "#B00020"
            addMessage.appendChild(p1Elem);
            return; 
    }

    const url = `${window.location.origin}/books`;
    try {
        const result = await fetch(url,{
            method:'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(book)
        });   
        console.log(await result.json());
        p1Elem.textContent = "Book successfully added.";
        p1Elem.style.color = "#4BB543"
        addMessage.appendChild(p1Elem);
    } catch (err) {
        console.log(err);
    }
});

// Display search results
async function fetchAndDisplayBooks(keyword) {
    const url = `${window.location.origin}/books/${keyword}`;
    const result = await fetch(url, {
        method: 'GET',
        headers: { "Content-Type": "application/json" },
    });

    const results = await result.json();
    const searchOutputElem = document.getElementById('searchOutput');
    const h2Elem = document.createElement('h2');

    // If no books found
    if (results.length === 0) {
        searchOutputElem.innerHTML = "";
        h2Elem.textContent = "No results found.";
        searchOutputElem.appendChild(h2Elem);
        return;
    } else {
        searchOutputElem.classList.add("active");
    }

    // Create table
    const tableElem = document.createElement("table");
    const trHeader = document.createElement("tr");
    const headers = ["Author", "Title", "Genre", "Price (€)", "Stock"];
    headers.forEach(header => {
        const thElem = document.createElement("th");
        thElem.textContent = header;
        trHeader.appendChild(thElem);
    });
    tableElem.appendChild(trHeader);

    // Populate table
    for (const book of results) {
        const trElem = document.createElement("tr");
        trElem.addEventListener('click', () => openBookModal(book));

        const data = [book.author, book.title, book.genre, book.price, book.stock];
        data.forEach(d => {
            const tdElem = document.createElement("td");
            if (d == "Science") d = "Science Fiction";
            else if (d == "Action") d = "Action and Adventure";
            tdElem.textContent = d;
            trElem.appendChild(tdElem);
        });

        tableElem.appendChild(trElem);
    }

    // Replace previous content
    searchOutputElem.innerHTML = "";
    searchOutputElem.appendChild(tableElem);
}

// Listener for "Search" button
document.getElementById('searchBook').addEventListener('click', () => {
    const keyword = document.getElementById('keyword').value.trim();
    fetchAndDisplayBooks(keyword);
});

// Listener for "Show All" button
document.getElementById('showAllBtn').addEventListener('click', () => {
    document.getElementById('keyword').value = "";
    fetchAndDisplayBooks(""); // empty keyword = all books
});

// Modal logic (same as before)
function openBookModal(book) {
    const modal = document.getElementById("bookModal");
    const span = document.getElementsByClassName("close")[0];

    document.getElementById("modalTitle").textContent = book.title;
    document.getElementById("modalAuthor").textContent = book.author;
    document.getElementById("modalGenre").textContent = book.genre;
    document.getElementById("modalPrice").textContent = book.price;
    document.getElementById("modalStock").value = book.stock;

    modal.style.display = "block";

    span.onclick = function() {
        modal.style.display = "none";
    };
    window.onclick = function(event) {
        if (event.target == modal) modal.style.display = "none";
    };

    document.getElementById("saveChanges").onclick = async function() {
        const newStock = document.getElementById("modalStock").value;
        await fetch(`${window.location.origin}/books/${book.rowid}/stock`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stock: parseInt(newStock) })
        });
        modal.style.display = "none";
        fetchAndDisplayBooks(document.getElementById('keyword').value.trim()); // refresh
    };

    document.getElementById("deleteBook").onclick = async function() {
        if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
            await fetch(`${window.location.origin}/books/${book.rowid}`, {
                method: 'DELETE'
            });
            modal.style.display = "none";
            fetchAndDisplayBooks(document.getElementById('keyword').value.trim());
        }
    };
}