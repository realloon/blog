const segmenter = new Intl.Segmenter('zh', {
  granularity: 'word',
})

export function countMixed(text: string) {
  const segments = segmenter.segment(text)
  let count = 0

  for (const { segment, isWordLike } of segments) {
    if (/^\s+$/.test(segment)) continue

    if (isWordLike && /^[A-Za-z]+$/.test(segment)) {
      count += 1
    } else {
      count += Array.from(segment).length
    }
  }

  return count
}

export function excerpt(markdown: string) {
  return markdown
    .replace(/## \S+\n/g, '') // heading
    .replace(/> /g, '') // blockquote
    .replace(/```.*?```/gs, '[代码]。') // code block
    .replace(/!\[[^\]]*\]\(\S*\)/g, '[图片]。') // img
    .replace(/\[([^\]]*)\]\(\S*\)/g, '$1') // link
    .replace(/\s\s+/g, '') // whitespace
    .slice(0, 140)
}
