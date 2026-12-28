import type { Equals, Expect } from '../test';
import type { DefaultsFor } from './DefaultsFor';

type TestCase = Expect<Equals<
	DefaultsFor<{
		foo: number;
		bar?: string;
		foobar?: boolean;
	}>,
	{
		bar: string;
		foobar: boolean;
	}
>>;
