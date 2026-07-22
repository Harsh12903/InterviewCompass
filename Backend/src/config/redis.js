const {createClient}=require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'scale-engine-sail-93818.db.redis.io',
        port: 18073
    }
});

module.exports=redisClient

