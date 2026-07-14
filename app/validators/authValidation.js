// validation/authValidation.js

const Joi = require("joi");

exports.signupValidation = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  password: Joi.string().min(6).required(),
});

exports.loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

exports.verifyValidation = Joi.object({
  email: Joi.string().email().required(),
  otp: Joi.string().required(),
});

exports.updateProfileValidation = Joi.object({
    name: Joi.string().optional(),
    phone: Joi.string().optional()
});