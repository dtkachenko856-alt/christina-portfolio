import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Link as RouterLink } from '@remix-run/react';
import { lazy, Suspense } from 'react';
import { useScrollToHash } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';
import config from '~/config.json';
import styles from './intro.module.css';

const DisplacementSphere = lazy(() =>
  import('./displacement-sphere').then(module => ({ default: module.DisplacementSphere }))
);

export function Intro({ id, sectionRef, scrollIndicatorHidden, ...rest }) {
  const titleId = `${id}-title`;
  const scrollToHash = useScrollToHash();
  const hydrated = useHydrated();

  const handleScrollClick = event => {
    event.preventDefault();
    scrollToHash(event.currentTarget.href);
  };

  return (
    <Section
      className={styles.intro}
      as="section"
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
      {...rest}
    >
      {hydrated && (
        <Suspense fallback={null}>
          <DisplacementSphere />
        </Suspense>
      )}
      <Transition in timeout={3000}>
        {({ visible, status }) => (
          <>
            <header className={styles.text}>
              <h1 className={styles.name} data-visible={visible} id={titleId}>
                <DecoderText text={config.name} delay={500} />
              </h1>
              <Heading level={1} as="p" className={styles.title} data-visible={visible}>
                {config.role}
              </Heading>
              <Text className={styles.focus} data-visible={visible} size="l" as="p">
                {config.focus}
              </Text>
            </header>
            <RouterLink
              to="/#about"
              className={styles.scrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>Scroll to About</VisuallyHidden>
            </RouterLink>
            <RouterLink
              to="/#about"
              className={styles.mobileScrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>Scroll to About</VisuallyHidden>
              <svg
                aria-hidden
                stroke="currentColor"
                width="43"
                height="15"
                viewBox="0 0 43 15"
              >
                <path d="M1 1l20.5 12L42 1" strokeWidth="2" fill="none" />
              </svg>
            </RouterLink>
          </>
        )}
      </Transition>
    </Section>
  );
}
