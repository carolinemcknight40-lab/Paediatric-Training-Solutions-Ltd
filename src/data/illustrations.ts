export type Illustration = {
  src: string;
  alt: string;
  position?: string;
};

const directory = "/images/illustrations";

export const illustrationDisclosure = "AI-generated illustrations for context only. They do not depict actual training sessions or provide clinical instruction.";

export const serviceIllustrations = {
  specialist: { src: `${directory}/classroom-healthcare-training.webp`, alt: "Illustration of a presenter speaking to a group about healthcare training" },
  consultancy: { src: `${directory}/healthcare-consultancy.webp`, alt: "Illustration of a clinical team discussing paperwork around a table" },
  competency: { src: `${directory}/tabletop-paediatric-assessment.webp`, alt: "Illustration of a group around a paediatric training mannequin on a table" },
  trainer: { src: `${directory}/clinical-skills-presentation.webp`, alt: "Illustration of a facilitator presenting clinical skills to a seated group" },
  bespoke: { src: `${directory}/complex-care-workshop.webp`, alt: "Illustration of a small group in a complex care workshop" },
} satisfies Record<string, Illustration>;

export const heroIllustration: Illustration = { src: `${directory}/specialist-complex-care-education.webp`, alt: "Illustration of a classroom discussion about specialist complex care" };

export const categoryIllustrations: Partial<Record<string, Illustration>> = {
  "complex-care": { src: `${directory}/non-invasive-ventilation.webp`, alt: "Illustration of a facilitator holding a mask and tubing next to a training mannequin", position: "47% 34%" },
  "medication-safety": { src: `${directory}/floor-emergency-response.webp`, alt: "Illustration of a group discussing emergency response beside a training mannequin" },
  communication: { src: `${directory}/inclusive-healthcare-education.webp`, alt: "Illustration of a presentation on inclusive healthcare education" },
};

type CourseIllustration = Illustration & { width: number; height: number };

export const courseIllustrations: Partial<Record<string, CourseIllustration>> = {
  anaphylaxis: { src: `${directory}/anaphylaxis-auto-injector.webp`, alt: "Illustration of learners looking at an auto-injector training device", width: 764, height: 337 },
  "asthma-awareness": { src: `${directory}/asthma-inhaler-spacer.webp`, alt: "Illustration of a presenter holding an inhaler and spacer near a mannequin", width: 764, height: 337 },
  "enteral-feeding": { src: `${directory}/enteral-feeding.webp`, alt: "Illustration of a training mannequin beside feeding equipment", width: 764, height: 336 },
  "epilepsy-awareness": { src: `${directory}/epilepsy-buccal-midazolam.webp`, alt: "Illustration of learners discussing rescue medication beside a mannequin", width: 764, height: 337 },
  "cpap-bipap-training": { src: `${directory}/non-invasive-ventilation.webp`, alt: "Illustration of a presenter holding a ventilation mask and tubing", width: 764, height: 336 },
  "oxygen-safety-training": { src: `${directory}/oxygen-equipment.webp`, alt: "Illustration of learners looking at a mask and oxygen cylinder", width: 764, height: 337 },
  "paediatric-basic-life-support": { src: `${directory}/floor-cpr-practice.webp`, alt: "Illustration of learners gathered around a paediatric resuscitation mannequin", width: 1440, height: 960, position: "50% 72%" },
};
