import type { ExpandType } from './ExpandType';

/**
 * Modifies an object type to make a subset of its properties required.
 *
 * @example
 * ```ts
 * type Foo = {
 *     id?: number;
 *     value?: string;
 * };
 *
 * type Bar = WithRequired<Foo, 'id'>;
 *   // ^ {
 *   //       id: number | undefined;
 *   //       value?: string;
 *   //   }
 * ```
 */
export type WithRequired<Base, P extends keyof Base> = ExpandType<
	Omit<Base, P> &
	Required<Pick<Base, P>>
>;
