const Joi = require("joi");
// const MESSAGE = require("../locale/message");


class CustomerValidator {
  signupSchema = () => {
    return Joi.object().keys({
      customerName:Joi.string().required(),
      email: Joi.string().optional(),
      phone: Joi.number()
        .integer()
        .min(6000000000)
        .max(9999999999)
        .required()
        .messages({
          "number.base":'Phone number must be valid', // If it's not a valid number
          "number.min": 'Phone number must be valid', // If the number is too small
          "number.max": 'Phone number must be valid', // If the number is too large
        }),
    });
  };

  sendotp = () => {
    return Joi.object().keys({
        phone: Joi.number()
            .integer()
            .min(6000000000)
            .max(9999999999)
            .required()
            .messages({
              "number.base":'Phone number must be valid', // If it's not a valid number
              "number.min": 'Phone number must be valid', // If the number is too small
              "number.max": 'Phone number must be valid', // If the number is too large
            }),
    });
  };

  loginSchema = () => {
    return Joi.object().keys({
      otp:Joi.number()
        .integer()
        .min(100000)
        .max(999999)
        .required()
        .messages({
            "number.base":'Otp must be valid', // If it's not a valid number
            "number.min": 'Otp must be valid', // If the number is too small
            "number.max": 'Otp must be valid', // If the number is too large
          }),
      phone: Joi.number()
        .integer()
        .min(6000000000)
        .max(9999999999)
        .required()
        .messages({
          "number.base":'Phone number must be valid', // If it's not a valid number
          "number.min": 'Phone number must be valid', // If the number is too small
          "number.max": 'Phone number must be valid', // If the number is too large
        }),
    });
  };
  

}

module.exports = new CustomerValidator();