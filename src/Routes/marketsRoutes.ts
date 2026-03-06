import { Router } from "express";
import { createMarket, deleteMarket, getMarkets, updateMarket, getMarketId } from "../Controller/marketsController";

const router = Router ()

router.get('/', getMarkets)
router.post('/', createMarket)
router.put('/:id', updateMarket)
router.delete('/:id', deleteMarket)
router.get('/:id', getMarketId)

export default router