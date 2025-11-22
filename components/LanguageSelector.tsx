'use client'
import { LANGUAGES, LanguageCode, loadPrefs, savePrefs } from '@/lib/store'
import { useEffect, useState } from 'react'

export default function LanguageSelector() {
  const [native, setNative] = useState<LanguageCode>('ar')
  const [target, setTarget] = useState<LanguageCode>('en')

  useEffect(() => {
    const prefs = loadPrefs()
    setNative(prefs.native)
    setTarget(prefs.target)
  }, [])

  useEffect(() => {
    if (native && target) {
      savePrefs({ native, target })
    }
  }, [native, target])

  const options = Object.entries(LANGUAGES) as [LanguageCode, string][]
  return (
    <div className="card p-4 flex flex-col gap-3">
      <h3 className="text-lg font-semibold">???? ???? ?????? ?????</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-600 dark:text-gray-300">???? ????</span>
          <select
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-2"
            value={native}
            onChange={(e) => setNative(e.target.value as LanguageCode)}
          >
            {options.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-600 dark:text-gray-300">????? ?????? ??????</span>
          <select
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-2"
            value={target}
            onChange={(e) => setTarget(e.target.value as LanguageCode)}
          >
            {options.map(([code, name]) => (
              <option key={code} value={code} disabled={code === native}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {native === target && (
        <p className="text-sm text-amber-600">???? ????? ???????? ?????? ??? ????? ????.</p>
      )}
    </div>
  )
}

