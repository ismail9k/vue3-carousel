import fs from 'node:fs'
import path from 'node:path'

import config from '../.vitepress/config'
import { exampleFile, pagesFromSidebar, SITE_URL } from '../.vitepress/llms'

import * as examples from './index'

const docsDir = path.resolve(__dirname, '..')
const read = (file: string) => fs.readFileSync(path.join(docsDir, file), 'utf-8')

const pages = pagesFromSidebar(config.themeConfig.sidebar).filter((page) =>
  page.path.startsWith('examples/')
)

const PROMPT_LINES = [
  'Build ',
  'Reference: ',
  'Use: ',
  'Adapt: ',
  'Keep: ',
  'Do not: ',
  'Check: ',
]

it('finds example pages in the sidebar', () => {
  expect(pages).not.toHaveLength(0)
})

it('uses every new part in at least one example', () => {
  const sources = pages
    .map((page) => read(`${page.path}.md`).match(/examples\.(\w+)/)![1])
    .map((name) => fs.readFileSync(exampleFile(docsDir, name), 'utf-8'))
    .join('\n')
  for (const part of ['Autoplay', 'Progress', 'Counter', 'Thumbnails']) {
    expect(sources).toContain(`<${part}`)
  }
})

describe.each(pages)('example page $path', ({ path: page }) => {
  const source = read(`${page}.md`)

  it('has every section in order', () => {
    expect(source.match(/^## .*$/gm)).toEqual([
      '## When to use it',
      '## Demo',
      '## Parts and settings used',
      '## Prompt',
      '## Code',
    ])
  })

  it('has a complete prompt that references its own page', () => {
    const prompt = source.match(/## Prompt\n[\s\S]*?```text\n([\s\S]*?)\n```/)?.[1] ?? ''
    const lines = prompt.split('\n')
    expect(
      lines.map((line) => PROMPT_LINES.find((start) => line.startsWith(start)))
    ).toEqual(PROMPT_LINES)
    expect(lines[0]).toContain('vue3-carousel 0.20.0 or newer')
    expect(lines[1]).toBe(`Reference: ${SITE_URL}/${page}.md`)
  })

  it('embeds one existing example as demo and code', () => {
    const embeds = [
      ...source.matchAll(/<live-codes :code="examples\.(\w+)" mode="(\w+)"[^>]*\/>/g),
    ].map(([, name, mode]) => ({ name, mode }))
    const { name } = embeds[0]
    expect(embeds).toEqual([
      { name, mode: 'result' },
      { name, mode: 'codeblock' },
    ])
    expect(fs.existsSync(exampleFile(docsDir, name))).toBe(true)
    expect(examples).toHaveProperty(name)
  })

  it('is linked from the examples index', () => {
    expect(read('examples.md')).toContain(`](/${page})`)
  })
})
