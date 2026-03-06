const {redisClient, connectRedis} = require("../services/redisClient")

const getCache = async (key) => {
    try {
        if (!redisClient.isOpen) {
            throw new Error("Redis client is not connected");
        }
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        // bubble up error to caller
        throw error
    }
}

const setCache = async (key, value, expiration) => {
    try {
        await redisClient.set(
            key,
            JSON.stringify(value),
        {
            EX: expiration // expire dalam detik
        }
    );
    } catch (error) {
        // bubble up error
        throw error
    }
}

// delete cache
const deleteCache = async (key) => {
    try {
        await redisClient.del(key)
    } catch (error) {
        throw error
    }
}

module.exports = { getCache, setCache, deleteCache }