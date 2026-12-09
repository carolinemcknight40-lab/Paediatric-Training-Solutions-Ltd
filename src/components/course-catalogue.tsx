"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { CatalogueCourse } from "@/data/catalogue";
import { CourseArt } from "./course-art";
import styles from "./catalogue.module.css";

function words(input: string) {
  return input.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function CourseCatalogue({ courses }: { courses: CatalogueCourse[] }) {
  const [query, setQuery] = useState("");
  const terms = words(query).split(" ").filter(Boolean);
  const results = courses.filter(({ title, details }) => {
    if (!terms.length) return true;
    const searchable = words([title, details.overview, ...details.topics].join(" "));
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <div>
      <div className={styles.searchBar}>
        <div className={styles.searchField}>
          <label htmlFor="course-search">Search courses</label>
          <div className={styles.searchInput}>
            <Search size={18} aria-hidden="true" />
            <input id="course-search" type="search" value={query}
              placeholder="Search by course name or topic"
              onChange={(event) => setQuery(event.target.value)}
              aria-controls="course-results" />
          </div>
        </div>
        <p role="status">{results.length} {results.length === 1 ? "course" : "courses"}</p>
      </div>
      <div id="course-results" className={styles.grid}>
        {results.map(({ title, slug, href, details }) => (
          <article className={styles.card} key={slug}>
            <Link href={href} className={styles.cardLink}>
              <CourseArt slug={slug} decorative />
              <div className={styles.cardBody}>
                <h2>{title}</h2>
                <p>{details.overview}</p>
                <span className={styles.cardAction}>View course <ArrowRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {results.length === 0 && (
        <div className={styles.empty}>
          <p>No courses match your search.</p>
          <button type="button" className="text-link" onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
    </div>
  );
}
