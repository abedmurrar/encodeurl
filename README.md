# Encode URL

[![CI][ci-image]][ci-url]

Encode a URL to a percent-encoded form, excluding already-encoded sequences.

## This fork

This is [abedmurrar/encodeurl](https://github.com/abedmurrar/encodeurl),
a fork of [pillarjs/encodeurl](https://github.com/pillarjs/encodeurl) used
by [abedmurrar/express](https://github.com/abedmurrar/express). It behaves
exactly as encodeurl 2.0.3 does (a differential test gives both every UTF-16
code unit, every pair of ASCII characters, random URLs with escapes, runs of
`%` and lone surrogates, and values that are not strings, and compares the
results and errors), and differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only), with
    a hand-written `index.d.ts` in the shape of `@types/encodeurl`
  * Node.js 22 or newer
  * tests on `node:test`, with 100% coverage, and a benchmark against 2.0.3

It follows the 2.x line, because encodeurl 3 is ESM-only. It is not
published to npm: abedmurrar/express vendors it.

## Installation

```sh
npm install encodeurl
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
const encodeUrl = require('encodeurl')
```

### encodeUrl(url)

Encode a URL to a percent-encoded form, excluding already-encoded sequences.

This function accepts a URL and encodes all the non-URL code points (as UTF-8 byte sequences). It will not encode the "%" character unless it is not part of a valid sequence (`%20` will be left as-is, but `%foo` will be encoded as `%25foo`).

This encode is meant to be "safe" and does not throw errors. It will try as hard as it can to properly encode the given URL, including replacing any raw, unpaired surrogate pairs with the Unicode replacement character prior to encoding.

## Examples

### Encode a URL containing user-controlled data

```js
const encodeUrl = require('encodeurl')
const escapeHtml = require('escape-html')

http.createServer(function onRequest (req, res) {
  // get encoded form of inbound url
  const url = encodeUrl(req.url)

  // create html message
  const body = '<p>Location ' + escapeHtml(url) + ' not found</p>'

  // send a 404
  res.statusCode = 404
  res.setHeader('Content-Type', 'text/html; charset=UTF-8')
  res.setHeader('Content-Length', String(Buffer.byteLength(body, 'utf-8')))
  res.end(body, 'utf-8')
})
```

### Encode a URL for use in a header field

```js
const encodeUrl = require('encodeurl')
const escapeHtml = require('escape-html')
const url = require('node:url')

http.createServer(function onRequest (req, res) {
  // parse inbound url
  const href = url.parse(req)

  // set new host for redirect
  href.host = 'localhost'
  href.protocol = 'https:'
  href.slashes = true

  // create location header
  const location = encodeUrl(url.format(href))

  // create html message
  const body = '<p>Redirecting to new site: ' + escapeHtml(location) + '</p>'

  // send a 301
  res.statusCode = 301
  res.setHeader('Content-Type', 'text/html; charset=UTF-8')
  res.setHeader('Content-Length', String(Buffer.byteLength(body, 'utf-8')))
  res.setHeader('Location', location)
  res.end(body, 'utf-8')
})
```

## Similarities

This function is _similar_ to the intrinsic function `encodeURI`. However, it will not encode:

* The `\`, `^`, or `|` characters
* The `%` character when it's part of a valid sequence
* `[` and `]` (for IPv6 hostnames)
* Replaces raw, unpaired surrogate pairs with the Unicode replacement character

As a result, the encoding aligns closely with the behavior in the [WHATWG URL specification][whatwg-url]. However, this package only encodes strings and does not do any URL parsing or formatting.

It is expected that any output from `new URL(url)` will not change when used with this package, as the output has already been encoded. Additionally, if we were to encode before `new URL(url)`, we do not expect the before and after encoded formats to be parsed any differently.

## Testing

```sh
$ npm test
$ npm run lint
$ npm run typecheck
```

## Benchmark

`npm run bench` compares this fork with encodeurl 2.0.3 on the same inputs
(tinybench). CI runs it on every pull request and writes the table to the
job summary.

## References

- [RFC 3986: Uniform Resource Identifier (URI): Generic Syntax][rfc-3986]
- [WHATWG URL Living Standard][whatwg-url]

[rfc-3986]: https://tools.ietf.org/html/rfc3986
[whatwg-url]: https://url.spec.whatwg.org/

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/encodeurl/actions/workflows/ci.yml/badge.svg?branch=2.x
[ci-url]: https://github.com/abedmurrar/encodeurl/actions/workflows/ci.yml
