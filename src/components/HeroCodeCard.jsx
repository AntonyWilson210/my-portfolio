import { TechIcon } from './TechIcon'

export function HeroCodeCard({ className = '' }) {
  return (
    <figure className={`code-window overflow-hidden ${className}`}>
      <figcaption className="sr-only">
        Java code profile snippet for Antony Wilson S: Java Full Stack Developer, stack Java,
        Spring Boot and React, based in Kallakurichi, Tamil Nadu, open to work.
      </figcaption>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-300/80" />
          <span className="size-2.5 rounded-full bg-teal-400/80" />
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-slate-400">
          <TechIcon name="java" className="size-3.5 text-teal-300" />
          Developer.java
        </span>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-slate-500">Java</span>
      </div>
      <pre
        className="overflow-x-auto p-4 font-mono text-[0.7rem] leading-6 text-slate-300 sm:text-[0.75rem]"
        aria-hidden="true"
      >
        <code>
          <span className="code-kw">public class</span> <span className="code-type">Developer</span>{' '}
          {'{'}
          {'\n'}
          {'  '}
          <span className="code-kw">private final</span> String name ={' '}
          <span className="code-str">&quot;Antony Wilson S&quot;</span>;{'\n'}
          {'  '}
          <span className="code-kw">private final</span> String role ={' '}
          <span className="code-str">&quot;Java Full Stack Developer&quot;</span>;{'\n'}
          {'  '}
          <span className="code-kw">private final</span> String[] stack = {'{ '}
          <span className="code-str">&quot;Java&quot;</span>,{' '}
          <span className="code-str">&quot;Spring Boot&quot;</span>,{' '}
          <span className="code-str">&quot;React&quot;</span> {'};'}
          {'\n'}
          {'  '}
          <span className="code-kw">private final</span> String location ={' '}
          <span className="code-str">&quot;Kallakurichi, Tamil Nadu&quot;</span>;{'\n'}
          {'  '}
          <span className="code-kw">private final boolean</span> openToWork ={' '}
          <span className="code-num">true</span>;{'\n'}
          {'\n'}
          {'  '}
          <span className="code-kw">public</span> String focus() {'{'}
          {'\n'}
          {'    '}
          <span className="code-kw">return</span>{' '}
          <span className="code-str">&quot;secure APIs + thoughtful UI&quot;</span>;{'\n'}
          {'  '}
          {'}'}
          {'\n'}
          {'}'}
        </code>
      </pre>
    </figure>
  )
}
