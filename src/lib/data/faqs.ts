import { FAQ } from "@/lib/types";

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay for your convenience.",
    category: "Payment",
  },
  {
    id: "2",
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 3-5 business days within the continental US. Express shipping options are available at checkout.",
    category: "Shipping",
  },
  {
    id: "3",
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for unopened items in their original packaging. Contact our customer service team to initiate a return.",
    category: "Returns",
  },
  {
    id: "4",
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to most countries worldwide. International shipping times and costs vary by location.",
    category: "Shipping",
  },
  {
    id: "5",
    question: "How can I track my order?",
    answer:
      "Once your order ships, you'll receive a tracking number via email. You can also track your order through your account dashboard.",
    category: "Orders",
  },
];
