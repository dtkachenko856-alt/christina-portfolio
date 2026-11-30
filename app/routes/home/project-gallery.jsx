import { useState } from 'react';
import { Link } from '~/components/link';
import { Text } from '~/components/text';
import projectCaptures from './project-captures.json';
import styles from './project-detail.module.css';

export function ProjectGallery({ project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const captures = projectCaptures[project.id];
  const active = captures[activeIndex];

  return (
    <section className={styles.gallery} aria-label="Project gallery">
      <figure className={styles.artwork} id="project-gallery-preview" aria-live="polite">
        <img
          className={styles.preview}
          src={active.src}
          alt={`${active.title} on the ${project.title} site`}
          width="1280"
          height="800"
        />
        <Text as="figcaption" size="s" className={styles.captureCaption}>
          <span>{active.title}</span>
          <Link href={active.source}>Source page</Link>
        </Text>
      </figure>
      <div
        className={styles.thumbnails}
        role="group"
        aria-label="Choose a project screenshot"
      >
        {captures.map(({ src, title }, index) => (
          <button
            className={styles.thumbnail}
            type="button"
            key={src}
            aria-pressed={activeIndex === index}
            aria-controls="project-gallery-preview"
            onClick={() => setActiveIndex(index)}
          >
            <img
              className={styles.thumbnailPreview}
              src={src}
              alt=""
              width="1280"
              height="800"
              loading="lazy"
            />
            <span>{title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
