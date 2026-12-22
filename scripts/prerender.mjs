import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const distDir = path.join(projectRoot, 'dist')
const ssrOutDir = path.join(projectRoot, '.ssr-temp')

const REQUIRED_PRERENDER_MARKERS = [
  'Hariom',
  'Overview.',
  'Education.',
  'Experience',
  'Projects.',
  'Certificates.',
  'Coding Profiles.',
  'Contact.',
]

export const prerenderDistHtml = async () => {
  const indexHtmlPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built HTML file at ${indexHtmlPath}. Run vite build first.`)
  }

  fs.rmSync(ssrOutDir, { recursive: true, force: true })

  try {
    await build({
      root: projectRoot,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.jsx',
        outDir: '.ssr-temp',
        emptyOutDir: true,
        rollupOptions: {
          output: {
            format: 'es',
            entryFileNames: 'entry-server.mjs',
          },
        },
      },
      ssr: {
        // Bundle CJS UI libraries so Node ESM imports them cleanly without CJS/ESM interop failures
        noExternal: [
          'react-tilt',
          'react-simple-typewriter',
          'react-vertical-timeline-component',
          'react-icons',
        ],
      },
    })

    const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href
    const { render } = await import(serverEntryUrl)
    const appHtml = render()

    if (!appHtml || typeof appHtml !== 'string') {
      throw new Error('SSR render() returned empty HTML.')
    }

    for (const marker of REQUIRED_PRERENDER_MARKERS) {
      if (!appHtml.includes(marker)) {
        throw new Error(`Prerendered HTML is missing essential content marker: "${marker}"`)
      }
    }

    const template = fs.readFileSync(indexHtmlPath, 'utf8')
    const rootPlaceholder = '<div id="root"></div>'
    if (!template.includes(rootPlaceholder)) {
      throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html')
    }

    const hydratedHtml = template.replace(
      rootPlaceholder,
      `<div id="root" data-prerendered="true" data-hydrated="false">${appHtml}</div>`,
    )
    fs.writeFileSync(indexHtmlPath, hydratedHtml, 'utf8')
    return { bytes: Buffer.byteLength(appHtml, 'utf8') }
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true })
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  prerenderDistHtml()
    .then(({ bytes }) => {
      console.log(`Static prerender PASSED: injected ${bytes} B of SSR HTML into dist/index.html.`)
    })
    .catch((err) => {
      console.error('Static prerender FAILED:', err)
      process.exit(1)
    })
}
