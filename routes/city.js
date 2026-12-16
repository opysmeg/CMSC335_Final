const router = require('express').Router();
const cities = require('../data/cities');
router.get('/:cityName', async (req, res) => {
    const key = req.params.cityName;
    if (!Object.hasOwn(cities, key))
        return res.status(404).render('error', {
            message: 'City not found.'
        });
    const city = cities[key];
    let weather = null;
    try {
        const url = new URL('https://api.open-meteo.com/v1/forecast');
        url.search = new URLSearchParams({
            latitude: city.lat,
            longitude: city.lon,
            current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
            timezone: 'auto'
        });
        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });
        if (!response.ok)
            throw new Error('Weather unavailable');
        weather = (await response.json()).current;
    }
    catch (err) {
        console.error('Weather:', err.message);
    }
    res.render('city', {
        city,
        weather
    });
});
module.exports = router;
