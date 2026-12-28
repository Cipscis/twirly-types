import type { ExpandType } from './ExpandType';

/**
 * Modifies an object type to make a subset of its properties required.
 *
 * @example
 * ```ts
 * type Foo = {
 *    id?: number;
 *    value?: string;
 *    brand?: string;
 *};
 *
 *type Bar = RequiredExcept<Foo, 'id'>;
 *  // ^ {
 *  //       id?: number;
 *  //       value: string | undefined;
 *  //       brand: string | undefined;
 *  //   }
 * ```
 */
export type RequiredExcept<Base, P extends keyof Base> = ExpandType<
	Pick<Base, P> &
	Required<Omit<Base, P>>
>;
