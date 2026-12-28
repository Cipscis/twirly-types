import type { Equals, Expect } from '../test';
import type { EnumTypeOf } from './EnumTypeOf';

type TestCase = Expect<Equals<
	EnumTypeOf<{
		A: 'a';
		B: 'b';
		C: 'c';
	}>,
	'a' | 'b' | 'c'
>>;
