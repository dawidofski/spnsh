import { compile } from './dsl';
import { c2u1, c2u2, c2u3, c2u4, c2u5 } from './units/c2-a';
import { c2u6, c2u7, c2u8, c2u9, c2u10 } from './units/c2-b';
import { c2u11, c2u12, c2u13, c2u14 } from './units/c2-c';
import { c2u15, c2u16, c2u17, c2u18 } from './units/c2-d';
import { c2u19, c2u20, c2u21, c2u22 } from './units/c2-e';
import { c2u23, c2u24, c2u25 } from './units/c2-f';
export default [c2u1, c2u2, c2u3, c2u4, c2u5, c2u6, c2u7, c2u8, c2u9, c2u10, c2u11, c2u12, c2u13, c2u14, c2u15, c2u16, c2u17, c2u18, c2u19, c2u20, c2u21, c2u23, c2u24, c2u25, c2u22].map(compile);
