# payment-order

Sorts payment methods by what is common in the region of a locale, and parts them into groups.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-order
```

Files: `payment-order.ts`.

Also exports: `groupOf`, `usualFirst<Method>( methods: readonly Method[], kindOf: (method: Method) => PaymentMethodKind | undefined, locale: string, ): readonly Method[]`, `inGroups<Method>( methods: readonly Method[], kindOf: (method: Method) => PaymentMethodKind | undefined, ): readonly (readonly [PaymentMethodGroup, readonly Method[]])[]`.
