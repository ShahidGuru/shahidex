import { cacheLife } from "next/cache";

/** Prerendered and cached; refreshed daily so the copyright year rolls over. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
