/**
 * Method: validate
 * Purpose: To validate request input from the user
 * @param {*} schema - Joi schema to validate the input
 * @param {*} req - Express request object
 * @param {*} res - Express response object
 * @param {*} next - Express next middleware function
 * @returns {*} next - Calls the next middleware if validation passes
 */
const validateRequest = (schema) => {
    return async (req, res, next) => {
        // validate(schema, req, res, next) {
        // Combine request body, query parameters, and route parameters into a single input object
        let input = { ...req.body, ...req.query, ...req.params };

        // Validate the input against the specified Joi schema
        const { error } = schema(req.__).validate(input);

        // If validation fails, return a bad data response with the first validation error message
        if (error) {            
            const errorMessage = error.details[0].message;
           return res.status(400).json({ success: false,message: errorMessage });
            // return ResponseHandler.failResponse(res, constant.statusCode.HTTP_400_BAD_REQUEST, errorMessage, []);
        }
        next();
    }
}

module.exports = { validateRequest }