const TECH_ICON_BY_NAME = {
  java: 'java',
  'core java': 'java',
  oops: 'java',
  'spring boot': 'springboot',
  springboot: 'springboot',
  maven: 'maven',
  'rest apis': 'rest',
  'rest api': 'rest',
  react: 'react',
  'react.js': 'react',
  tailwind: 'tailwind',
  'tailwind css': 'tailwind',
  mysql: 'mysql',
  git: 'git',
  github: 'github',
  eclipse: 'eclipse',
  'vs code': 'vscode',
  vite: 'vite',
  html5: 'html5',
  css3: 'css3',
  javascript: 'javascript',
  'javascript es6+': 'javascript',
}

export function techIconFor(name) {
  return TECH_ICON_BY_NAME[String(name).toLowerCase()] ?? null
}
