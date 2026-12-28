import type { OptionalKeys } from './OptionalKeys';

/**
 * Extract the required keys of a type.
 */
export type RequiredKeys<T> = Exclude<keyof T, OptionalKeys<T>>;
