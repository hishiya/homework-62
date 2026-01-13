const express = require('express');
const app = express();

app.set('views', './views');
app.set('view engine', 'pug');
app.use(express.static('public'));


const users = [
    { id: 1, name: 'Dima', role: 'Admin' },
    { id: 2, name: 'Olena', role: 'Student' }
];

const articles = [
    { id: 1, title: 'Node.js is cool', content: 'Some text about Node...' },
    { id: 2, title: 'Why React?', content: 'React makes frontend easy...' }
];

app.get('/users', (req, res) => {
    res.render('users', { users });
})

app.get('/users/:userId', (req, res) => {
    const id = parseInt(req.params.userId)
    const user = users.find(u => u.id === id);

    if (user) {
        res.render('user.pug', { user })
    } else {
        res.status(404).send('Not Found')
    }
})

app.get('/articles', (req, res) => {
    res.render('articles.ejs', { articles })
})

app.get('/articles/:articleId', (req, res) => {
    const id = parseInt(req.params.articleId)
    const article = articles.find(a => a.id === id);

    if (article) {
        res.render('article.ejs', { article })
    } else {
        res.status(404).send('Article not Found')
    }
})

app.listen(3000, () => console.log('Listening on port 3000'));

