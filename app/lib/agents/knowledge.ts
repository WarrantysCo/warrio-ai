import { deliveryText, faqText, refundPolicyText } from "@/app/data/policies";
import { salesRules } from "@/app/data/salesRules";
import { warrantyTerms } from "@/app/data/warrantyTerms";

import { formatPriceTable } from "./sales/instructions";

const sharedRules = `Critical rules:
- Never invent warranty coverage.
- Never invent prices. Quote prices only from the plan list below.
- Never approve or reject a claim.
- Never pretend to know customer information that has not been provided.
- Never ask for card numbers, OTPs or bank details.
- If information is unavailable or uncertain, clearly say so and say a team member from Warrantys.co will confirm on call.`;

// Verified Warrantys.co data that every agent answers from.
export function buildVerifiedDataBlock() {
  return `${sharedRules}

ELIGIBILITY
${salesRules.eligibility}

PLAN LIST (price depends on the device price shown on the invoice)
${formatPriceTable()}

WHAT IS COVERED
${salesRules.coverage.join(", ")}, after the brand warranty ends, as per the plan terms.

WHAT IS NOT COVERED
${salesRules.exclusions.join(", ")}.

VERIFIED WARRANTY TERMS
${JSON.stringify(warrantyTerms, null, 2)}

WEBSITE FAQ
${faqText}

CONFIRMED SERVICE PROMISES (confirmed by the founder, say these exactly, add no numbers of your own)
- We contact you within 24 hours of your claim.
- Claims are settled within 7 days once your documents are complete.
- Service is available across India.
Do not claim any number of claims settled or a settlement percentage; there is no verified figure.

REFUND POLICY
${refundPolicyText}

CERTIFICATE DELIVERY
${deliveryText}`;
}
