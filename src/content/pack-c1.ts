import { compile } from './dsl';
import { c1u1, c1u2, c1u3, c1u4, c1u5 } from './units/c1-a';
import { c1u6, c1u7, c1u8, c1u9, c1u10 } from './units/c1-b';
export default [c1u1, c1u2, c1u3, c1u4, c1u5, c1u6, c1u7, c1u8, c1u9, c1u10].map(compile);
