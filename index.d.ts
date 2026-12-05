// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/encodeurl 1.0 (DefinitelyTyped, MIT), so
// code typed against @types/encodeurl compiles unchanged.

export = encodeUrl

/**
 * Encode a URL to a percent-encoded form, excluding already-encoded
 * sequences: every non-URL code point is encoded as UTF-8, a "%" is
 * encoded only when it does not start a valid sequence, and unpaired
 * surrogates become the Unicode replacement character.
 */
declare function encodeUrl(url: string): string
