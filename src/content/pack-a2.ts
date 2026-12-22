import { compile } from './dsl';
import { a2u1, a2u2, a2u3, a2u4, a2u5 } from './units/a2-a';
import { a2u6, a2u7, a2u8, a2u9, a2u10 } from './units/a2-b';
import { a2u11, a2u12, a2u13, a2u14, a2u15 } from './units/a2-c';
import { a2u16, a2u17, a2u18, a2u19, a2u20 } from './units/a2-d';
export default [a2u1, a2u2, a2u3, a2u4, a2u5, a2u6, a2u7, a2u8, a2u9, a2u10, a2u11, a2u12, a2u13, a2u14, a2u15, a2u16, a2u17, a2u18, a2u19, a2u20].map(compile);
