'use client'

import { motion } from "framer-motion"
import Link from "next/link"

type Project = {
  name: string
  tagline: string
  body: string
  stack: string
  href: string
}

const projects: Project[] = [
  {
    name: "lay",
    tagline: "Composable observation algebra",
    body:
      "A zero-dependency TypeScript lens algebra where mapping layers disappear: one physical entity, many precise views, all writable through focused observation.",
    stack: "TypeScript · React · Lens algebra",
    href: "https://github.com/minamorl/lay",
  },
  {
    name: "root-core",
    tagline: "Durable Root commit kernel",
    body:
      "A Root-first state kernel for durable commits, event normalization, structural rewrite, and executable invariants. The boundary object is the system.",
    stack: "TypeScript · Event sourcing · Algebraic state",
    href: "https://github.com/minamorl/root-core",
  },
  {
    name: "beryl",
    tagline: "Ruby workflows over Root + Lay",
    body:
      "A Ruby-native workflow gem: create one Root, let tasks observe it through Lay, compose sequence / parallel / rescue flows, and commit success back into the same entity.",
    stack: "Ruby · Workflow · Root / Lay / State",
    href: "https://github.com/minamorl/beryl",
  },
]

function FloatingMark() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute text-white/10 font-mono text-sm md:text-base"
          initial={{ opacity: 0, x: 80 + index * 86, y: 80 + Math.sin(index) * 140 }}
          animate={{ opacity: [0.05, 0.22, 0.05], y: [80 + Math.sin(index) * 140, 110 + Math.cos(index) * 160] }}
          transition={{ duration: 8 + index * 0.4, repeat: Infinity, repeatType: "mirror" }}
        >
          {index % 3 === 0 ? "Root" : index % 3 === 1 ? "Lay" : "Beryl"}
        </motion.div>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 + index * 0.08 }}
      className="group border border-white/12 bg-white/[0.045] p-6 backdrop-blur-sm hover:border-cyan-300/60 hover:bg-white/[0.075] transition-all"
    >
      <Link href={project.href} target="_blank" rel="noopener noreferrer" className="block">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-white">{project.name}</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.22em] text-cyan-200/80">{project.tagline}</p>
          </div>
          <span className="text-white/30 group-hover:text-cyan-200 transition-colors">↗</span>
        </div>
        <p className="mt-6 text-sm leading-7 text-slate-300">{project.body}</p>
        <p className="mt-6 font-mono text-xs text-slate-400">{project.stack}</p>
      </Link>
    </motion.article>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(244,63,94,0.18),transparent_30%),linear-gradient(135deg,#020617,#0f172a_48%,#111827)]" />
      <FloatingMark />

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-20 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-200/80"
        >
          minamorl / independent mathematician / AI systems architect
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="mt-8 max-w-5xl text-5xl font-semibold tracking-[-0.05em] text-white md:text-7xl lg:text-8xl"
        >
          I formalize hidden structures and turn them into working systems.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mt-8 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl"
        >
          I build software from mathematical structure: lenses for observation, roots for durable identity,
          and workflows that make abstraction operational. Not merely engineering — executable formalism.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link className="border border-cyan-300/60 px-5 py-3 text-sm font-medium text-cyan-100 hover:bg-cyan-300/10 transition-colors" href="https://github.com/minamorl" target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
          <Link className="border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors" href="https://linkedin.com/in/minamorl" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </Link>
          <Link className="border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors" href="https://x.com/minamorl" target="_blank" rel="noopener noreferrer">
            X
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid max-w-4xl gap-3 border-l border-cyan-300/40 pl-5 font-mono text-sm text-slate-300 md:grid-cols-3"
        >
          <p>Lay: observation without mapper layers</p>
          <p>Root Core: identity through commits</p>
          <p>Beryl: workflows over one entity</p>
        </motion.div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

      <footer className="relative border-t border-white/12 bg-white/[0.02] backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
            © 2026 minamorl
          </p>
          <Link
            href="https://github.com/minamorl"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400 hover:text-cyan-200 transition-colors"
          >
            GitHub ↗
          </Link>
        </div>
      </footer>
    </main>
  )
}
