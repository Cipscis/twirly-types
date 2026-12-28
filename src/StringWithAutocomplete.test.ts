import type { Equals, Expect } from '../test';
import type { StringWithAutocomplete } from './StringWithAutocomplete';

type TestCase = Expect<Equals<
	StringWithAutocomplete<'foo' | 'bar'>,
	'foo' | 'bar' | (string & {})
>>;
