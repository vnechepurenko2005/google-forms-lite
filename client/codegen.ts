import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'http://localhost:4000',
  documents: ['src/**/*.graphql'],
  generates: {
    'src/app/api/generatedApi.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-rtk-query'
      ],
      config: {
        importBaseApiFrom: './baseApi',
        importBaseApiAlternateName: 'baseApi',
        exportHooks: true,
      },
    },
  },
};

export default config;