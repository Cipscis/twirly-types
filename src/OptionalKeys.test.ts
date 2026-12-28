import type { Equals, Expect } from '../test';
import type { OptionalKeys } from './OptionalKeys';

type TestCase = Expect<Equals<
	OptionalKeys<{
		foo: number;
		bar?: string;
		foobar?: boolean;
	}>,
	'bar' | 'foobar'
>>;
