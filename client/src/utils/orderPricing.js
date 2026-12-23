// Price breakdown for one ordered item, used by every order-details table.
//   price      -> food price for one item (no addons)
//   addonTotal -> sum of addon prices for one item
//   total      -> (price + addonTotal) * quantity (the stored line total)
export function getItemPriceBreakdown(item) {
  const quantity = Number(item.quantity) || 1;
  const addonTotal = (item.addons || []).reduce(
    (sum, a) => sum + (parseFloat(a.price) || 0),
    0,
  );
  const total = parseFloat(item.price) || 0;
  // Older orders may have no basePrice: derive it from the line total.
  const price =
    item.basePrice !== undefined && item.basePrice !== null && item.basePrice !== ""
      ? parseFloat(item.basePrice) || 0
      : total / quantity - addonTotal;

  return { price, addonTotal, total };
}

export const formatMoney = (value) => `$${(Number(value) || 0).toFixed(2)}`;
