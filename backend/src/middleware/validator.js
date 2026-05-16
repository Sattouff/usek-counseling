export const validateChatMessage = (req, res, next) => {
  let { message } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({
      error: 'Message must be a non-empty string under 1000 characters.'
    });
  }

  message = message.trim();

  if (message.length === 0) {
    return res.status(400).json({
      error: 'Message must be a non-empty string under 1000 characters.'
    });
  }

  if (message.length > 1000) {
    return res.status(400).json({
      error: 'Message must be a non-empty string under 1000 characters.'
    });
  }

  message = message.replace(/<[^>]*>/g, '');
  req.body.message = message;

  next();
};
