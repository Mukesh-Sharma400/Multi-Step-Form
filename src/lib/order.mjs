export const PLANS = [
  { id: "arcade", name: "Arcade", monthly: 9 },
  { id: "advanced", name: "Advanced", monthly: 12 },
  { id: "pro", name: "Pro", monthly: 15 },
];

export const ADD_ONS = [
  {
    id: "online",
    name: "Online service",
    detail: "Access to multiplayer games",
    monthly: 1,
  },
  {
    id: "storage",
    name: "Larger storage",
    detail: "Extra 1 TB of cloud saves",
    monthly: 2,
  },
  {
    id: "profile",
    name: "Customisable profile",
    detail: "Custom theme on your profile",
    monthly: 2,
  },
];

// Paying yearly costs ten months, so two are free.
const YEARLY_MONTHS = 10;

export const priceOf = ({ monthly }, billing) =>
  billing === "yearly" ? monthly * YEARLY_MONTHS : monthly;

export const formatPrice = (amount, billing) =>
  `$${amount}/${billing === "yearly" ? "yr" : "mo"}`;

/** The chosen plan and add-ons as { id, name, price } lines, plus the total. */
export function summarise({ plan, addOns, billing }) {
  const lines = [
    ...PLANS.filter(({ id }) => id === plan),
    ...ADD_ONS.filter(({ id }) => addOns.includes(id)),
  ].map((item) => ({
    id: item.id,
    name: item.name,
    price: priceOf(item, billing),
  }));
  return { lines, total: lines.reduce((sum, { price }) => sum + price, 0) };
}

/** Error messages by field name; empty when everything is valid. */
export function validateInfo({ name, email, phone }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name";

  if (!email.trim()) errors.email = "Enter your email address";
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = "Enter an email like name@example.com";
  }

  const digits = phone.replace(/\D/g, "").length;
  if (!phone.trim()) errors.phone = "Enter your phone number";
  else if (!/^\+?[\d\s().-]+$/.test(phone.trim()) || digits < 7 || digits > 15) {
    errors.phone = "Enter a number like +1 234 567 890";
  }
  return errors;
}

/** How many steps are complete, so later ones can't be opened too early. */
export function completedSteps(form) {
  if (Object.keys(validateInfo(form)).length > 0) return 0;
  return form.plan ? 3 : 1; // add-ons are optional
}
