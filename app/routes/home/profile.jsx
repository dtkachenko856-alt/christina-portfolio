import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import config from '~/config.json';
import styles from './profile.module.css';

const experience = [
  {
    company: 'Bloomberg Businessweek L.P.',
    title: 'Senior Software Engineer | AI Evaluation & Benchmarking',
    dates: 'Jun 2022 to Oct 2026',
    workMode: 'Remote',
    summary:
      'Built reproducible workflows for evaluating AI-assisted coding and technical reasoning. Designed benchmark tasks with reference implementations and edge-case tests, assessed coding agents across repository and debugging workflows, and documented recurring failures using structured scoring and execution results.',
  },
  {
    company: 'Fiserv',
    title: 'Senior Software Engineer | Backend Systems & Quality Engineering',
    dates: 'Sep 2016 to Jul 2020',
    workMode: 'Remote',
    summary:
      'Built backend services for financial processing and automated tests for transaction workflows and failure recovery. Investigated production issues using logs, SQL queries, and reproducible test scenarios.',
  },
  {
    company: 'DXC Technology',
    title: 'Software Engineer | Enterprise Applications',
    dates: 'Mar 2012 to Sep 2016',
    workMode: 'Hybrid',
    summary:
      'Developed backend services and system integrations for enterprise workflows and data exchange. Translated business requirements into software with clearly defined behavior.',
  },
  {
    company: 'Intuit',
    title: 'Software Engineer',
    dates: 'May 2008 to Mar 2012',
    workMode: 'Hybrid',
    summary:
      'Developed financial application features, including business logic, database queries, and input validation. Diagnosed defects, expanded regression coverage, and worked with engineering and QA teams on release validation.',
  },
];

const education = [
  {
    school: 'William & Mary',
    mark: '/education/william-mary-cypher.jpg',
    markAlt: 'Gold crowned William & Mary cypher',
    markBleed: true,
    degree: "Master's degree in Computer Science",
    dates: '2020 to 2022',
  },
  {
    school: 'Christopher Newport University',
    mark: '/education/cnu-sails.png',
    markAlt: 'Christopher Newport University blue sails',
    degree: "Bachelor's degree in Computer Science",
    dates: '2004 to 2008',
  },
];

const skills = [
  'AI evaluation',
  'LLM benchmarking',
  'Coding agents',
  'Python',
  'Test automation',
  'Backend development',
  'SQL',
  'Docker',
  'Machine learning',
  'Regression testing',
];

export function Profile() {
  return (
    <>
      <Section
        as="section"
        className={styles.section}
        id="about"
        aria-labelledby="about-title"
        tabIndex={-1}
      >
        <Heading as="h2" level={2} id="about-title">
          About
        </Heading>
        <Text as="p" size="s" className={styles.meta}>
          {config.location}
        </Text>
        <Text as="p" size="l">
          I'm a software engineer with a background in financial applications, enterprise
          systems, and backend development. I now focus on AI evaluation, LLM
          benchmarking, and coding agents.
        </Text>
        <Text as="p">
          I use code review, automated testing, and structured analysis to assess whether
          model-generated code meets requirements, handles edge cases, and stays
          maintainable. I design programming benchmarks with clear specifications,
          reference solutions, and reproducible tests, and document failure patterns that
          can guide model improvements. I also evaluate how coding agents navigate
          repositories, use tools, debug, and recover from errors.
        </Text>
        <Text as="p">
          I'm interested in opportunities in AI engineering, model evaluation,
          coding-agent assessment, and benchmark development.
        </Text>
        <Heading as="h3" level={4}>
          Skills
        </Heading>
        <ul className={styles.skills}>
          {skills.map(skill => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </Section>

      <Section
        as="section"
        className={styles.section}
        id="experience"
        aria-labelledby="experience-title"
        tabIndex={-1}
      >
        <Heading as="h2" level={2} id="experience-title">
          Experience
        </Heading>
        <ol className={styles.entries}>
          {experience.map(({ company, title, dates, workMode, summary }) => (
            <li className={styles.entry} key={company}>
              <Heading as="h3" level={4}>
                {company}
              </Heading>
              <Text as="p">{title}</Text>
              <Text as="p" size="s" className={styles.meta}>
                {dates} | {workMode}
              </Text>
              <Text as="p">{summary}</Text>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        as="section"
        className={styles.section}
        id="education"
        aria-labelledby="education-title"
        tabIndex={-1}
      >
        <Heading as="h2" level={2} id="education-title">
          Education
        </Heading>
        <ul className={styles.entries}>
          {education.map(({ school, mark, markAlt, markBleed, degree, dates }) => (
            <li className={styles.entry} key={school}>
              <div className={styles.educationEntry}>
                <img
                  className={styles.schoolMark}
                  data-bleed={markBleed}
                  src={mark}
                  alt={markAlt}
                  width="64"
                  height="64"
                  loading="lazy"
                />
                <div className={styles.educationDetails}>
                  <Heading as="h3" level={4}>
                    {school}
                  </Heading>
                  <Text as="p">{degree}</Text>
                  <Text as="p" size="s" className={styles.meta}>
                    {dates}
                  </Text>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
