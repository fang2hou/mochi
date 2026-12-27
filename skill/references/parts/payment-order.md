# payment-order

Sorts payment methods by what is common in the region of a locale.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-order
```

Files: `payment-order.ts`.

Also exports: `usualFirst<Method>( methods: readonly Method[], kindOf: (method: Method) => PaymentMethodKind | undefined, locale: string, ): readonly Method[]`.
