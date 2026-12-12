import { additionalCourses, courses } from "./content";
import { courseDetails } from "./course-details";
import { trainingCategories } from "./training-categories";

export function coursePath(slug: string) {
  return slug === "medication-management" ? "/medication-management" : `/training/${slug}`;
}

const competencyStatus: Record<string, string> = {
  anaphylaxis: "Optional practical assessment",
  "enteral-feeding": "Person-specific sign-off by arrangement",
  "cpap-bipap-training": "Separate assessment by arrangement",
  "epilepsy-awareness": "Separate assessment required for administration",
  "medication-management": "Separate assessment required for administration",
  "asthma-awareness": "Separate assessment required for administration",
  "tracheostomy-care-training": "Person-specific assessment required for independent care",
  "oxygen-safety-training": "Any assessment must be agreed separately",
  "suction-training": "Person-specific assessment required for independent suctioning",
  "paediatric-basic-life-support": "Formal assessment to be agreed separately",
  "autism-awareness-training": "No practical competency assessment",
  "communication-training": "No practical competency assessment",
  "duty-of-candour-training": "No practical competency assessment",
  "equality-diversity-inclusion": "No practical competency assessment",
};

export const catalogue = [...courses, ...additionalCourses].map(({ title, slug }) => {
  const category = trainingCategories.find(({ slugs }) => slugs.some((entry) => entry === slug));
  if (!category) throw new Error(`Missing training category for ${slug}`);

  return {
    title,
    slug,
    href: coursePath(slug),
    categoryId: category.id,
    details: courseDetails[slug],
    competency: competencyStatus[slug] ?? "Ask about assessment",
  };
});

export type CatalogueCourse = (typeof catalogue)[number];
