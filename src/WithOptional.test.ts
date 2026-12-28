import type { Equals, Expect } from '../test';
import type { WithOptional } from './WithOptional';

type TestCase = Expect<Equals<
	WithOptional<{
		foo: number;
		bar: string;
		foobar: boolean;
	}, 'foo' | 'bar'>,
	{
		foo?: number;
		bar?: string;
		foobar: boolean;
	}
>>;
