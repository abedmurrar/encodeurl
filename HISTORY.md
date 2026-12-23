2.0.4-fork.0 / unreleased
=========================

  * Fork of encodeurl 2.0.3 at abedmurrar/encodeurl, with the same behaviour
    (pillarjs/encodeurl, by Douglas Christopher Wilson and contributors, MIT License)
  * Strict TypeScript in `src/`, compiled to CommonJS, with hand-written `index.d.ts`
    in the shape of `@types/encodeurl`
  * `import` sees the same names as in 2.0.3 (`default` and `module.exports`,
    no `__esModule`)
  * Requires Node.js 22 or newer
  * No `var`: `const` (Biome's `noVar` rule)
  * Tests on `node:test`, plus a differential test against encodeurl 2.0.3 on
    every UTF-16 code unit, every pair of ASCII characters, and random URLs
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, benchmark
  * A URL with nothing to encode is returned as it is after one test of its
    characters: the two replacements cost about 135 ns even when they find
    nothing, against about 26 ns for `/missing` on Node 24. The results are
    the same (checked on every UTF-16 code unit and random URLs)

Earlier releases: see https://github.com/pillarjs/encodeurl/releases
