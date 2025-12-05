const router = require('express').Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');


const checkAdmin = (req, res, next) => {

  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Acesso negado. Requer papel de ADMIN.' });
  }
  next();
};


router.get('/', productController.list);
router.get('/:id', productController.get);




router.post('/', auth, checkAdmin, productController.create);


router.put('/:id', auth, checkAdmin, productController.update);


router.delete('/:id', auth, checkAdmin, productController.remove);

module.exports = router;