import type { Component } from 'vue'

const examples = import.meta.glob<{ default: Component }>('../docs/examples/Example*.vue')

/** Loads the docs example named in `/?example=ProductCards`, if any. Needs `pnpm build`. */
export async function loadExample(): Promise<Component | undefined> {
  const name = new URLSearchParams(location.search).get('example')
  return name
    ? (await examples[`../docs/examples/Example${name}.vue`]()).default
    : undefined
}
