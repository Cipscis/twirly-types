import type { Identical } from './Identical';

/**
 * Extract the readonly keys of a type.
 */
export type ImmutableKeys<T> = {
	// For each key, if it's identical to a readonly one, set its type to its name
	[K in keyof T]-?: Identical<
		Pick<T, K>,
		Readonly<Pick<T, K>>,
		K
	>;
	// Once we're done, immediately index into this mapped type to retrieve the readonly property names
}[keyof T];
