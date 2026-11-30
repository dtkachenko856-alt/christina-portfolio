import demoNeon from '~/assets/demo-neon.jpg';
import demoNeonPlaceholder from '~/assets/demo-neon-placeholder.jpg';
import demoBlue from '~/assets/demo-blue.jpg';
import { Carousel } from '~/components/carousel';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Carousel',
};

export const Images = () => (
  <StoryContainer>
    <Carousel
      style={{ maxWidth: 800, width: '100%' }}
      placeholder={demoNeonPlaceholder}
      images={[
        {
          src: demoNeon,
          alt: 'Neon pink and blue lights',
        },
        {
          src: demoBlue,
          alt: 'Geometric blue shapes',
        },
      ]}
      width={1920}
      height={1080}
    />
  </StoryContainer>
);
