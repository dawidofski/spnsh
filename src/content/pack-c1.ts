import { compile } from './dsl';
import { c1u1, c1u2, c1u3, c1u4, c1u5 } from './units/c1-a';
import { c1u6, c1u7, c1u8, c1u9, c1u10 } from './units/c1-b';
import { c1u11, c1u12, c1u13, c1u14, c1u15 } from './units/c1-c';
import { c1u16, c1u17, c1u18, c1u19, c1u20 } from './units/c1-d';
export default [c1u1, c1u2, c1u3, c1u4, c1u5, c1u6, c1u7, c1u8, c1u9, c1u10, c1u11, c1u12, c1u13, c1u14, c1u15, c1u16, c1u17, c1u18, c1u19, c1u20].map(compile);
