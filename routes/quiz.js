const router = require('express').Router();
const Result = require('../models/QuizResult');
const match = require('../data/match');
router.get('/', (req, res) => res.render('quiz', {
    error: null,
    values: {}
}));
router.post('/', async (req, res, next) => {
    const { username, personality, interest, trait } = req.body;
    const values = {
        username,
        personality,
        interest,
        trait
    };
    if (typeof username !== 'string' || !username.trim() || username.trim().length > 80 || ![
        'extrovert',
        'introvert',
        'ambivert'
    ].includes(personality) || ![
        'beach',
        'bars',
        'architecture'
    ].includes(interest) || ![
        'whimsical',
        'joyful',
        'mysterious',
        'outgoing',
        'thoughtful'
    ].includes(trait))
        return res.status(400).render('quiz', {
            error: 'Enter a username and choose one answer for every question.',
            values
        });
    try {
        const city = match(personality, interest, trait);
        await Result.create({
            username: username.trim(),
            usernameKey: username.trim().toLowerCase(),
            personality,
            interest,
            trait,
            city
        });
        res.redirect('/city/' + city);
    }
    catch (err) {
        if (err.code === 11000)
            return res.status(409).render('quiz', {
                error: 'That username already has a result. Look it up on the homepage or choose another username.',
                values
            });
        next(err);
    }
});
module.exports = router;
