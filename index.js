const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.send(`
    <h2>Welcome to the Library API</h2>
    <p>To view all books, go to <b>/books</b></p>
    <p>To manage user subscriptions, go to <b>/users</b></p>
    <p>To view borrowed books, go to <b>/borrow</b></p>
    <p>To view returned books, go to <b>/return</b></p>
    <p>To view a specific book, go to <b>/books/:id</b></p>
    <p>To view a specific user's borrow history, go to <b>/users/:id/borrow-history</b></p>
  `);
 
});

app.get('/books', (req, res) => {
  res.send('List of all books');
});

app.get('/users', (req, res) => {
  res.send('List of all users');
});

app.get('/borrow', (req, res) => {
  res.send('List of all borrowed books');
});

app.get('/return', (req, res) => {
  res.send('List of all returned books');
});

app.get('/books/:id', (req, res) => {
  res.send(`Book with id ${req.params.id}`);
});

app.get('/users/:id/borrow-history', (req, res) => {
  res.send(`Borrow history for user with id ${req.params.id}`);
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
