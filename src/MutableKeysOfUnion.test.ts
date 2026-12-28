import type { Equals, Expect } from '../test';
import type { MutableKeysOfUnion } from './MutableKeysOfUnion';

type TestCase = Expect<Equals<
	MutableKeysOfUnion<
		| { foo: number; }
		| { readonly bar?: string; }
		| { foobar?: boolean; }
	>,
	'foo' | 'foobar'
>>;
