const router = require('express').Router()

router.use('/auth', require('./auth.routes'))
router.use('/users', require('./user.routes'))
router.use('/routes', require('./role.routes'))
module.exports = router