// Facts shown in the home page "Why trust us" section. Only put a fact here
// once Amit has confirmed it; a null value hides that card.

export const trust = {
  // Name of the insurer behind our repair costs. Keep null until Amit confirms
  // in writing that our agreement allows us to name them publicly.
  insurerName: null as string | null,

  // Amazon track record. The card shows only once Amit gives real numbers
  // from Seller Central (orders sold, rating) and the storefront link.
  amazon: {
    ordersSold: null as number | null,
    rating: null as number | null,
    storefrontUrl: null as string | null,
  },
};
