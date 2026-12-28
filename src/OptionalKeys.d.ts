/**
 * Extract the optional keys of a type.
 *
 * @see {@link https://stackoverflow.com/a/52991061/1710523 StackOverflow answer}
 */
export type OptionalKeys<T> = {
	[K in keyof T]-?: {} extends Pick<T, K>
		? K
		: never;
}[keyof T];
