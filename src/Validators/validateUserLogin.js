const Joi = require('joi');

const validateUserLogin = (req, res, next) => {
    const loginSchema = Joi.object({
        Email: Joi.string().trim().email().required(),
        Password: Joi.string().min(6).required()
    }).unknown(false);

    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            error: error.details.map((detail) => detail.message)
        });
    }

    req.validatedUser = value;
    next();
};

module.exports = validateUserLogin;
