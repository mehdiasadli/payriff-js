import { expect, test } from "vitest";
import { Payriff } from "../index";

test("Payriff client initializes correctly", () => {
  const client = new Payriff({ secretKey: "test_key", merchantId: "test_merchant" });
  expect(client).toBeDefined();
  expect(client).toBeInstanceOf(Payriff);
  expect(client.v2).toBeDefined();
  expect(client.v3).toBeDefined();
});

test("Payriff throws if secretKey is missing", () => {
  expect(() => new Payriff({ secretKey: "" })).toThrow();
});
