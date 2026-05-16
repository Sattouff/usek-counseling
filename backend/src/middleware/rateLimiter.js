import rateLimit from 'express-rate-limit';

export const chatRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  skip: () => false,
  handler: (req, res) => {
    res.status(429).json({
      error: 'Too many messages sent. Please wait before trying again.'
    });
  }
});

export const generalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  skip: () => false,
  standardHeaders: false,
  legacyHeaders: false
});
