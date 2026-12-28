import type { Equals } from './Equals';

/**
 * A utility type intended for use within static tests. Expects its generic type argument to be `true`.
 *
 * Designed for use with {@linkcode Equals}.
 *
 * @example
 * ```ts
 * type TestCase = Expect<Equals<
 *     MyType
 *     { expected: 'result'; },
 * >>;
 * ```
 */
export type Expect<T extends true> = T;
