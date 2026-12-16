import { DiCss3, DiJava, DiJavascript1, DiReact } from 'react-icons/di'
import {
  SiApachemaven,
  SiEclipseide,
  SiGit,
  SiGithub,
  SiHtml5,
  SiMysql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { Code2, Waypoints } from 'lucide-react'

const ICONS = {
  java: DiJava,
  springboot: SiSpringboot,
  rest: Waypoints,
  maven: SiApachemaven,
  html5: SiHtml5,
  css3: DiCss3,
  javascript: DiJavascript1,
  react: SiReact,
  reactlegacy: DiReact,
  tailwind: SiTailwindcss,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  eclipse: SiEclipseide,
  vscode: VscVscode,
  vite: SiVite,
}

export function TechIcon({ name, className = 'size-4', ...props }) {
  const Icon = ICONS[name] ?? Code2
  return <Icon className={className} aria-hidden="true" focusable="false" {...props} />
}
