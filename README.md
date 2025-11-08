# Book Management App

**University:** Harokopio University of Athens  
**Course:** Web Application Development 
**Author:** Michail-Angelos Dimopoulos 
**Date:** June 2023 

## Overview
This project was developed using **Node.js** and the **Express.js** framework for server-side functionality, 
combined with a responsive **HTML/CSS/JavaScript** frontend.  
Data is stored in a **SQLite** database, and the application supports full **CRUD (Create, Read, Update, Delete)** 
operations for book records.  
Communication between the client and the server is implemented through **RESTful API endpoints**, while all database 
are logged for transparency and debugging.
The project includes a preloaded SQLite database file (`src/db/books.db`)  containing **10 sample books**.  
This allows you to test the app's functionality immediately after running the server.


## Features

- Add new book via a form (Author, Title, Genre, Price, Stock)  
- Search books by keyword or show all  
- Edit stock directly from a modal  
- Delete books with confirmation  
- Log system for all DB operations  
- Fully responsive layout  

## Application Preview

![Search Operation](./assets/searchAllBooks.png)
For more images, check the [`/assets`](./assets) directory.

## Project Structure

| Path / File | Description |
|--------------|-------------|
| **public/** | Frontend folder (HTML, CSS, JS) |
| ├── `index.html` | Main frontend page |
| ├── `script.js` | Frontend logic (fetch, modal, etc.) |
| ├── `style.css` | Styling and responsive design |
| └── `images/` | Background assets |
| **src/** | Server-side and database logic |
| ├── `app.js` | Express app initialization |
| ├── `routes.js` | API routing (CRUD operations) |
| ├── `books.js` | Book class & DB interaction |
| └── `db/books.db` | SQLite database file |
| **assets/** | App screenshots and previews |
| ├── `bookManagerApp.png` | Main page (book management interface) |
| ├── `editDeleteBook.png` | Modal window for editing or deleting a book |
| ├── `responsive.png` | Responsive layout preview on a mobile device |
| ├── `searchAllBooks.png` | Search results view displaying all books |


## How to Run

1. Clone the repository: 

```
   git clone https://github.com/ma-dimopoulos/book-manager-app.git
   cd book-manager-app
```

2. Install dependencies using: 

```
npm install
```

3. Run the app: 

```
npm start
```

4. Open a browser and navigate to http://localhost:3000

## License
This project is licensed under the [MIT License](./LICENSE).