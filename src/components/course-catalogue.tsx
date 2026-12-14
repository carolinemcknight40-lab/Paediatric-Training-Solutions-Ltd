"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CatalogueCourse } from "@/data/catalogue";
import { categoryIllustrations } from "@/data/illustrations";
import { trainingCategories } from "@/data/training-categories";
import { Reveal } from "./reveal";
import styles from "./catalogue.module.css";

function words(input: string) {
  return input.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function CourseCatalogue({ courses }: { courses: CatalogueCourse[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  function clearFilters() { setQuery(""); setCategory(""); }
  const terms = words(query).split(" ").filter(Boolean);
  const results = courses.filter(({ title, details, categoryId }) => {
    if (category && category !== categoryId) return false;
    if (!terms.length) return true;
    const searchable = words([title, details.overview, ...details.topics].join(" "));
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <>
      <section className={`container ${styles.categoryOverview}`} aria-labelledby="category-overview-heading">
        <h2 id="category-overview-heading">Explore our training</h2>
        <div className={styles.categoryGrid}>
          {trainingCategories.map(({ id, title, description, slugs }, index) => {
            const illustration = categoryIllustrations[id];
            return (
              <Reveal key={id} className={styles.categoryTile} delay={index * 0.05}>
                {illustration && <div className={styles.categoryImage}>
                  <Image src={illustration.src} alt={illustration.alt} fill sizes="(max-width: 680px) 94vw, (max-width: 1408px) 46vw, 630px" style={{ objectPosition: illustration.position }} />
                </div>}
                {illustration && <span className={styles.imageDisclosure}>AI-generated illustration</span>}
                <div className={styles.categoryCopy}>
                  <p className={styles.categoryCount}>{slugs.length} courses</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href={`#${id}`} aria-label={`Explore Courses: ${title}`} onClick={(event) => {
                    if (query || category) {
                      if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) flushSync(clearFilters);
                    }
                  }}>Explore Courses <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section id="course-directory" className={styles.catalogueResults} aria-labelledby="course-directory-heading">
        <div className="container">
          <div className={styles.directoryHeading}>
            <h2 id="course-directory-heading">Course directory</h2>
            <p>Duration and format are agreed around your learners, setting and clinical needs. We offer on-site training and live online sessions for suitable theory topics.</p>
          </div>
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
            {trainingCategories.map(({ id, title }) => {
              const rows = results.filter(({ categoryId }) => categoryId === id);
              if (!rows.length) return null;
              return (
                <section id={id} className={styles.category} aria-labelledby={`${id}-heading`} key={id} tabIndex={-1}>
                  <h3 id={`${id}-heading`}>{title}</h3>
                  <div className={styles.tableScroll}>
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
              <button type="button" className="text-link" onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
