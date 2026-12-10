const roleController = require('../controllers/role.controller')
const { get } = require('../controllers/user.controller')
const { authenticate, authorize } = require('../mw/auth.mw')

const router = require('express').Router()



router.use(authenticate)

router.get('/', authorize('admin'), roleController.list)

module.exports = router