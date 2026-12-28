import type { Equals, Expect } from '../test';
import type { MutableKeys } from './MutableKeys';

type TestCase = Expect<Equals<
	MutableKeys<{
		readonly foo: number;
		bar?: string;
		readonly foobar?: boolean;
	}>,
	'bar'
>>;
