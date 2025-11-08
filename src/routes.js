const books = require('./books.js');
books.init();

module.exports = {
    init: function(app){
        // Route: Search books by keyword 
        app.get('/books/:keyword',async (req,res)=>{
            try {
                const word =req.params.keyword;
                const result = await books.getSearchBooks(word);
                res.json(result);
            } catch (err) {
                res.status(500).send(err);
            }
        });
        // Route: Add a new book 
        app.post('/books',async (req,res)=>{
            const book = req.body;
            try {
                const result = await books.addBook(book);
                res.end('{"result":"OK"}');
            } catch (err) {
                res.status(500).send(err);
            } 
        });
        // Route: Return all books if no keyword is provided
        app.get('/books',async (req,res)=>{
            try {
                const result = await books.getSearchBooks("");
                res.json(result);
            } catch (err) {
                res.status(500).send(err);
            }
        });
        // Route: Update stock
        app.put('/books/:id/stock', async(req, res) => {
            const id = req.params.id; 
            const {stock} = req.body;
            try {
                const result = await books.updateStock(id, stock);
                res.json({result});
            } catch (err){
                res.status(500).send(err);
            }
        });
        // Route: Delete a book 
        app.delete('/books/:id', async(req,res) => {
            const id = req.params.id; 
            try {
                const result = await books.deleteBook(id);
                res.json({result});
            } catch (err) {
                res.status(500).send(err);
            }
        });
    }
}