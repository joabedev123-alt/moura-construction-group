"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { categoryLabel, projectCategories, type Project } from "@/lib/site";
import { Icon } from "@/components/Icon";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeIdRef = useRef<string | null>(null);
  const titleId = useId();

  const populated = projectCategories.filter((category) =>
    projects.some((project) => project.category === category.id),
  );
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const activeIndex = visible.findIndex((project) => project.id === activeId);
  const active = activeIndex >= 0 ? visible[activeIndex] : undefined;

  useEffect(() => {
    activeIdRef.current = active?.id ?? null;
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next = (activeIndex + delta + visible.length) % visible.length;
      setActiveId(visible[next]?.id ?? null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activeIndex, visible]);

  function open(project: Project) {
    setActiveId(project.id);
  }

  return (
    <div>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => {
            setFilter("all");
            setActiveId(null);
          }}
        >
          All
        </button>
        {populated.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={filter === category.id}
            onClick={() => {
              setFilter(category.id);
              setActiveId(null);
            }}
          >
            {category.label}
          </button>
        ))}
      </div>

      <ul className="project-grid">
        {visible.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              id={`project-trigger-${project.id}`}
              className="project-open"
              onClick={() => open(project)}
              aria-label={`Enlarge photo: ${project.title}`}
            >
              <Image
                className="loose-photo"
                src={project.image}
                alt={project.alt}
                width={project.width}
                height={project.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            </button>
            <article className="project-card">
              <div className="project-copy">
                <p className="eyebrow">{categoryLabel(project.category)}</p>
                <h2>{project.title}</h2>
                <p>{project.caption}</p>
                {project.city ? <p className="project-city">{project.city}</p> : null}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby={titleId}
        onClose={() => {
          const id = activeIdRef.current;
          setActiveId(null);
          if (id) document.getElementById(`project-trigger-${id}`)?.focus();
        }}
      >
        {active ? (
          <>
            {visible.length > 1 ? (
              <>
                <button
                  type="button"
                  className="lightbox-arrow lightbox-arrow-prev"
                  onClick={() => {
                    const next = (activeIndex - 1 + visible.length) % visible.length;
                    setActiveId(visible[next].id);
                  }}
                >
                  <Icon name="arrow-right" className="icon-back" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  className="lightbox-arrow lightbox-arrow-next"
                  onClick={() => {
                    const next = (activeIndex + 1) % visible.length;
                    setActiveId(visible[next].id);
                  }}
                >
                  <Icon name="arrow-right" />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            ) : null}
            <div className="lightbox-body">
              <div className="lightbox-bar">
                <button type="button" className="icon-button" onClick={() => dialogRef.current?.close()}>
                  <Icon name="x-lg" />
                  <span className="sr-only">Close</span>
                </button>
              </div>
              <div className="lightbox-stage">
                {active.videoUrl ? (
                  <video key={active.id} controls preload="none" playsInline poster={active.image}>
                    <source src={active.videoUrl} />
                  </video>
                ) : (
                  <Image
                    src={active.image}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="lightbox-image"
                  />
                )}
              </div>
              <div className="lightbox-copy">
                <h2 id={titleId}>{active.title}</h2>
                <p>{active.caption}</p>
                {active.city ? <p>{active.city}</p> : null}
                {active.reelUrl ? (
                  <a href={active.reelUrl} target="_blank" rel="noopener noreferrer">
                    Watch this reel
                  </a>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
