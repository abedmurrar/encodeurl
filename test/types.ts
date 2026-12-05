// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other, and the implementation
// is assignable to its public type.
import encodeUrl = require('..')
import implementation = require('../src/index')
import type { EncodeUrl } from '../src/index'

const declared: EncodeUrl = encodeUrl
const implemented: typeof encodeUrl = null as unknown as EncodeUrl
const checked: EncodeUrl = implementation
void [declared, implemented, checked]

// what @types/encodeurl users write
const url: string = encodeUrl('http://localhost/ snow.html')
const location: string = encodeUrl(new URL('http://localhost/a b').href)
void [url, location]

// @ts-expect-error the URL is a string
encodeUrl(42)
// @ts-expect-error the URL is required
encodeUrl()
// @ts-expect-error one argument
encodeUrl('/', '/')
// @ts-expect-error it returns a string
const notNumber: number = encodeUrl('/')
void notNumber
