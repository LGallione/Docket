/**
 * Contractor bill rate from pay rate and additive markups.
 *
 * Each markup is a decimal fraction of pay (e.g. 0.12 = 12%).
 * Bill rate = payRate × (1 + payroller + curator + supplier + platformFee).
 *
 * @param {number} payRate - Contractor pay rate (e.g. hourly).
 * @param {object} markups
 * @param {number} markups.payroller - Payroller markup (decimal).
 * @param {number} markups.curator - Curator markup (decimal).
 * @param {number} markups.supplier - Supplier markup (decimal).
 * @param {number} [markups.platformFee=0.02] - Platform fee (decimal); defaults to 0.02 if omitted.
 * @returns {number} Bill rate before rounding.
 */
function calculateBillRate(payRate, markups) {
  const { payroller, curator, supplier } = markups;
  const platformFee = markups?.platformFee ? markups.platformFee : 0.02;
  const markupSum = payroller + curator + supplier + platformFee;
  return payRate * (1 + markupSum);
}

/**
 * Sum of the four markups only (no pay rate applied).
 *
 * @param {object} markups
 * @param {number} markups.payroller
 * @param {number} markups.curator
 * @param {number} markups.supplier
 * @param {number} [markups.platformFee=0.02]
 * @returns {number}
 */
function sumMarkups(markups) {
  const { payroller, curator, supplier } = markups;
  const platformFee = markups?.platformFee ? markups.platformFee : 0.02;
  return payroller + curator + supplier + platformFee;
}

module.exports = {
  calculateBillRate,
  sumMarkups,
};
