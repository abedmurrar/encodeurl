'use strict'

// The fork against encodeurl 2.0.3 on the same inputs: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('encodeurl-2.0.3')

const inputs = {
  // nothing to encode: the common case for a redirect
  'plain URL': 'http://localhost/foo/bar.html?fizz=buzz#readme',
  // a few characters to encode, and escapes to keep
  'spaces and escapes': 'http://localhost/a b/%20c%zz/日本?q=x y',
  // surrogate pairs and unpaired surrogates
  surrogates: '/👻 snow/\uD800 \uDC00.html',
  // a long URL, across the RegExp's groups of 1024 runs
  'long URL': '/a b%'.repeat(2000)
}

async function main() {
  // the same results first
  for (const input of Object.values(inputs)) {
    if (fork(input) !== reference(input)) throw new Error('different results for ' + JSON.stringify(input))
  }

  const rows = []
  for (const [name, input] of Object.entries(inputs)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.0.3', () => reference(input))
    bench.add('fork', () => fork(input))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| Input | 2.0.3 (ops/s) | fork (ops/s) | fork / 2.0.3 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
