# member-number

Checks the length and check digit of a member number and groups its digits.

```sh
npx @fang2hou/mochi@latest add member-number
```

Files: `member-number.ts`.

Also exports: `longestOf`, `hasRightEnd( number: string, check: NonNullable<MemberNumberRule["check"]>, ): boolean`, `memberNumberState( number: string, rule: MemberNumberRule, ): MemberNumberState`, `groupMemberNumber( number: string, groups: readonly number[] = [4, 4, 4, 4], ): string`.
