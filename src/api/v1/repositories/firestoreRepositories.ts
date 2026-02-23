import { db } from "../../../config/firebaseConfig";

/**
 * Creates a document
 */
export const createDocument = async <
  T extends Record<string, any>
>(
  collectionName: string,
  data: T
): Promise<T & { id: string }> => {
  const docRef = await db
    .collection(collectionName)
    .add(data as Record<string, any>);

  return { id: docRef.id, ...data };
};

/**
 * Gets all documents
 */
export const getAllDocuments = async <
  T extends Record<string, any>
>(
  collectionName: string
): Promise<(T & { id: string })[]> => {
  const snapshot = await db
    .collection(collectionName)
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Record<string, any>),
  })) as (T & { id: string })[];
};

/**
 * Gets document by ID
 */
export const getDocumentById = async <
  T extends Record<string, any>
>(
  collectionName: string,
  id: string
): Promise<(T & { id: string }) | null> => {
  const doc = await db
    .collection(collectionName)
    .doc(id)
    .get();

  if (!doc.exists) {
    return null;
  }

  return {
    id: doc.id,
    ...(doc.data() as Record<string, any>),
  } as T & { id: string };
};

/**
 * Updates document
 */
export const updateDocument = async <
  T extends Record<string, any>
>(
  collectionName: string,
  id: string,
  data: Partial<T>
): Promise<T & { id: string }> => {
  const docRef = db.collection(collectionName).doc(id);

  await docRef.update(data as Record<string, any>);

  const updatedDoc = await docRef.get();

  return {
    id: updatedDoc.id,
    ...(updatedDoc.data() as Record<string, any>),
  } as T & { id: string };
};

/**
 * Deletes document
 */
export const deleteDocument = async (
  collectionName: string,
  id: string
): Promise<void> => {
  await db.collection(collectionName).doc(id).delete();
};