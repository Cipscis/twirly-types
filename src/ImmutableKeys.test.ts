import type { Equals, Expect } from '../test';
import type { ImmutableKeys } from './ImmutableKeys';

type TestCase = Expect<Equals<
	ImmutableKeys<{
		readonly foo: number;
		bar?: string;
		readonly foobar?: boolean;
	}>,
	'foo' | 'foobar'
>>;
