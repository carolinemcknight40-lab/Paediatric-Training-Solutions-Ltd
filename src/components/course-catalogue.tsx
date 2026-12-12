"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogueCourse } from "@/data/catalogue";
import { categoryIllustrations } from "@/data/illustrations";
import { trainingCategories } from "@/data/training-categories";
import styles from "./catalogue.module.css";

function words(input: string) {
  return input.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function CourseCatalogue({ courses }: { courses: CatalogueCourse[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const terms = words(query).split(" ").filter(Boolean);
  const results = courses.filter(({ title, details, categoryId }) => {
    if (category && category !== categoryId) return false;
    if (!terms.length) return true;
    const searchable = words([title, details.overview, ...details.topics].join(" "));
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <div>
      <div className={styles.searchBar}>
        <div className={styles.searchField}>
          <label htmlFor="course-search">Search courses</label>
          <input id="course-search" type="search" value={query}
            placeholder="Search by course name or topic"
            onChange={(event) => setQuery(event.target.value)}
            aria-controls="course-results" />
        </div>
        <div className={styles.searchField}>
          <label htmlFor="course-category">Filter by category</label>
          <select id="course-category" value={category} onChange={(event) => setCategory(event.target.value)} aria-controls="course-results">
            <option value="">All categories</option>
            {trainingCategories.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
        </div>
        <p role="status">{results.length} {results.length === 1 ? "course" : "courses"}</p>
      </div>
      <div id="course-results" className={styles.directory}>
        {trainingCategories.map(({ id, title, description }) => {
          const illustration = categoryIllustrations[id];
          const rows = results.filter(({ categoryId }) => categoryId === id);
          if (!rows.length) return null;
          return (
            <section id={id} className={styles.category} aria-labelledby={`${id}-heading`} key={id}>
              <div className={styles.categoryIntro} data-text-only={!illustration || undefined}>
                {illustration && (
                  <figure className={styles.categoryFigure}>
                    <div className={`editorial-photo ${styles.categoryImage}`}>
                      <Image src={illustration.src} alt={illustration.alt} fill sizes="(max-width: 620px) 90vw, 400px" />
                    </div>
                    <figcaption>AI-generated illustration</figcaption>
                  </figure>
                )}
                <div>
                  <h3 id={`${id}-heading`}>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
              <div className={styles.tableScroll} tabIndex={0} role="region" aria-labelledby={`${id}-heading`}>
                <table className={styles.courseTable} aria-labelledby={`${id}-heading`}>
                  <thead><tr><th scope="col">Course</th><th scope="col">Competency assessment</th><th scope="col">Details</th></tr></thead>
                  <tbody>
                    {rows.map(({ title, slug, href, competency }) => (
                      <tr key={slug}>
                        <th scope="row">{title}</th>
                        <td>{competency}</td>
                        <td>
                          <Link href={href} className={styles.courseLink} aria-label={`View Course: ${title}`}>
                            View Course <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
      {!results.length && (
        <div className={styles.empty}>
          <p>No courses match your search and category.</p>
          <button type="button" className="text-link" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
