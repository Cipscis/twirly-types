import type { Equals, Expect } from '../test';
import type { ImmutableKeysOfUnion } from './ImmutableKeysOfUnion';

type TestCase = Expect<Equals<
	ImmutableKeysOfUnion<
		| { readonly foo: number; }
		| { bar?: string; }
		| { readonly foobar?: boolean; }
	>,
	'foo' | 'foobar'
>>;
