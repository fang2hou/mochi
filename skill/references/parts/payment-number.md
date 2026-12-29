# payment-number

Detects the network of a card number, groups its digits, and catches typing mistakes in the number and expiry.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-number
```

Files: `payment-number.ts`.

Also exports: `networkRules`, `ruleOf`, `digitsOf`, `networkOf(number: string): PaymentNetwork | undefined`, `longestNumber`, `groupsOf( digits: string, groups: readonly number[], ): readonly string[]`, `formatCardNumber(number: string): string`, `hasCheckDigit(digits: string): boolean`, `numberProblem(number: string): CardProblem | undefined`, `expiryDigits(text: string): string`, `formatExpiry`, `expiryProblem( digits: string, now: Date, ): CardProblem | undefined`.
