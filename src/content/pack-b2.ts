import { compile } from './dsl';
import { b2u1, b2u2, b2u3, b2u4, b2u5 } from './units/b2-a';
import { b2u6, b2u7, b2u8, b2u9, b2u10 } from './units/b2-b';
export default [b2u1, b2u2, b2u3, b2u4, b2u5, b2u6, b2u7, b2u8, b2u9, b2u10].map(compile);
