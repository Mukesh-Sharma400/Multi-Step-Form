import assert from "node:assert/strict";
import { test } from "node:test";
import {
  completedSteps,
  formatPrice,
  summarise,
  validateInfo,
} from "./order.mjs";

const info = { name: "Asha", email: "asha@example.com", phone: "+1 234 567 890" };

test("adds up monthly and yearly prices", () => {
  const order = { plan: "pro", addOns: ["profile", "online"] };
  assert.equal(summarise({ ...order, billing: "monthly" }).total, 18);
  assert.equal(summarise({ ...order, billing: "yearly" }).total, 180);
  assert.equal(formatPrice(180, "yearly"), "$180/yr");
});

test("an empty order has no lines", () => {
  assert.deepEqual(summarise({ plan: null, addOns: [], billing: "monthly" }), {
    lines: [],
    total: 0,
  });
});

test("validates contact details", () => {
  assert.deepEqual(validateInfo(info), {});
  assert.deepEqual(Object.keys(validateInfo({ name: " ", email: "", phone: "" })), [
    "name",
    "email",
    "phone",
  ]);
  assert.ok(validateInfo({ ...info, email: "asha@example" }).email);
  for (const phone of ["12345", "call me 1234567", "1234567890123456"]) {
    assert.ok(validateInfo({ ...info, phone }).phone, phone);
  }
});

test("unlocks steps in order", () => {
  assert.equal(completedSteps({ ...info, name: "", plan: "pro" }), 0);
  assert.equal(completedSteps({ ...info, plan: null }), 1);
  assert.equal(completedSteps({ ...info, plan: "pro" }), 3);
});
