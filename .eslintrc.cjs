module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
  overrides: [
    {
      files: ['src/components/canvas/**/*.jsx'],
      rules: {
        'react/no-unknown-property': [
          'error',
          {
            ignore: [
              'intensity',
              'groundColor',
              'position',
              'angle',
              'penumbra',
              'castShadow',
              'receiveShadow',
              'shadow-mapSize',
              'object',
              'rotation',
              'position-y',
              'rotation-y',
              'args',
              'polygonOffset',
              'polygonOffsetFactor',
              'flatShading',
            ],
          },
        ],
      },
    },
  ],
}
