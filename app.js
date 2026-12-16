require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({
    extended: false
}));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => res.render('index', {
    error: null
}));
app.use('/quiz', require('./routes/quiz'));
app.use('/lookup', require('./routes/lookup'));
app.use('/city', require('./routes/city'));
app.use((req, res) => res.status(404).render('error', {
    message: 'Page not found.'
}));
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', {
        message: 'Something went wrong. Please try again.'
    });
});
async function start() {
    if (!process.env.MONGODB_URI)
        throw new Error('Set MONGODB_URI in .env');
    await mongoose.connect(process.env.MONGODB_URI);
    await require('./models/QuizResult').init();
    app.listen(process.env.PORT || 3000, () => console.log('Server ready'));
}
start().catch(err => {
    console.error(err.message);
    process.exit(1);
});
