#!/usr/bin/env node

import fs from 'node:fs'
import { parseArgs } from 'node:util'
import Converter from '../src/Converter.mjs'

const usage = 'Usage: citygml-to-3dtiles <input-citygml> <output-3dtiles>'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'V' },
  },
})

if (values.version) {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  console.log(pkg.version)
  process.exit(0)
}

if (values.help) {
  console.log(`${usage}

Arguments:
  input-citygml   Input path of CityGML XML file, or folder with multiple files
  output-3dtiles  Output folder where to create 3D-Tiles

Options:
  -h, --help      Display help
  -V, --version   Display version`)
  process.exit(0)
}

if (positionals.length !== 2) {
  console.error(`Error: Expected 2 arguments.\n${usage}`)
  process.exit(1)
}

const [inputPath, outputFolder] = positionals
if (!fs.existsSync(inputPath)) {
  console.error(`Error: File does not exist: ${inputPath}`)
  process.exit(1)
}

const converter = new Converter()
console.info('Converting...')
await converter.convertFiles(inputPath, outputFolder)
console.info('Done.')
