import { Request, Response } from "express"
import { db } from "../Config/knex";
import { Products } from "../Interface/products.interface";
import { createProducts, updateProducts } from "../Dto/products.dto";

export async function getProducts(req: Request, res: Response) {
    const data = await db<Products>('products').select("*")
    return res.status(200).json({data})
}

export async function getProductsId(req: Request, res: Response) {
    const id = +req.params.id
    const product = await db<Products>('products').where({id}).first()

    if (!product) {
        return res.status(404).json({
            error: "Product not found"
        })
    }

    return res.status(201).json({data: product})
}

export async function createProduct(req: Request, res: Response) {
    const body:createProducts = req.body

    await db<Products>('products').insert(body)
    return res.status(201).json({
        message: "Successfully created product"
    })
}

export async function updateProduct(req: Request, res: Response) {
    const id = +req.params.id
    const body:updateProducts = req.body

    const product = await db<Products>('products').where({id}).first()
    if (!product) {
        return res.status(404).json({
            error: "Product not found"
        })
    }

    await db<Products>('products').where({id}).insert(body)
    return res.status(200).json({
        message: "Updated product"
    })
}

export async function deleteProduct(req: Request, res:Response) {
    const id = +req.params.id
    const products = await db<Products>('products').where({id}).first()
    if (!products){
        return res.status(404).json({
            error: "Product not found"
        })
    }

    await db<Products>('products').where({id}).del()
    return res.status(200).json({
        message: "Product deleted"
    })
}