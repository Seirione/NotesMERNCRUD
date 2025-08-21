import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),  // Make sure this is correctly initialized
    limiter: Ratelimit.slidingWindow(10, "20s"),  // Ensure correct limit settings
});

export default ratelimit;