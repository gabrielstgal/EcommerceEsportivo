const router = require('express').Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.use(auth); 
router.post('/', orderController.createOrder); 
router.get('/', orderController.getOrders);

module.exports = router;