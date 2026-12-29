import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import config from './config'
import {
  buildLlmsFull,
  buildLlmsTxt,
  exampleFile,
  firstParagraph,
  pagesFromSidebar,
  toAgentMarkdown,
  writeAgentDocs,
} from './llms'

import type { SiteConfig, TransformContext } from 'vitepress'

const siteUrl = 'https://example.test'

describe('toAgentMarkdown', () => {
  it('drops frontmatter and top-level script blocks but keeps scripts inside fences', () => {
    const src = [
      '---',
      'outline: deep',
      '---',
      '# Title',
      '',
      '```vue',
      '<script setup>',
      "import { Carousel } from 'vue3-carousel'",
      '</script>',
      '```',
      '',
      '<script setup>',
      "import Features from './.vitepress/components/Features.vue'",
      '</script>',
    ].join('\n')
    const out = toAgentMarkdown(src, { siteUrl })
    expect(out).not.toContain('outline: deep')
    expect(out).toContain("import { Carousel } from 'vue3-carousel'")
    expect(out).not.toContain('Features.vue')
    expect(out.startsWith('# Title')).toBe(true)
  })

  it('leaves indented fences inside list items untouched and keeps fence state', () => {
    const src = [
      '- item',
      '',
      '  ```vue',
      '  <Carousel dir="ttb" :height="300"><Badge text="9.9.9"/></Carousel>',
      '  ```',
      '',
      'after <Badge text="0.18.0"/>',
    ].join('\n')
    const out = toAgentMarkdown(src, { siteUrl })
    expect(out).toContain('<Badge text="9.9.9"/>')
    expect(out).toContain('after (added in 0.18.0)')
  })

  it('replaces a Badge that carries other attributes besides text', () => {
    const out = toAgentMarkdown('a <Badge type="tip" text="0.19.0" /> b', { siteUrl })
    expect(out).toBe('a (added in 0.19.0) b\n')
  })

  it('replaces Badge with "(added in X)" for both self-closing spellings', () => {
    const out = toAgentMarkdown('a <Badge text="0.13.0" /> b <Badge text="0.17.0"/>', {
      siteUrl,
    })
    expect(out).toBe('a (added in 0.13.0) b (added in 0.17.0)\n')
  })

  it('drops the html badge row (a <p> containing <img>) but keeps other html', () => {
    const src =
      '# Getting started\n\n <p style="display: flex">\n  <a href="x"><img src="y" /></a>\n</p>\n\n<kbd>Tab</kbd>'
    const out = toAgentMarkdown(src, { siteUrl })
    expect(out).not.toContain('<img')
    expect(out).toContain('<kbd>Tab</kbd>')
    expect(out).not.toMatch(/^[ \t]+$/m)
  })

  it('inlines a live-codes embed as a vue code block', () => {
    const resolveExample = (name: string) =>
      name === 'BasicExample' ? '<template>\n  <Carousel />\n</template>\n' : undefined
    const out = toAgentMarkdown(
      '## Basic\n\n<live-codes :code="examples.BasicExample" />\n',
      {
        siteUrl,
        resolveExample,
      }
    )
    expect(out).toBe('## Basic\n\n```vue\n<template>\n  <Carousel />\n</template>\n```\n')
  })

  it('drops a result-only embed so code is not repeated', () => {
    const embed = (mode: string) =>
      `<live-codes :code="examples.BasicExample" mode="${mode}" height="420px" />`
    const out = toAgentMarkdown(
      `## Demo\n\nThree cards.\n\n${embed('result')}\n\n## Code\n\n${embed('codeblock')}\n`,
      { siteUrl, resolveExample: () => '<template />' }
    )
    expect(out).toBe('## Demo\n\nThree cards.\n\n## Code\n\n```vue\n<template />\n```\n')
  })

  it('removes a live-codes embed whose example is unknown and does not throw', () => {
    const out = toAgentMarkdown(
      '## Gallery\n\n<live-codes :code="examples.NopeExample" height="455px" />\n\nText',
      { siteUrl }
    )
    expect(out).toBe('## Gallery\n\nText\n')
  })

  it('rewrites root-relative page links to absolute .md urls, not assets or anchors', () => {
    const src =
      '[Config](/config) [Wheel](/config#wheel-options) [Logo](/logo.svg) [i18n](#i18n)'
    const out = toAgentMarkdown(src, { siteUrl })
    expect(out).toBe(
      '[Config](https://example.test/config.md) [Wheel](https://example.test/config.md#wheel-options) [Logo](/logo.svg) [i18n](#i18n)\n'
    )
  })

  it('rewrites page links with an explicit .md or .html suffix to absolute .md urls', () => {
    const src =
      '[A](/config.md) [B](/config.html) [C](/api/events.md#slide-start) [D](/config.html#wheel) [Logo](/logo.svg)'
    const out = toAgentMarkdown(src, { siteUrl })
    expect(out).toBe(
      '[A](https://example.test/config.md) [B](https://example.test/config.md) [C](https://example.test/api/events.md#slide-start) [D](https://example.test/config.md#wheel) [Logo](/logo.svg)\n'
    )
  })

  it('collapses runs of blank lines to one blank line and ends with a single newline', () => {
    expect(toAgentMarkdown('a\n\n\n\n\nb\n\n\n', { siteUrl })).toBe('a\n\nb\n')
  })

  it('keeps a fenced code block with consecutive blank lines byte-identical', () => {
    const fence = '```ts\nconst a = 1\n\n\n\nconst b = 2\n```'
    const out = toAgentMarkdown(`Intro\n\n${fence}\n\n\n\nOutro`, { siteUrl })
    expect(out).toBe(`Intro\n\n${fence}\n\nOutro\n`)
  })

  it('inlines a live-codes example containing a double blank line unchanged', () => {
    const code = '<script setup>\nconst a = 1\n\n\nconst b = 2\n</script>'
    const resolveExample = (name: string) => (name === 'BasicExample' ? code : undefined)
    const out = toAgentMarkdown(
      '## Basic\n\n<live-codes :code="examples.BasicExample" />\n',
      {
        siteUrl,
        resolveExample,
      }
    )
    expect(out).toBe('## Basic\n\n```vue\n' + code + '\n```\n')
  })
})

