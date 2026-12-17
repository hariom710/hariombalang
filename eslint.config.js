import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

// ESLint 9 flat configuration. Supersedes the legacy .eslintrc.cjs, which is retained
// for historical traceability. Rule decisions are documented inline.
export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'test-results/**', 'playwright-report/**'],
  },
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,

      // React 19 no longer performs PropTypes validation on function components.
      // Keeping this rule would demand ~67 annotations that have no runtime effect.
      'react/prop-types': 'off',

      // R3F/Three.js elements use Three.js props directly; these are valid, not typos.
      'react/no-unknown-property': ['error', {
        ignore: [
          'angle', 'args', 'castShadow', 'flatShading', 'groundColor', 'intensity',
          'object', 'options', 'penumbra', 'polygonOffset', 'polygonOffsetFactor',
          'position', 'position-y', 'receiveShadow', 'rotation', 'rotation-y',
          'shadow-mapSize',
        ],
      }],

      // Preserve the legacy hooks coverage. The additional compiler-oriented rules in
      // eslint-plugin-react-hooks 7 are not enabled pending a separate assessment.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // Fast Refresh is a development-only advisory. The intentional SectionWrapper HOC
      // and shared motion-variant exports require an architecture change (Phase 06) to
      // restructure; this phase does not alter component export contracts.
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    // Config files and tests run in Node, not the browser.
    files: ['*.config.js', '*.config.cjs', '**/*.config.js', 'tests/**/*.js', 'tests/**/*.jsx'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
]
