const react = require('eslint-plugin-react');

module.exports = [
  { ignores: ['node_modules/**'] },
  {
    files: ['**/*.{js,jsx}'],
    plugins: { react },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { require: 'readonly', console: 'readonly', setInterval: 'readonly', clearInterval: 'readonly', module: 'writable' },
    },
    rules: {
      ...react.configs.recommended.rules,
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
    },
    settings: { react: { version: 'detect' } },
  },
];
