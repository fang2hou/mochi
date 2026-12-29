# payment-marks

Marks of Visa, Mastercard, JCB, UnionPay, American Express, Diners Club, Discover, Apple Pay, Google Pay, PayPal, and Amazon Pay in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import the ones a shop accepts; the others cost nothing. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: decoration, or a way to pay you don’t offer.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-marks
```

Files: `payment-marks.tsx`. Comes with: `payment-mark`, `payment-number`.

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
- `AmazonPayMark`

Also exports: `networkMarks`.
