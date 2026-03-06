const axios = require("axios")
require("dotenv").config()

const getCurrentWeather = async (city) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

        const response = await axios.get(url)

        const weatherData = {
            location: response.data.name,
            temperature: response.data.main.temp,
            weather_main: response.data.weather[0].main,
            feels_like: response.data.main.feels_like,
            humidity: response.data.main.humidity
        }
        return weatherData
    } catch (error) {
            throw new Error(error.message || 'gagal memuat data')
    }
}

const getForecast = async (city) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`

        const response = await axios.get(url)

        // filter hanya entry jam 12:00:00
        const noonItems = response.data.list
            .filter(item => item.dt_txt && item.dt_txt.endsWith('12:00:00'))
            .slice(0, 3)
            .map(item => ({
                day: item.dt_txt,
                temperature: item.main.temp,
                weather_main: item.weather[0].main,
                feels_like: item.main.feels_like,
                humidity: item.main.humidity
            }))

        if (noonItems.length > 0) {
            return noonItems
        }

        // fallback jika tidak ditemukan entry jam 12
        // pilih 3 entri pertama sebagai cadangan
        return response.data.list.slice(0, 3).map(item => ({
            day: item.dt_txt,
            temperature: item.main.temp,
            weather_main: item.weather[0].main,
            feels_like: item.main.feels_like,
            humidity: item.main.humidity
        }))
    } catch (error) {
        throw new Error(error.response && error.response.data && error.response.data.message ? error.response.data.message : error.message)
    }
}

module.exports = { getCurrentWeather, getForecast }