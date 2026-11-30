import demoNeon from '~/assets/demo-neon.jpg';
import demoNeonPlaceholder from '~/assets/demo-neon-placeholder.jpg';
import { Image } from '~/components/image';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Image',
};

const imageData = {
  alt: 'An abstract purple and pink neon thing',
  src: demoNeon,
  width: 960,
  height: 540,
  placeholder: demoNeonPlaceholder,
};

const Story = args => (
  <StoryContainer>
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0px, 960px)' }}>
      <Image alt="An abstract purple and pink neon thing" {...imageData} {...args} />
    </div>
  </StoryContainer>
);

export const Default = Story.bind({});

Default.args = {
  ...imageData,
};

export const Reveal = Story.bind({});

Reveal.args = {
  ...imageData,
  reveal: true,
};
