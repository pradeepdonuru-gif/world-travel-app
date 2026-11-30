// data/payments.js - With LIVE Rates
const PAYMENTS_DATA = {
  "India": { currency: "INR - Indian Rupee", symbol: "₹", cards: "Visa, Mastercard, RuPay, UPI", cash: "Cash widely", tipping: "5-10%" },
  "USA": { currency: "USD - US Dollar", symbol: "$", cards: "Visa, Mastercard, Amex", cash: "Cards mostly", tipping: "15-20%" },
  "UK": { currency: "GBP - British Pound", symbol: "£", cards: "Visa, Mastercard", cash: "Cards mostly", tipping: "10-15% optional" },
  "UAE": { currency: "AED - Dirham", symbol: "AED", cards: "Visa, Mastercard", cash: "Cash + Card both", tipping: "10% in restaurants" }
};

// LIVE CONVERTER - Needs API key from exchangerate-api.com
const EXCHANGE_API_KEY = "https://v6.exchangerate-api.com/v6/15a3aa2573abea27701c9848/latest/USD"; // <- ikkada nee key pettali

async function convertCurrency(amount, from, to) {
  const res = await fetch(`https://v6.exchangerate-api.com/v6/${EXCHANGE_API_KEY}/pair/${from}/${to}/${amount}`);
  const data = await res.json();
  return data.conversion_result;
}
