import { motion } from 'framer-motion'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { otherProjects } from '../../data/otherProjects'
import { profile } from '../../data/profile'
import { techStack } from '../../data/techStack'
import { useLanguage } from '../../hooks/useLanguage'

interface Line {
  type: 'cmd' | 'out'
  text: string
}

const PROMPT = 'visitor@axrordev:~$'

function buildHelp(lang: 'uz' | 'en') {
  return lang === 'uz'
    ? [
        'Mavjud buyruqlar:',
        '  help      — shu ro’yxatni ko’rsatadi',
        '  whoami    — men haqimda qisqacha',
        '  skills    — texnologiyalar ro’yxati',
        '  projects  — loyihalarim',
        '  contact   — bog’lanish ma’lumotlari',
        '  sudo hire-me — meni ishga oling :)',
        '  clear     — ekranni tozalash',
      ]
    : [
        'Available commands:',
        '  help      — show this list',
        '  whoami    — a bit about me',
        '  skills    — my tech stack',
        '  projects  — things I’ve built',
        '  contact   — how to reach me',
        '  sudo hire-me — hire me :)',
        '  clear     — clear the screen',
      ]
}

function runCommand(raw: string, lang: 'uz' | 'en'): string[] | 'clear' {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return []

  if (cmd === 'clear') return 'clear'
  if (cmd === 'help') return buildHelp(lang)

  if (cmd === 'whoami') {
    return lang === 'uz'
      ? [`${profile.name} — Full Stack va Game dasturchi, ${profile.location}.`]
      : [`${profile.name} — Full Stack & Game Developer, based in ${profile.location}.`]
  }

  if (cmd === 'skills' || cmd === 'stack' || cmd === 'cat stack.json') {
    return techStack.flatMap((g) => [`${g.id}:`, ...g.items.map((i) => `  - ${i}`)])
  }

  if (cmd === 'projects') {
    const names = otherProjects.map((p) => `  - ${p.name}`)
    return lang === 'uz'
      ? ['Loyihalarim:', ...names, 'Batafsil: #other-projects bo’limiga qarang.']
      : ['My projects:', ...names, 'See the #other-projects section for details.']
  }

  if (cmd === 'contact') {
    return [`email: ${profile.email}`, `telegram: ${profile.telegram.url}`, `github: ${profile.github.url}`]
  }

  if (cmd === 'sudo hire-me') {
    return lang === 'uz'
      ? ['[sudo] parol kerak emas — ruxsat berildi ✅', 'Pastga tushib, #contact orqali yozing!']
      : ['[sudo] password not required — permission granted ✅', 'Scroll down and reach out via #contact!']
  }

  return lang === 'uz' ? [`buyruq topilmadi: ${cmd}. "help" deb yozing.`] : [`command not found: ${cmd}. Type "help".`]
}

export function TerminalCard({ className = '' }: { className?: string }) {
  const { lang } = useLanguage()
  const [history, setHistory] = useState<Line[]>([
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: lang === 'uz' ? `${profile.name} — Full Stack va Game dasturchi` : `${profile.name} — Full Stack & Game Developer` },
    { type: 'cmd', text: 'help' },
    ...buildHelp(lang).map((text): Line => ({ type: 'out', text })),
  ])
  const [value, setValue] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [history])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = runCommand(value, lang)
    if (result === 'clear') {
      setHistory([])
    } else {
      setHistory((h) => [...h, { type: 'cmd', text: value }, ...result.map((text): Line => ({ type: 'out', text }))])
    }
    setValue('')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35 }}
      className={`glass w-full overflow-hidden rounded-xl text-left shadow-2xl ${className}`}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="mono ml-2 text-xs text-muted">terminal — zsh</span>
      </div>
      <div ref={scrollRef} className="mono max-h-64 space-y-1 overflow-y-auto p-4 text-[0.8rem] leading-relaxed">
        {history.map((line, i) =>
          line.type === 'cmd' ? (
            <p key={i} className="text-accent-3">
              {PROMPT} <span className="text-ink">{line.text}</span>
            </p>
          ) : (
            <p key={i} className="whitespace-pre-wrap text-muted">
              {line.text}
            </p>
          ),
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5 pt-1">
          <span className="text-accent-3">{PROMPT}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="terminal input"
            autoComplete="off"
            spellCheck={false}
            className="mono flex-1 bg-transparent text-ink outline-none"
          />
          <span className="typing-caret h-[1em] translate-y-[0.1em]" aria-hidden="true" />
        </form>
      </div>
    </motion.div>
  )
}
