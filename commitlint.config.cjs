module.exports = {
  extends: ['@commitlint/config-conventional'],

  rules: {
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'style', 'docs', 'test', 'chore', 'perf'],
    ],
    'scope-empty': [2, 'never'],
  },

  prompt: {
    messages: {
      skip: 'pular',
      max: 'máx',
      min: 'mín',
      emptyWarning: 'não pode estar vazio',
      upperLimitWarning: 'acima do limite',
      lowerLimitWarning: 'abaixo do limite',
    },
  },
};
