import type { Equals, Expect } from '../test';
import type { RequiredKeys } from './RequiredKeys';

type TestCase = Expect<Equals<
	RequiredKeys<{
		foo?: number;
		bar: string;
		foobar: boolean;
	}>,
	'bar' | 'foobar'
>>;
