import { Response, Request } from "express"
import { db } from "../Config/knex"
import { Markets } from "../Interface/markets.interface"
import { createMarketDto, updateMarketDto } from "../Dto/markets.dto"

export async function getMarkets(req: Request, res: Response) {
    const data = await db<Markets>('markets').select("*")
    return res.status(200).json({data})
}

export async function getMarketId(req: Request, res: Response) {
    const id = +req.params.id
    const market = await db<Markets>('markets').where({id}).first()

    if (!market) {
        return res.status(404).json({
            error: "Market not found"
        })
    }
    return res.status(201).json({data: market})
}

export async function createMarket(req: Request, res: Response) {
    const body:createMarketDto = req.body

    await db<Markets>('markets').insert(body)
    return res.status(201).json({
        message: "Successfully created market"
    })
}

export async function updateMarket(req: Request, res: Response) {
    const id = +req.params.id
    const body:updateMarketDto = req.body

    const market = await db<Markets>('markets').where({id}).first()
    if(!market) {
        return res.status(404).json({
            error: "Market not found"
        })
    }

    await db<Markets>("markets").where({id}).update(body)
    return res.status(201).json({
        message: "Market updated"
    })
}

export async function deleteMarket(req: Request, res: Response) {
    const id = +req.params.id
    const market = await db<Markets>('markets').where({id}).first()
    if (!market) {
        return res.status(418).json({
        error: "Market not found"
        })
    }

    await db<Markets>('markets').where({id}).del()
    return res.status(200).json({
        message: "Market deleted"
    })
}