import { CoursePage } from "@/components/course-page";
import { catalogue } from "@/data/catalogue";
import { pageMetadata } from "@/data/site";

const course = catalogue.find(({ slug }) => slug === "medication-management")!;
export const metadata = pageMetadata(course.href, "Medication Management Training", course.details.overview);

export default function MedicationManagement() {
  return <CoursePage course={course} />;
}
