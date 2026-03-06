const { validationResult } = require("express-validator");
const respon = require('../utils/response')

const validationMiddleware = (req,res,next) => {
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return respon(res,400,false,"kota wajib diisi",errors.array())
    }
    next()
}
module.exports = validationMiddleware