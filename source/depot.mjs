// Puts the whole shop together.
import {part} from './lib.mjs';import {N0} from './plan.mjs';import {shell} from './shell.mjs';import {street} from './street.mjs';import {shop} from './shop.mjs';
export const make=()=>{shop();shell();street();part(N0)};
