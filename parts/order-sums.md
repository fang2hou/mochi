# order-sums

Works out what each saving takes off an order and how many points it can use.

```sh
npx @fang2hou/mochi@latest add order-sums
```

Files: `order-sums.ts`.

Also exports: `takeOff( total: number, most: readonly number[], ): readonly TakenOff[]`, `mostPoints( left: number, { balance, worth, step = 1 }: PointsRule, ): number`.
