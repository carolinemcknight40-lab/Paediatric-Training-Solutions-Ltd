import { notFound } from "next/navigation";
import { CoursePage } from "@/components/course-page";
import { catalogue } from "@/data/catalogue";
import { pageMetadata } from "@/data/site";

type CoursePageProps = { params: Promise<{ slug: string }> };
const nestedCourses = catalogue.filter(({ slug }) => slug !== "medication-management");
export const dynamicParams = false;

export function generateStaticParams() {
  return nestedCourses.map(({ slug }) => ({ slug }));
}

async function getCourse({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = nestedCourses.find((item) => item.slug === slug);
  if (!course) notFound();
  return course;
}

export async function generateMetadata(props: CoursePageProps) {
  const course = await getCourse(props);
  return pageMetadata(course.href, course.title, course.details.overview);
}

export default async function TrainingCourse(props: CoursePageProps) {
  return <CoursePage course={await getCourse(props)} />;
}
