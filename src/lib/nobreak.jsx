import { Fragment } from 'react'

export function formatNoBreakHyphens(text) {
  const words = String(text).split(' ')
  return words.map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      {index > 0 ? ' ' : null}
      {word.includes('-') ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ))
}

