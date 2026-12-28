import type { Equals, Expect } from '../test';
import type { OptionalExcept } from './OptionalExcept';

type TestCase = Expect<Equals<
	OptionalExcept<{
		foo: number;
		bar: string;
		foobar: boolean;
	}, 'foobar'>,
	{
		foo?: number;
		bar?: string;
		foobar: boolean;
	}
>>;
