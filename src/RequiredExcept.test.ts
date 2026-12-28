import type { Equals, Expect } from '../test';
import type { RequiredExcept } from './RequiredExcept';

type TestCase = Expect<Equals<
	RequiredExcept<{
		foo?: number;
		bar?: string;
		foobar?: boolean;
	}, 'foobar'>,
	{
		foo: number;
		bar: string;
		foobar?: boolean;
	}
>>;
