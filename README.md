# Docket

Small Node.js utilities for contractor billing math.

## Rate calculator

`rate-calculator.js` exports:

- **`calculateBillRate(payRate, markups)`** — bill rate from pay rate and four decimal markups (e.g. `0.10` = 10%).
- **`sumMarkups(markups)`** — sum of those four markups.

Formula:

**bill rate = pay rate × (1 + payroller + curator + supplier + platformFee)**

The `markups` object should include `payroller`, `curator`, `supplier`, and optionally `platformFee`. If `platformFee` is omitted, it should default to **`0.02`**. An explicit **`platformFee` of `0`** must stay **`0`** (no platform fee).

### Example

```js
const { calculateBillRate } = require("./rate-calculator.js");

const bill = calculateBillRate(50, {
  payroller: 0.08,
  curator: 0.05,
  supplier: 0.03,
  platformFee: 0.02,
});
// 50 * (1 + 0.18) => 59
```

## Tests

Uses Node’s built-in test runner (Node 18+):

```bash
node --test rate-calculator.test.js
```

## TDD exercise (intentional bug)

The implementation currently contains a **deliberate bug**: when `platformFee` is **`0`**, it is treated like a missing value and replaced with **`0.02`**. That happens because the code uses a **truthy** check on `markups?.platformFee` (the ternary treats **`0`** as “falsy,” like **`undefined`**).

The tests describe the **correct** behavior. Some tests **fail** on purpose so you can practice **test-driven debugging**: run the suite, read the failures, fix the implementation, and confirm everything goes green.

---

After you fix the calculator, run `node --test rate-calculator.test.js` again; all tests should pass.
