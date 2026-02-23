import { Product } from "../models/productmodel";
import {
  createDocument,
  getAllDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from "../repositories/firestoreRepositories";

const COLLECTION = "products";

export const createProduct = async (data: Product) => {
  const now = new Date();

  return await createDocument<Product>(COLLECTION, {
    ...data,
    createdAt: now,
    updatedAt: now,
  });
};

export const getAllProducts = async () => {
  return await getAllDocuments<Product>(COLLECTION);
};

export const getProductById = async (id: string) => {
  return await getDocumentById<Product>(COLLECTION, id);
};

export const updateProduct = async (
  id: string,
  data: Partial<Product>
) => {
  return await updateDocument<Product>(COLLECTION, id, {
    ...data,
    updatedAt: new Date(),
  });
};

export const deleteProduct = async (id: string) => {
  await deleteDocument(COLLECTION, id);
};