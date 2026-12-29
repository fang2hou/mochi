# order-sums

Works out what each saving takes off an order and how many points it can use.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz order-sums
```

Files: `order-sums.ts`.

Also exports: `takeOff( total: number, most: readonly number[], ): readonly TakenOff[]`, `mostPoints( left: number, { balance, worth, step = 1 }: PointsRule, ): number`.
