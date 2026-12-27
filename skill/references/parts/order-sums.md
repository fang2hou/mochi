# order-sums

Works out what each saving takes off an order and how many points it can use.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/order-sums
```

Files: `order-sums.ts`.

Also exports: `takeOff( total: number, most: readonly number[], ): readonly TakenOff[]`, `mostPoints( left: number, { balance, worth, step = 1 }: PointsRule, ): number`.
