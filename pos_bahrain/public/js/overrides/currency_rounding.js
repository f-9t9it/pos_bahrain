window.round_based_on_smallest_currency_fraction = function(value, currency, precision) {
var smallest_currency_fraction_value = flt(
frappe.model.get_value(":Currency", currency, "smallest_currency_fraction_value")
);
if (smallest_currency_fraction_value) {
var remainder_val = remainder(
value,
smallest_currency_fraction_value,
precision
);
if (Math.abs(remainder_val) > smallest_currency_fraction_value / 2) {
value += Math.sign(value) * (
smallest_currency_fraction_value - Math.abs(remainder_val)
);
} else {
value -= remainder_val;
}
} else {
value = _round(value);
}
return flt(value, precision);
}
