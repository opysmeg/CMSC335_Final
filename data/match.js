module.exports = function match(p, i, t) {
    if (i === 'beach')
        return 'odesa';
    if ([
        'introvert',
        'ambivert'
    ].includes(p) && i === 'architecture' && [
        'mysterious',
        'thoughtful'
    ].includes(t))
        return 'lviv';
    if ([
        'bars',
        'architecture'
    ].includes(i) && [
        'whimsical',
        'joyful',
        'thoughtful'
    ].includes(t))
        return 'kharkiv';
    if ([
        'extrovert',
        'ambivert'
    ].includes(p) && [
        'bars',
        'architecture'
    ].includes(i) && [
        'outgoing',
        'mysterious'
    ].includes(t))
        return 'kyiv';
    return Math.random() < .5 ? 'kharkiv' : 'kyiv';
};
