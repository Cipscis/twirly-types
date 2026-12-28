import type { Identical } from '../src/Identical';

/**
 * A utility type intended for use within static tests. Resolves to `true` if the two generic type arguments are _identical_, otherwise resolves to `false`.
 */
export type Equals<X, Y> = Identical<X, Y, true, false>;
