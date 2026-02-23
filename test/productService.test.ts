import * as repo from "../src/api/v1/repositories/firestoreRepositories";
import * as service from "../src/api/v1/services/productService";

jest.mock(
  "../src/api/v1/repositories/firestoreRepositories"
);

describe("Product Service", () => {
  test("Create product calls repository", async () => {
    (repo.createDocument as jest.Mock).mockResolvedValue({
      id: "1",
    });

    const result = await service.createProduct({
      name: "Laptop",
      sku: "ABC1234",
      quantity: 5,
      price: 1000,
      category: "electronics",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    expect(repo.createDocument).toHaveBeenCalled();
    expect(result.id).toBe("1");
  });

  test("Get product by ID returns null", async () => {
    (repo.getDocumentById as jest.Mock).mockResolvedValue(
      null
    );

    const result = await service.getProductById("1");

    expect(result).toBeNull();
  });
});