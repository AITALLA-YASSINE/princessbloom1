const test = require("node:test");
const assert = require("node:assert/strict");
const { BELT_PRODUCT_ID, MAX_CART_QUANTITY, getShopifyCheckoutUrl } = require("../lib/shopify-checkout");

const belt = (quantity) => ({ id: BELT_PRODUCT_ID, quantity });

test("Shopify receives the exact selected quantity using its cart permalink", () => {
  for (const quantity of [1, 2, 3, MAX_CART_QUANTITY]) {
    assert.equal(
      getShopifyCheckoutUrl([belt(quantity)]),
      `https://paiement.princessbloom.fr/cart/60488255504709:${quantity}`,
    );
  }
});

test("Shopify checkout rejects invalid quantities and unmapped cart items", () => {
  for (const quantity of [0, -1, 1.5, "2", NaN, Infinity, MAX_CART_QUANTITY + 1]) {
    assert.equal(getShopifyCheckoutUrl([belt(quantity)]), null);
  }
  assert.equal(getShopifyCheckoutUrl([]), null);
  assert.equal(getShopifyCheckoutUrl([{ id: "princessbloom-ceinture-pack", quantity: 1 }]), null);
  assert.equal(getShopifyCheckoutUrl([belt(1), belt(2)]), null);
});

test("a code is sent to Shopify as a single discount parameter", () => {
  const url = new URL(getShopifyCheckoutUrl([belt(2)], " PRINCESSBLOOM5&storefront=true "));
  assert.deepEqual([...url.searchParams], [["discount", "PRINCESSBLOOM5&storefront=true"]]);
});
