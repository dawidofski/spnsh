import { compile } from './dsl';
import { f1, f2, f3, f4 } from './units/foundation-a';
import { f5, f6, f7, f8 } from './units/foundation-b';
export default [f1, f2, f3, f4, f5, f6, f7, f8].map(compile);
