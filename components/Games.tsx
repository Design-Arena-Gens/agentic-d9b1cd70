'use client'
import { useEffect, useMemo, useState } from 'react'
import { basicDictionary } from '@/lib/lessons'
import { loadPrefs } from '@/lib/store'

export function FlashcardsGame() {
  const [index, setIndex] = useState(0)
  const words = useMemo(() => {
    const p = loadPrefs()
    return basicDictionary(p.target, p.native)
  }, [])
  const current = words[index % words.length]
  const [reveal, setReveal] = useState(false)
  useEffect(() => setReveal(false), [index])
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-2">?????? ???????</h3>
      <div
        className="cursor-pointer card p-6 text-center"
        onClick={() => setReveal((r) => !r)}
      >
        <div className="text-sm text-gray-500">????? ?????</div>
        <div className="text-3xl font-bold">{current.target}</div>
        {reveal && (
          <div className="mt-2 text-gray-600 dark:text-gray-300">({current.native})</div>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <button className="btn btn-outline" onClick={() => setIndex((i) => (i - 1 + words.length) % words.length)}>
          ??????
        </button>
        <button className="btn btn-primary" onClick={() => setIndex((i) => (i + 1) % words.length)}>
          ??????
        </button>
      </div>
    </div>
  )
}

export function MatchingGame() {
  const pairs = useMemo(() => {
    const p = loadPrefs()
    const words = basicDictionary(p.target, p.native).slice(0, 6)
    const left = words.map((w, i) => ({ id: `l${i}`, text: w.target, idx: i }))
    const right = words.map((w, i) => ({ id: `r${i}`, text: w.native, idx: i }))
    // simple shuffle
    const shuffle = <T,>(arr: T[]) => arr.slice().sort(() => Math.random() - 0.5)
    return { left: shuffle(left), right: shuffle(right) }
  }, [])
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null)
  const [matches, setMatches] = useState<Record<number, boolean>>({})
  const done = Object.keys(matches).length >= 6
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-2">???? ????????</h3>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-2">
          {pairs.left.map((item, i) => (
            <button
              key={item.id}
              className={`btn ${selectedLeft === i ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedLeft(i)}
              disabled={matches[item.idx]}
            >
              {item.text}
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {pairs.right.map((item) => (
            <button
              key={item.id}
              className={`btn ${matches[item.idx] ? 'opacity-50' : 'btn-outline'}`}
              onClick={() => {
                if (selectedLeft == null) return
                const left = pairs.left[selectedLeft]
                if (left.idx === item.idx) {
                  setMatches((m) => ({ ...m, [item.idx]: true }))
                }
              }}
              disabled={matches[item.idx]}
            >
              {item.text}
            </button>
          ))}
        </div>
      </div>
      {done && <div className="mt-3 text-green-600">????! ????? ???? ???????.</div>}
    </div>
  )
}

