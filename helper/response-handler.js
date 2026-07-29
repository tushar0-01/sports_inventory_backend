class ResponseHandler {
    /**
     * Method: sendSuccess
     * Purpose: success response format
     * @param {*} res
     * @param {*} statusCode
     * @param {*} message
     * @param {*} data
     * @response {*} http response
     */
    // sendSuccess = (res, statusCode, message, data = undefined) => {
    //     const resData = {
    //         message,
    //         data
    //     };
    //     res.status(statusCode).json(resData);
    // }
    sendSuccess = (res, code = 200, message = "",data=null) => {
        res.status(200).send(
            {
                code,
                success: true,
                message,
                data
            }
        );
    };
    /**
     * Method: failResponse
     * Purpose: error response format
     * @param {*} res
     * @param statusCode
     * @param message
     * @response {*} http response
     */
    failResponse = (res, code = 404,message = "", data=null ) => {
        res.status(code).send(
            {
                code,
                message,
                data
            }
        );
    };

    
    

    /**
     * Method: errorResponse
     * Purpose: error response format
     * @param {*} res
     * @param statusCode
     * @param message
     * @response {*} http response
     */
    errorResponse = (res, code = 500,message = "", result = {} ) => {
        res.status(code).send(
            {
                code,
                success: false,
                error: false,
                message,
                result,
            }
        );
    };
}

module.exports.ResponseHandler = new ResponseHandler();