import type { Equals, Expect } from '../test';
import type { WithRequired } from './WithRequired';

type TestCase = Expect<Equals<
	WithRequired<{
		foo?: number;
		bar?: string;
		foobar?: boolean;
	}, 'foo' | 'bar'>,
	{
		foo: number;
		bar: string;
		foobar?: boolean;
	}
>>;
