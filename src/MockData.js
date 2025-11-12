import skin1 from "./assets/skin1.jpeg";
import skin2 from "./assets/skin2.jpeg";

export const MOCK_PREDICTIONS = [
  {
    id: 1,
    image: skin1,
    disease: "Skin Rash",
    confidence: 95, // You can keep it in percent form
    causes: [
      "Allergic reaction to soap or detergent",
      "Weather or heat sensitivity",
      "Bacterial or fungal infection"
    ],
    treatment:
      "Apply a mild moisturizer and hydrocortisone cream. Avoid scratching and keep the area clean.",
    date: "2025-11-03"
  },
  {
    id: 2,
    image: skin2,
    disease: "Eczema",
    confidence: 89,
    causes: [
      "Dry skin and irritation",
      "Genetic tendency towards allergies",
      "Exposure to harsh soaps"
    ],
    treatment:
      "Keep skin moisturized. Use gentle, fragrance-free cleansers. Consult a dermatologist for stronger topical creams.",
    date: "2025-11-02"
  }
];

