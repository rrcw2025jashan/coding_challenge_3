import { Router } from "express";
import * as controller from "../controllers/productcontroller";
import { validateRequest } from "../middleware/validateRequest";
import {
  createProductSchema,
  updateProductSchema,
} from "../validation/productValidation";

const router = Router();

router.get("/health", (_req, res) =>
  res.json({ status: "OK" })
);

router.get("/products", controller.getAllProducts);

router.get("/products/:id", controller.getProductById);

router.post(
  "/products",
  validateRequest(createProductSchema),
  controller.createProduct
);

router.put(
  "/products/:id",
  validateRequest(updateProductSchema),
  controller.updateProduct
);

router.delete("/products/:id", controller.deleteProduct);

export default router;
