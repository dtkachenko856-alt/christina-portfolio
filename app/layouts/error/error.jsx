import { Heading } from '~/components/heading';
import { Text } from '~/components/text';
import styles from './error.module.css';

export function Error({ error }) {
  const notFound = error?.status === 404;

  return (
    <section className={styles.page} aria-labelledby="error-title">
      <Heading as="h1" level={2} id="error-title">
        {notFound ? 'Page not found' : 'Something went wrong'}
      </Heading>
      <Text as="p">
        {notFound ? 'The page you requested could not be found.' : 'Try refreshing the page or return to the homepage.'}
      </Text>
      <a href="/">Back to homepage</a>
    </section>
  );
}
