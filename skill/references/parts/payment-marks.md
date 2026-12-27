# payment-marks

Marks of Visa, Mastercard, JCB, UnionPay, American Express, Diners Club, Discover, Apple Pay, Google Pay, PayPal, PayPay, Alipay, and WeChat Pay in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). They come with `payment-card` and `payment-method`; import single ones to show what a shop accepts. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: decoration, or a way to pay you don’t offer.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-marks
```

Files: `payment-marks.tsx`, `payment-marks.css`. Comes with: `part`, `payment-number`.

## Components

- `VisaMark`
- `MastercardMark`
- `JcbMark`
- `UnionPayMark`
- `AmexMark`
- `DinersMark`
- `DiscoverMark`
- `ApplePayMark`
- `GooglePayMark`
- `PayPalMark`
- `PayPayMark`
- `AlipayMark`
- `WeChatPayMark`

Also exports: `networkMarks`.