const site = { title: 'Vue3-carousel', description: 'A carousel.', siteUrl }

const sidebar = [
  {
    text: 'Introduction',
    items: [
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Configuration', link: '/config' },
    ],
  },
  { text: 'Components', items: [{ text: 'Carousel', link: '/components/carousel' }] },
]

describe('pagesFromSidebar', () => {
  it('flattens groups in order, keeping section and stripping the leading slash', () => {
    expect(pagesFromSidebar(sidebar)).toEqual([
      { title: 'Getting Started', section: 'Introduction', path: 'getting-started' },
      { title: 'Configuration', section: 'Introduction', path: 'config' },
      { title: 'Carousel', section: 'Components', path: 'components/carousel' },
    ])
  })
})

describe('firstParagraph', () => {
  it('returns the first prose line, skipping headings, tables, html, lists and fences', () => {
    const md =
      '# T\n\n```js\nnot me\n```\n\n| a |\n|---|\n\n<kbd>x</kbd>\n\n- li\n\n## H\n\nThe prose line:\n\nsecond'
    expect(firstParagraph(md)).toBe('The prose line')
  })

  it('returns an empty string when there is no prose', () => {
    expect(firstParagraph('# Only\n\n## Headings')).toBe('')
  })
})

describe('buildLlmsTxt', () => {
  it('lists pages under their sidebar sections with .md links and summaries', () => {
    const docs = pagesFromSidebar(sidebar).map((page) => ({
      ...page,
      markdown: `# ${page.title}\n\nAbout ${page.title}.\n`,
    }))
    const out = buildLlmsTxt(site, docs)
    expect(
      out.startsWith(
        '# Vue3-carousel\n\n> A carousel.\n\nInstall with `npm i vue3-carousel`, import `vue3-carousel/carousel.css`, and import the components you need from `vue3-carousel`: `Carousel` and `Slide` are the base, and `Navigation`, `Pagination`, `Thumbnails`, `Autoplay`, `Progress` and `Counter` are optional parts.\nStart from https://example.test/choosing-parts.md to pick parts and settings for a use case instead of writing carousel logic by hand.\nEvery page below is also served as Markdown at its `.md` URL. The whole documentation in one file: https://example.test/llms-full.txt\n\n## Introduction\n'
      )
    ).toBe(true)
    expect(out).toContain(
      '## Introduction\n\n- [Getting Started](https://example.test/getting-started.md): About Getting Started.\n- [Configuration](https://example.test/config.md): About Configuration.\n\n## Components\n\n- [Carousel](https://example.test/components/carousel.md): About Carousel.\n'
    )
    expect(out).toContain(
      '## Optional\n\n- [GitHub repository](https://github.com/ismail9k/vue3-carousel)'
    )
  })

  it('names every part in the llms.txt introduction', () => {
    const intro = buildLlmsTxt(site, []).split('\n## ')[0]
    for (const part of ['Autoplay', 'Progress', 'Counter', 'Thumbnails']) {
      expect(intro).toContain(`\`${part}\``)
    }
  })

  it('omits the summary colon when a page has no prose', () => {
    const out = buildLlmsTxt(site, [
      { title: 'Empty', section: 'S', path: 'empty', markdown: '# Empty\n' },
    ])
    expect(out).toContain('- [Empty](https://example.test/empty.md)\n')
  })
})

