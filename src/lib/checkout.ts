/** Only real Contra payment/product links render as checkout buttons. */
export function isCheckout(url?: string): url is string {
  return !!url && /^https:\/\/(www\.)?contra\.com\//.test(url);
}
