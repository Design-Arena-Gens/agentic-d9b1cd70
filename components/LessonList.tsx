'use client'
import { completeLesson, isCompleted, loadPrefs } from '@/lib/store'
import { generateCurriculum, Lesson } from '@/lib/lessons'
import { useEffect, useMemo, useState } from 'react'

export default function LessonList() {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [premium, setPremium] = useState(false)

  useEffect(() => {
    const prefs = loadPrefs()
    setPremium(prefs.premium)
    setLessons(generateCurriculum(prefs.native, prefs.target))
  }, [])

  return (
    <div className="grid gap-4">
      {lessons.map((lesson) => (
        <LessonCard key={lesson.id} lesson={lesson} premium={premium} />
      ))}
    </div>
  )
}

function LessonCard({ lesson, premium }: { lesson: Lesson; premium: boolean }) {
  const completed = useMemo(() => isCompleted(lesson.skill, lesson.id), [lesson])
  const locked = lesson.premium && !premium

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{lesson.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{lesson.description}</p>
        </div>
        {locked ? (
          <span className="text-xs px-2 py-1 rounded bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100">
            ????? ????
          </span>
        ) : completed ? (
          <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100">
            ?????
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {locked ? (
          <a className="btn btn-primary" href="/premium">
            ????? ??????
          </a>
        ) : (
          <LessonPlayer lesson={lesson} />
        )}
      </div>
    </div>
  )
}

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const words = lesson.words ?? []
  const items = lesson.quiz ?? []

  if (done) {
    return (
      <div className="flex items-center gap-2">
        <span>?????! ????? ?????.</span>
        <button
          className="btn btn-primary"
          onClick={() => {
            completeLesson(lesson.skill, lesson.id)
            setDone(false)
            setStep(0)
          }}
        >
          ??? ??????
        </button>
      </div>
    )
  }

  if (words.length > 0) {
    const w = words[Math.min(step, words.length - 1)]
    return (
      <>
        <div className="grid grid-cols-2 gap-2">
          <div className="card p-3 text-center">
            <div className="text-sm text-gray-500">????? ?????</div>
            <div className="text-2xl font-bold">{w.target}</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-sm text-gray-500">????</div>
            <div className="text-2xl font-bold">{w.native}</div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            className="btn btn-outline"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            ??????
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              if (step + 1 >= words.length) setDone(true)
              else setStep((s) => s + 1)
            }}
          >
            ??????
          </button>
        </div>
      </>
    )
  }

  if (items.length > 0) {
    const q = items[Math.min(step, items.length - 1)]
    return <MultipleChoice question={q.question} options={q.options} answerIndex={q.answerIndex} onNext={() => {
      if (step + 1 >= items.length) setDone(true)
      else setStep((s) => s + 1)
    }} />
  }

  return <div>?? ???? ????? ???.</div>
}

function MultipleChoice({
  question,
  options,
  answerIndex,
  onNext,
}: {
  question: string
  options: string[]
  answerIndex: number
  onNext: () => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  return (
    <div className="w-full">
      <div className="font-semibold">{question}</div>
      <div className="mt-3 grid gap-2">
        {options.map((opt, idx) => {
          const isCorrect = idx === answerIndex
          const isChosen = selected === idx
          const className =
            selected == null
              ? 'btn btn-outline justify-start'
              : isChosen && isCorrect
              ? 'btn bg-green-600 text-white'
              : isChosen
              ? 'btn bg-red-600 text-white'
              : 'btn btn-outline opacity-60'
          return (
            <button
              key={idx}
              className={className}
              onClick={() => {
                setSelected(idx)
                setFeedback(isCorrect ? '????? ?????!' : '????? ?????? ???? ??????')
              }}
              disabled={selected != null}
            >
              {opt}
            </button>
          )
        })}
      </div>
      <div className="mt-3 h-6">{feedback}</div>
      <div className="mt-3">
        <button className="btn btn-primary" disabled={selected == null} onClick={onNext}>
          ??????
        </button>
      </div>
    </div>
  )
}

