const Joi = require("joi");

class adminValidator{
    signupSchema=()=>{
        return Joi.object().keys({
              email: Joi.string()
              .email()
              .required(),
              password:Joi.string()
              .min(6)
              .max(12)
              .trim()
              .required(),
            type:Joi.string()
        });
    };

    loginSchema=()=>{
        return Joi.object().keys({
              email: Joi.string()
              .email()
              .required(),
              password:Joi.string()
              .min(6)
              .max(12)
              .trim()
              .required()
        });
    };
    
    updatePasswordSchema=()=>{
        return Joi.object().keys({
            password:Joi.string()
              .min(6)
              .max(12)
              .trim()
              .required(),
            newpassword:Joi.string()
              .min(6)
              .max(12)
              .trim()
              .required()
        });
    };
        
}


module.exports = new adminValidator();
