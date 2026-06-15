import { Redis } from "ioredis";
import { RateLimiterRedis } from "rate-limiter-flexible";
const redisClient = new Redis();
export const loginlimit = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'login_fail',
    points: 5,
    duration: 60 * 2,
    blockDuration: 60 * 2
});
//# sourceMappingURL=loginlimiter.js.map