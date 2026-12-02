const router = require('express').Router()
const userController = require('../controllers/user.controller');
const { authorise, authenticate } = require('../mw/auth.mw');


router.use(authenticate)

router.get('/', authorise('admin'), userController.list);
router.get('/:id', authorise('admin'), userController.get);
router.post('/', authorise('admin'), userController.create);
router.delete('/:id', authorise('admin'), userController.remove);
router.put('/:id', userController.update)

module.exports = router;



