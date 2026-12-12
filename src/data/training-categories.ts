export const trainingCategories = [
  {
    id: "complex-care",
    title: "Complex care and clinical procedures",
    description: "Training on enteral feeding and respiratory support, including tracheostomy, oxygen safety, suction and non-invasive ventilation.",
    slugs: ["enteral-feeding", "tracheostomy-care-training", "oxygen-safety-training", "suction-training", "cpap-bipap-training"],
  },
  {
    id: "medication-safety",
    title: "Medication safety and emergency response",
    description: "Medicines management, recognition of deterioration and awareness of common clinical emergencies in care and education settings.",
    slugs: ["anaphylaxis", "epilepsy-awareness", "medication-management", "asthma-awareness", "paediatric-basic-life-support", "sepsis-awareness-training"],
  },
  {
    id: "safeguarding",
    title: "Safeguarding and professional practice",
    description: "Safeguarding levels 2 and 3, alongside duty of candour, mental capacity, record keeping and professional boundaries.",
    slugs: ["duty-of-candour-training", "mental-capacity-training", "professional-boundaries-training", "record-keeping-training", "safeguarding-children-level-2", "safeguarding-children-level-3"],
  },
  {
    id: "communication",
    title: "Communication, inclusion and transitions",
    description: "Autism awareness, communication, equality and diversity, and preparation for the move into adult services.",
    slugs: ["autism-awareness-training", "communication-training", "equality-diversity-inclusion", "transition-to-adult-services"],
  },
] as const;
