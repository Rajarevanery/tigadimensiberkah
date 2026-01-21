import { Request, Response } from "express";
import { prisma } from "lib/prisma";

export const getAllKatalog = async (req: Request, res: Response) => {
    try {
        const katalog = await prisma.katalog.findMany({});

        if (!katalog) {
            res.status(400).json({ msg: "Katalog tidak tersedia" });
            return;
        }

        res.status(200).json({ katalog });
    } catch (error) {
        res.status(500).json({
            message: "Error",
        });
    }
};

export const createKatalog = async (req: Request, res: Response) => {
    try {
        const { sku, nama, harga, stok, category } = req.body;

        const checkSku = await prisma.katalog.findUnique({
            where: {
                sku,
            },
        });

        if (checkSku) {
            res.status(400).json({ msg: "SKU already exist" });
            return;
        }

        const katalog = await prisma.katalog.create({
            data: {
                sku,
                nama,
                harga,
                stok,
                category,
            },
        });

        res.status(201).json({ msg: "Katalog created", katalog });
    } catch (error) {
        res.status(500).json({
            message: "Error",
        });
    }
};
