import express from "express";
import { verifyJwt } from "middlewares/verifyJWT";
import { getAllKatalog, createKatalog } from "controllers/rootcontroller/KatalogController";

const router = express.Router();

router.get("/", verifyJwt, getAllKatalog);
router.post("/create", verifyJwt, createKatalog);

export default router;
