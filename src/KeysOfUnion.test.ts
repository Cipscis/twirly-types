import type { Equals, Expect } from '../test';
import type { KeysOfUnion } from './KeysOfUnion';

type TestCase = Expect<Equals<
	KeysOfUnion<
		| { foo: number; }
		| { bar?: string; }
		| { foobar?: boolean; }
	>,
	'foo' | 'bar' | 'foobar'
>>;
