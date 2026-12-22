import { compile } from './dsl';
import { b1u1, b1u2, b1u3, b1u4, b1u5 } from './units/b1-a';
import { b1u6, b1u7, b1u8, b1u9, b1u10 } from './units/b1-b';
import { b1u11, b1u12, b1u13, b1u14, b1u15 } from './units/b1-c';
import { b1u16, b1u17, b1u18, b1u19, b1u20 } from './units/b1-d';
import { b1u21, b1u22, b1u23, b1u24 } from './units/b1-e';
import { b1u25, b1u26, b1u27, b1u28 } from './units/b1-f';
import { b1u29, b1u30, b1u31, b1u32 } from './units/b1-g';
export default [b1u1, b1u2, b1u3, b1u4, b1u5, b1u6, b1u7, b1u8, b1u9, b1u10, b1u11, b1u12, b1u13, b1u14, b1u15, b1u16, b1u17, b1u18, b1u19, b1u20, b1u21, b1u22, b1u23, b1u24, b1u25, b1u26, b1u27, b1u28, b1u29, b1u30, b1u31, b1u32].map(compile);
