import { json } from '@remix-run/cloudflare';
import { useLoaderData } from '@remix-run/react';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import { projects } from './home/project-data';
import { ProjectGallery } from './home/project-gallery';
import styles from './home/project-detail.module.css';

export function loader({ params }) {
  const project = projects.find(({ id }) => id === params.project);

  if (!project) {
    throw new Response(null, { status: 404 });
  }

  return json({ project });
}

export function meta({ data }) {
  return data
    ? baseMeta({ title: data.project.title, description: data.project.description })
    : [{ title: 'Project not found' }];
}

export default function ProjectDetail() {
  const { project } = useLoaderData();

  return (
    <>
      <Section as="article" className={styles.detail} aria-labelledby="project-title">
        <Link href="/#projects" unstable_viewTransition={false}>
          Back to projects
        </Link>
        <header className={styles.header}>
          <Text as="p" size="s" className={styles.category}>
            {project.category}
          </Text>
          <Heading as="h1" level={2} id="project-title">
            {project.title}
          </Heading>
          <Text as="p" size="l">
            {project.description}
          </Text>
          <Link href={project.productUrl}>Visit {project.title}</Link>
        </header>
        <ProjectGallery key={project.id} project={project} />
        <section className={styles.content} aria-labelledby="goal">
          <Heading as="h2" level={4} id="goal">
            Project goal
          </Heading>
          <Text as="p">{project.goal}</Text>
        </section>
        <section className={styles.content} aria-labelledby="approach">
          <Heading as="h2" level={4} id="approach">
            How it works
          </Heading>
          <Text as="p">{project.approach}</Text>
        </section>
        {project.industryFocus && (
          <section className={styles.content} aria-labelledby="industry-focus">
            <Heading as="h2" level={4} id="industry-focus">
              Industry use case
            </Heading>
            <Text as="p" weight="medium">
              {project.industryFocus.industry}
            </Text>
            <Text as="p">{project.industryFocus.scenario}</Text>
            <Text as="p">{project.industryFocus.measurement}</Text>
          </section>
        )}
        <section className={styles.content} aria-labelledby="risks">
          <Heading as="h2" level={4} id="risks">
            Risks and mitigations
          </Heading>
          <dl className={styles.riskList}>
            {project.risks.map(({ risk, mitigation }) => (
              <div className={styles.risk} key={risk}>
                <Text as="dt" weight="medium">
                  {risk}
                </Text>
                <Text as="dd">{mitigation}</Text>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.content} aria-labelledby="success">
          <Heading as="h2" level={4} id="success">
            What success looks like
          </Heading>
          <Text as="p">{project.success}</Text>
        </section>
      </Section>
      <Footer />
    </>
  );
}
