import type { Equals, Expect } from '../test';
import type { ExpandType } from './ExpandType';

type TestCase = Expect<Equals<
	ExpandType<{ foo: number; } & { bar?: string; }>,
	{ foo: number; bar?: string; }
>>;
