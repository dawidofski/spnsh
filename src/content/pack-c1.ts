import { compile } from './dsl';
import { c1u1, c1u2, c1u3, c1u4, c1u5 } from './units/c1-a';
import { c1u6, c1u7, c1u8, c1u9, c1u10 } from './units/c1-b';
import { c1u11, c1u12, c1u13, c1u14, c1u15 } from './units/c1-c';
import { c1u16, c1u17, c1u18, c1u19, c1u20 } from './units/c1-d';
import { c1u21, c1u22, c1u23, c1u24 } from './units/c1-e';
import { c1u25, c1u26, c1u27, c1u28 } from './units/c1-f';
import { c1u29, c1u30, c1u31, c1u32 } from './units/c1-g';
export default [c1u1, c1u2, c1u3, c1u4, c1u5, c1u6, c1u7, c1u8, c1u9, c1u10, c1u11, c1u12, c1u13, c1u14, c1u15, c1u16, c1u17, c1u18, c1u19, c1u20, c1u21, c1u22, c1u23, c1u24, c1u25, c1u26, c1u27, c1u29, c1u30, c1u31, c1u32, c1u28].map(compile);
