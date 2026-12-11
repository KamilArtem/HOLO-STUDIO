import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  name: 'holo-studio',
  title: 'HOLO Insights CMS',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '1w2wdm8h',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