describe('buildLlmsFull', () => {
  it('concatenates pages in order with a Source line under each H1', () => {
    const out = buildLlmsFull(site, [
      { title: 'A', section: 'S', path: 'a', markdown: '# A\n\nbody a\n' },
      { title: 'B', section: 'S', path: 'sub/b', markdown: '# B\n\nbody b\n' },
    ])
    expect(out).toBe(
      '# Vue3-carousel — full documentation\n\n> A carousel.\n\nIndex: https://example.test/llms.txt\n\n---\n\n# A\n\nSource: https://example.test/a.md\n\nbody a\n\n---\n\n# B\n\nSource: https://example.test/sub/b.md\n\nbody b\n'
    )
  })

  it('adds a title when a page has no H1', () => {
    const out = buildLlmsFull(site, [
      { title: 'No Heading', section: 'S', path: 'nh', markdown: 'just text\n' },
    ])
    expect(out).toContain(
      '---\n\n# No Heading\n\nSource: https://example.test/nh.md\n\njust text\n'
    )
  })

  it('ignores a "# " line inside a code fence when looking for the H1', () => {
    const markdown = 'Install it:\n\n```bash\n# or use yarn\nyarn add x\n```\n\nDone.\n'
    const out = buildLlmsFull(site, [
      { title: 'Setup', section: 'S', path: 'setup', markdown },
    ])
    expect(out.slice(out.indexOf('\n---\n\n'))).toBe(
      `\n---\n\n# Setup\n\nSource: https://example.test/setup.md\n\n${markdown}`
    )
  })
})

describe('exampleFile', () => {
  it('maps an examples.<Name>Example embed to <srcDir>/examples/Example<Name>.vue', () => {
    expect(exampleFile('/docs', 'BasicExample')).toBe(
      path.join('/docs', 'examples', 'ExampleBasic.vue')
    )
    expect(exampleFile('/docs', 'WrapAroundExample')).toBe(
      path.join('/docs', 'examples', 'ExampleWrapAround.vue')
    )
  })
})

describe('writeAgentDocs', () => {
  it('writes llms.txt, llms-full.txt and a .md twin per sidebar page, warning on a missing example', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'llms-'))
    const srcDir = path.join(root, 'src')
    const outDir = path.join(root, 'out')
    fs.mkdirSync(path.join(srcDir, 'examples'), { recursive: true })
    fs.mkdirSync(path.join(srcDir, 'guide'), { recursive: true })
    fs.writeFileSync(
      path.join(srcDir, 'examples', 'ExampleBasic.vue'),
      "<script setup>\nimport '../../dist/carousel.css'\n</script>\n"
    )
    fs.writeFileSync(
      path.join(srcDir, 'guide', 'intro.md'),
      '# Intro\n\nHello.\n\n<live-codes :code="examples.BasicExample" />\n\n<live-codes :code="examples.NopeExample" />\n'
    )
    const warn = vi.fn()
    const sidebar = [{ text: 'Guide', items: [{ text: 'Intro', link: '/guide/intro' }] }]
    await writeAgentDocs({
      srcDir,
      outDir,
      site: { title: 'T', description: 'D', themeConfig: { sidebar } },
      logger: { warn },
    } as unknown as SiteConfig)
    const read = (file: string) => fs.readFileSync(path.join(outDir, file), 'utf-8')
    expect(read('guide/intro.md')).toBe(
      "# Intro\n\nHello.\n\n```vue\n<script setup>\nimport 'vue3-carousel/carousel.css'\n</script>\n```\n"
    )
    expect(read('llms.txt')).toContain(
      '## Guide\n\n- [Intro](https://vue3-carousel.ismail9k.com/guide/intro.md): Hello.\n'
    )
    expect(read('llms-full.txt')).toContain(
      '# Intro\n\nSource: https://vue3-carousel.ismail9k.com/guide/intro.md\n\nHello.'
    )
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('examples.NopeExample')
    expect(warn.mock.calls[0][0]).toContain(
      path.join(srcDir, 'examples', 'ExampleNope.vue')
    )
    fs.rmSync(root, { recursive: true, force: true })
  })
})

describe('config transformHead', () => {
  const head = (relativePath: string) =>
    config.transformHead({ pageData: { relativePath } } as TransformContext)

  it('adds a markdown alternate link to sidebar pages only', () => {
    expect(head('components/slide.md')).toEqual([
      ['link', { rel: 'alternate', type: 'text/markdown', href: '/components/slide.md' }],
    ])
    expect(head('index.md')).toBeUndefined()
  })
})
