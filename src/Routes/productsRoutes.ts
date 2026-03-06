import {Router} from 'express';
import {createProduct, deleteProduct, getProducts, getProductsId, updateProduct} from '../Controller/productsController';
const router = Router ()

router.get ('/', getProducts)
router.get ('/:id', getProductsId)
router.post('/', createProduct)
router.put('/:id', updateProduct)
router.delete('/:id', deleteProduct)

export default router