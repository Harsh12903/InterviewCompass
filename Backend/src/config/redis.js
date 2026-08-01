const {createClient} = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'price-picture-pearly-93468.db.redis.io',
        port: 14365
    }
});


module.exports=redisClient

