import demoBlue from '~/assets/demo-blue.jpg';
import demoBluePlaceholder from '~/assets/demo-blue-placeholder.jpg';
import demoNeon from '~/assets/demo-neon.jpg';
import demoNeonPlaceholder from '~/assets/demo-neon-placeholder.jpg';
import { Model } from '~/components/model';
import { StoryContainer } from '../../../.storybook/story-container';
import { deviceModels } from './device-models';

export default {
  title: 'Model',
};

const modelStyle = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 };

export const Phone = () => (
  <StoryContainer padding={0}>
    <Model
      style={modelStyle}
      cameraPosition={{ x: 0, y: 0, z: 11.5 }}
      alt="Phone models"
      models={[
        {
          ...deviceModels.phone,
          position: { x: -0.6, y: 0.8, z: 0.1 },
          texture: {
            srcSet: `${demoBlue} 1920w`,
            placeholder: demoBluePlaceholder,
          },
        },
        {
          ...deviceModels.phone,
          position: { x: 0.6, y: -0.8, z: 0.4 },
          texture: {
            srcSet: `${demoNeon} 1920w`,
            placeholder: demoNeonPlaceholder,
          },
        },
      ]}
    />
  </StoryContainer>
);

export const Laptop = () => (
  <StoryContainer padding={0}>
    <Model
      style={modelStyle}
      cameraPosition={{ x: 0, y: 0, z: 8 }}
      alt="Laptop model"
      models={[
        {
          ...deviceModels.laptop,
          position: { x: 0, y: 0, z: 0 },
          texture: {
            srcSet: `${demoNeon} 1920w`,
            placeholder: demoNeonPlaceholder,
          },
        },
      ]}
    />
  </StoryContainer>
);
