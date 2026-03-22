const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { calculateBillRate, sumMarkups } = require("./rate-calculator.js");

describe("calculateBillRate", () => {
  it("multiplies pay rate by one plus the sum of markups", () => {
    const bill = calculateBillRate(50, {
      payroller: 0.08,
      curator: 0.05,
      supplier: 0.03,
      platformFee: 0.02,
    });
    assert.equal(bill, 59);
  });

  it("returns pay rate when all markups including platform fee are zero", () => {
    assert.equal(
      calculateBillRate(75, {
        payroller: 0,
        curator: 0,
        supplier: 0,
        platformFee: 0,
      }),
      75
    );
  });

  it("honors explicit platform fee of zero alongside other markups", () => {
    const payRate = 48.5;
    const bill = calculateBillRate(payRate, {
      payroller: 0.1,
      curator: 0,
      supplier: 0,
      platformFee: 0,
    });
    assert.equal(bill, payRate * (1 + 0.1));
  });

  it("defaults platform fee to 0.02 when not passed", () => {
    const bill = calculateBillRate(50, {
      payroller: 0.08,
      curator: 0.05,
      supplier: 0.03,
    });
    assert.equal(bill, 59);
  });
});

describe("sumMarkups", () => {
  it("returns the sum of the four markups", () => {
    assert.equal(
      sumMarkups({
        payroller: 0.08,
        curator: 0.05,
        supplier: 0.03,
        platformFee: 0.02,
      }),
      0.18
    );
  });

  it("returns zero when all markups including platform fee are zero", () => {
    assert.equal(
      sumMarkups({
        payroller: 0,
        curator: 0,
        supplier: 0,
        platformFee: 0,
      }),
      0
    );
  });

  it("defaults platform fee to 0.02 when not passed", () => {
    assert.equal(
      sumMarkups({
        payroller: 0.08,
        curator: 0.05,
        supplier: 0.03,
      }),
      0.18
    );
  });
});
