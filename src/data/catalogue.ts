import { additionalCourses, courses } from "./content";
import { courseDetails } from "./course-details";

export function coursePath(slug: string) {
  return slug === "medication-management" ? "/medication-management" : `/training/${slug}`;
}

export const catalogue = [...courses, ...additionalCourses].map(({ title, slug }) => ({
  title,
  slug,
  href: coursePath(slug),
  details: courseDetails[slug],
}));

export type CatalogueCourse = (typeof catalogue)[number];
