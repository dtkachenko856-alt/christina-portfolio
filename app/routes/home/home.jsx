import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useEffect, useRef, useState } from 'react';
import { classes } from '~/utils/style';
import config from '~/config.json';
import styles from './home.module.css';
import { projectFilters, projects } from './project-data';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: config.role,
    description: `${config.name} is a senior software engineer focused on ${config.focus}.`,
  });
};

export const Home = () => {
  const [filter, setFilter] = useState('All');
  const [industry, setIndustry] = useState('');
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const categoryProjects =
    filter === 'All'
      ? projects
      : projects.filter(
          ({ category, tags }) => category === filter || tags.includes(filter)
        );

  const showIndustryFilter = filter === 'Benchmark' || filter === 'Model Evaluation';
  const industries = showIndustryFilter
    ? [
        ...new Set(
          categoryProjects.flatMap(project =>
            project.industryFocus ? [project.industryFocus.industry] : []
          )
        ),
      ]
    : [];
  const visibleProjects = industry
    ? categoryProjects.filter(project => project.industryFocus?.industry === industry)
    : categoryProjects;

  function selectCategory(category) {
    setFilter(category);
    setIndustry('');
  }

  useEffect(() => {
    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    indicatorObserver.observe(intro.current);

    return () => {
      indicatorObserver.disconnect();
    };
  }, []);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <Profile />
      <Section
        as="section"
        className={classes(styles.section, styles.projectsSection)}
        id="projects"
        aria-labelledby="projects-title"
        tabIndex={-1}
      >
        <Heading as="h2" level={2} id="projects-title">
          Projects
        </Heading>
        <Text as="p">
          Case studies of live products, benchmarks, and model evaluation.
        </Text>
        <div
          className={styles.projectFilters}
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map(category => (
            <button
              type="button"
              key={category}
              aria-pressed={category === filter}
              aria-controls="project-results"
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {showIndustryFilter && (
          <label className={styles.industryFilter}>
            Industry focus
            <select
              value={industry}
              aria-controls="project-results"
              onChange={event => setIndustry(event.target.value)}
            >
              <option value="">All industries</option>
              {industries.map(option => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        )}
        <div className={styles.projectGrid} id="project-results">
          {visibleProjects.map(
            ({ id, title, category, description, illustrationAlt, industryFocus }) => (
              <article className={styles.projectCard} key={id}>
                <figure className={styles.projectArtwork}>
                  <img
                    className={styles.projectPreview}
                    src={`/projects/${id}.jpg`}
                    alt={illustrationAlt ?? `${title} product preview`}
                    width="1280"
                    height="800"
                    loading="lazy"
                  />
                  {illustrationAlt && (
                    <Text as="figcaption" size="s" className={styles.illustrationCaption}>
                      AI-generated illustration
                    </Text>
                  )}
                </figure>
                <div className={styles.projectDetails}>
                  <Text as="p" size="s" className={styles.projectCategory}>
                    {[category, industryFocus?.industry].filter(Boolean).join(' | ')}
                  </Text>
                  <Heading as="h3" level={4}>
                    {title}
                  </Heading>
                  <Text as="p">{description}</Text>
                  <Link
                    href={`/projects/${id}`}
                    aria-label={`Read more about ${title}`}
                    unstable_viewTransition={false}
                  >
                    Read more
                  </Link>
                </div>
              </article>
            )
          )}
        </div>
      </Section>
      <Section
        as="section"
        className={styles.section}
        id="contact"
        aria-labelledby="contact-title"
        tabIndex={-1}
      >
        <Heading as="h2" level={2} id="contact-title">
          Contact
        </Heading>
        <Text as="p">
          Reach out about AI evaluation, benchmark development, or software engineering
          opportunities.
        </Text>
        <div className={styles.contactLinks}>
          <Button href={config.linkedinUrl} icon="link">
            Contact on LinkedIn
          </Button>
          <Button type="button" icon="github" secondary disabled>
            GitHub profile
          </Button>
        </div>
      </Section>
      <Footer />
    </div>
  );
};
