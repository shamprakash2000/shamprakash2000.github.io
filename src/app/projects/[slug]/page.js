import Link from "next/link";
import { notFound } from "next/navigation";
import data from "@/data/data";
import styles from "../../../styles/ProjectPage.module.css";

import { BASE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return data.projects.map((p) => ({ slug: p.slug }));
}

const find = (slug) => data.projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.subtitle} | Sham Prakash K`;
  const url = `${BASE_URL}/projects/${project.slug}/`;
  return {
    title,
    description: project.description,
    keywords: [...project.tags, project.title, "Sham Prakash K"],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.description,
      images: [{ url: `${BASE_URL}/images/og-banner.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description: project.description },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) notFound();

  const url = `${BASE_URL}/projects/${project.slug}/`;
  const others = data.projects.filter((p) => p.slug !== project.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.description,
      url,
      codeRepository: project.code,
      keywords: project.tags.join(", "),
      author: { "@type": "Person", name: data.name, url: BASE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE_URL}/#projects` },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/">Home</Link> / <Link href="/#projects">Projects</Link> / <span>{project.title}</span>
        </nav>

        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.sub}>{project.subtitle}</p>
        <p className={styles.desc}>{project.description}</p>

        <ul className={styles.tags} aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className={styles.tag}>{t}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.code && (
            <a href={project.code} target="_blank" rel="noopener noreferrer" className={styles.btn}>
              View on GitHub →
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.btn}>
              Live demo →
            </a>
          )}
        </div>

        <h2 className={styles.more}>More projects</h2>
        <ul className={styles.moreList}>
          {others.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}/`}>{p.title}</Link> — {p.subtitle}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
