import { post } from "./post";
import { author } from "./author";
export const schemaTypes = [post, author];
export { guardedPublish } from "./actions";
