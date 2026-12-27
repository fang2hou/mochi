# payment-marks

Simple marks of Visa, Mastercard, JCB, UnionPay, American Express, Apple Pay, Google Pay, Alipay, WeChat Pay, and PayPay on one white plate, from open icon libraries or drawn here. They come with `payment-card` and `payment-method`; import single ones to show what a shop accepts. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: decoration, or a way to pay you don’t offer.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-marks
```

Files: `payment-marks.tsx`, `payment-marks.css`. Comes with: `part`, `payment-number`.

## Components

- `VisaMark`: plus the props of `<svg>`
- `MastercardMark`: plus the props of `<svg>`
- `JcbMark`: plus the props of `<svg>`
- `UnionPayMark`: plus the props of `<svg>`
- `AmexMark`: plus the props of `<svg>`
- `ApplePayMark`: plus the props of `<svg>`
- `GooglePayMark`: plus the props of `<svg>`
- `AlipayMark`: plus the props of `<svg>`
- `WeChatPayMark`: plus the props of `<svg>`
- `PayPayMark`: plus the props of `<svg>`

Also exports: `networkMarks`.
