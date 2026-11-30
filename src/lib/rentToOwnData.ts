export interface RentToOwnProperty {
  title: string;
  location: string;
  referencePrice: string;
  referencePriceShort: string;
  offerPrice: string;
  offerPriceShort: string;
  savings: string;
  highlightNote: string;
  image: string;
  imageCaption: string;
  documentationNote: string;
}

export const RENT_TO_OWN_FLAGSHIP_PROPERTY: RentToOwnProperty = {
  title: "1 BHK Independent House",
  location: "Anna Nagar, Gundur, Trichy, Tamil Nadu",
  referencePrice: "₹20,99,000",
  referencePriceShort: "₹20.99 Lakh",
  offerPrice: "₹16,99,000",
  offerPriceShort: "₹16.99 Lakh",
  savings: "₹4,00,000",
  highlightNote: "Get your own home at a specially negotiated VVMS price.",
  image: "/images/turnkey-home.jpg",
  imageCaption:
    "Sample home visual for illustration until actual site photographs are supplied by the property owner.",
  documentationNote:
    "The ₹20.99 lakh reference price and ₹16.99 lakh offer price are subject to documented pricing verification and formal owner agreement.",
};

export interface RentToOwnStep {
  step: string;
  title: string;
  description: string;
}

export const RENT_TO_OWN_STEPS: RentToOwnStep[] = [
  {
    step: "STEP 1",
    title: "DISCOVER",
    description: "Find affordable homeownership opportunities through VVMS.",
  },
  {
    step: "STEP 2",
    title: "REGISTER",
    description: "Share your details and express interest in a property.",
  },
  {
    step: "STEP 3",
    title: "AFFORDABILITY ASSESSMENT",
    description:
      "VVMS understands your financial capacity and preferred payment structure.",
  },
  {
    step: "STEP 4",
    title: "PROPERTY MATCHING",
    description: "Get introduced to suitable participating property owners.",
  },
  {
    step: "STEP 5",
    title: "PAYMENT DISCUSSION",
    description:
      "Discuss down payment, monthly instalments and repayment tenure with the property owner.",
  },
  {
    step: "STEP 6",
    title: "LEGAL DOCUMENTATION",
    description:
      "Complete the required legal verification, agreement and registration process.",
  },
  {
    step: "STEP 7",
    title: "HOMEOWNERSHIP",
    description:
      "Move towards becoming a homeowner in accordance with the executed purchase agreement.",
  },
];

export interface RentToOwnFaq {
  question: string;
  answer: string;
}

export const RENT_TO_OWN_FAQS: RentToOwnFaq[] = [
  {
    question: "1. What is VVMS Rent to OWN?",
    answer:
      "VVMS Rent to OWN is a homeownership initiative by Veedu Veettumanai Santhai (VVMS) designed to help families currently living in rented houses move towards owning a home through specially negotiated property prices and direct owner-agreed instalment arrangements, with zero commission or brokerage charged by VVMS.",
  },
  {
    question: "2. Who can participate?",
    answer:
      "Individuals and families currently paying monthly rent—as well as property owners willing to offer negotiated prices and structured instalment options—can register their interest with VVMS.",
  },
  {
    question: "3. How much does the Trichy 1 BHK property cost?",
    answer:
      "The featured 1 BHK Independent House at Anna Nagar, Gundur, Trichy has a reference property price of ₹20,99,000 (₹20.99 lakh) and a VVMS special offer price of ₹16,99,000 (₹16.99 lakh), reflecting customer savings of ₹4,00,000, subject to documented pricing and owner agreement.",
  },
  {
    question: "4. Why is the VVMS offer price ₹16.99 lakh instead of ₹20.99 lakh?",
    answer:
      "Under the Rent to OWN initiative, VVMS partners directly with participating property owners to negotiate special affordable pricing below the reference price, without adding brokerage or commission margins.",
  },
  {
    question: "5. Can I pay through monthly instalments?",
    answer:
      "Yes, direct monthly instalment arrangements may be explored directly with the participating property owner. Exact instalment amounts, schedule, and tenure are subject to mutual agreement with the property owner.",
  },
  {
    question: "6. Is a down payment required?",
    answer:
      "Down payment requirements, if any, depend on the specific property and are discussed and finalized directly with the property owner during the payment discussion stage, subject to agreement.",
  },
  {
    question: "7. Will VVMS provide a bank loan?",
    answer:
      "VVMS is not a bank or loan provider and does not guarantee loan approval. This initiative focuses on direct owner-partnered pricing and instalment discussions, though buyers may independently explore eligible financing options where applicable.",
  },
  {
    question: "8. Does VVMS charge commission or brokerage?",
    answer:
      "No. Under the VVMS Rent to OWN initiative, VVMS follows a No Commission, No Brokerage approach.",
  },
  {
    question: "9. What documents are required?",
    answer:
      "Participants typically provide standard identity, address, and income/affordability details for assessment, while the property undergoes title and legal document verification prior to any purchase agreement. Exact documentation requirements depend on the agreed transaction structure.",
  },
  {
    question: "10. How is property ownership legally transferred?",
    answer:
      "Property ownership is legally transferred only upon completion of the required legal verification, executed purchase agreement, payment obligations, and formal government registration in accordance with the executed agreement.",
  },
];
