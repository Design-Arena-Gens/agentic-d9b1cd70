import { NextRequest, NextResponse } from 'next/server'
import { LanguageCode } from '@/lib/store'
import { basicDictionary } from '@/lib/lessons'

export async function POST(req: NextRequest) {
  const { message, native, target } = (await req.json()) as {
    message: string
    native: LanguageCode
    target: LanguageCode
  }
  const reply = generateHeuristicReply(message || '', native, target)
  return NextResponse.json({ reply })
}

function generateHeuristicReply(message: string, native: LanguageCode, target: LanguageCode): string {
  const lower = message.toLowerCase()
  if (['translate'].some((k) => lower.includes(k))) {
    const words = basicDictionary(target, native)
    const pick = words[Math.floor(Math.random() * words.length)]
    return `Quick translation: ${pick.native} ? ${pick.target}`
  }
  if (['sentence', 'example'].some((k) => lower.includes(k))) {
    return exampleSentence(target, native)
  }
  if (['tip', 'study'].some((k) => lower.includes(k))) {
    return studyTip(native)
  }
  // default: simple bilingual echo
  return `Great question! (${message})\nTry asking for a "translation", an "example sentence", or a "study tip".`
}

function exampleSentence(target: LanguageCode, native: LanguageCode): string {
  // basic pattern examples using dictionary
  const pairs = basicDictionary(target, native)
  const hello = pairs[0]
  const water = pairs[7] // 'water'
  return `Example: ${hello.target}! Can I have some ${water.target}?`
}

function studyTip(native: LanguageCode): string {
  const tips: Record<LanguageCode, string> = {
    ar: '?????: ??? 10 ????? ?????? ????????? ???? ??????? ???? ????.',
    en: 'Tip: Study 10 minutes daily and speak words aloud.',
    es: 'Consejo: Estudia 10 minutos al d?a y repite en voz alta.',
    fr: 'Astuce : ?tudiez 10 minutes par jour et parlez ? voix haute.',
    de: 'Tipp: Lerne t?glich 10 Minuten und sprich laut.',
    it: 'Suggerimento: Studia 10 minuti al giorno e parla ad alta voce.',
    pt: 'Dica: Estude 10 minutos por dia e fale em voz alta.',
    ru: '?????: ??????? ?? 10 ????? ? ???? ? ???????? ?????.',
    zh: '???????10??????????',
    ja: '??????10?????????????????',
    ko: '?: ?? 10? ???? ???? ?????.',
  }
  return tips[native] || tips.ar
}

