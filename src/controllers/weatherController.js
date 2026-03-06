const { getCurrentWeather, getForecast } = require('../services/weatherService')
const respon = require('../utils/response')
const { getCache, setCache, deleteCache } = require("../config/redis")

const getWeather = async (req, res) => {
    try {
        const city = req.query.city
        console.log("City dari query:", city);  // ← Add ini
        
        if(!city){
            return respon(res,400,false,"kota tidak boleh kosong")
        }
        
        // ini untuk currentWeather
        const cacheKeyCurrentWeather = `weather_current_${city}`;
        const cachedCurrent = await getCache(cacheKeyCurrentWeather);

        let currentWeather;
        if (cachedCurrent) {
          // Ada di cache, pakai cache
            currentWeather = JSON.parse(cachedCurrent);
        } else {
          // Gak ada, call service, terus simpan ke cache (600 seconds)
            currentWeather = await getCurrentWeather(city);
            await setCache(cacheKeyCurrentWeather, JSON.stringify(currentWeather), 600);
        }

        // ini untuk forecastWeather
        const cacheKeyForecast = `weather_forecast_${city}`;
        const cachedForecast = await getCache(cacheKeyForecast);
        
        let forecastWeather;
        if (cachedForecast) {
            // Ada di cache
            forecastWeather = JSON.parse(cachedForecast);
        } else {
            // Gak ada, call service
            forecastWeather = await getForecast(city);
            await setCache(cacheKeyForecast, JSON.stringify(forecastWeather), 1800);
        }

        return respon(res,200,true,"berhasil memunculkan data!", { currentWeather, forecastWeather })
    } catch (error) {
        return respon(res,500,false,"ada kesalahan saat memunculkan data",error.message)
    }
}

module.exports = { getWeather }