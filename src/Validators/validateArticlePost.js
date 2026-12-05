const Joi = require('joi');

const validateArticlePost = (req, res, next) => {
    const articleSchema = Joi.object({
        Title: Joi.string().trim().min(5).required(),
        Content: Joi.string().trim().min(20).required(),
        Author: Joi.string().trim().min(2).default('Guest')
    }).unknown(false);

    const { error, value } = articleSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            error: error.details.map((detail) => detail.message)
        });
    }

    req.validatedArticle = value;
    next();
};

module.exports = validateArticlePost;
