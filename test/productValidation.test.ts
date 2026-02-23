import { createProductSchema } from "../src/api/v1/validation/productValidation";

describe("Product Validation", () => {
  test("Valid product passes", () => {
    const data = {
      name: "Laptop",
      sku: "ABC1234",
      quantity: 5,
      price: 999.99,
      category: "electronics",
    };

    const { error } = createProductSchema.validate(data);
    expect(error).toBeUndefined();
  });

  test("Invalid SKU fails", () => {
    const { error } = createProductSchema.validate({
      name: "Phone",
      sku: "abc1234",
      quantity: 5,
      price: 500,
      category: "electronics",
    });

    expect(error).toBeDefined();
  });

  test("Negative quantity fails", () => {
    const { error } = createProductSchema.validate({
      name: "Phone",
      sku: "ABC1234",
      quantity: -1,
      price: 500,
      category: "electronics",
    });

    expect(error).toBeDefined();
  });

  test("Invalid category fails", () => {
    const { error } = createProductSchema.validate({
      name: "Phone",
      sku: "ABC1234",
      quantity: 5,
      price: 500,
      category: "invalid",
    });

    expect(error).toBeDefined();
  });
});