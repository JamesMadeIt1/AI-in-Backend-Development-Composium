const Joi = require('joi');

const validateUserRegister = (req, res, next) => {
    const registerSchema = Joi.object({
        Name: Joi.string().trim().min(2).required(),
        Email: Joi.string().trim().email().required(),
        Password: Joi.string().min(6).required()
    }).unknown(false);

    const { error, value } = registerSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            error: error.details.map((detail) => detail.message)
        });
    }

    req.validatedUser = value;
    next();
};

module.exports = validateUserRegister;
