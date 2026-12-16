const router = require('express').Router();
const Result = require('../models/QuizResult');
router.post('/', async (req, res, next) => {
    try {
        const username = req.body.username;
        if (typeof username !== 'string' || !username.trim())
            return res.status(400).render('index', {
                error: 'Please enter your username.'
            });
        const result = await Result.findOne({
            usernameKey: username.trim().toLowerCase()
        });
        if (!result)
            return res.status(404).render('index', {
                error: 'No result found for that username. Take the quiz first!'
            });
        res.redirect('/city/' + result.city);
    }
    catch (err) {
        next(err);
    }
});
module.exports = router;
