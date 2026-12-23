# Empty Mug Texts Entry

[![make.fun entry](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=empty-mug-texts-entry)
[![make.fun rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/zalana28/empty-mug-texts-entry/rank.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=empty-mug-texts-entry)
[![make.fun reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/zalana28/empty-mug-texts-entry/reward.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=empty-mug-texts-entry)

Entry for the make.fun bounty "What Your Empty Mug Texts You at 3 PM": one line of at most 160 characters: a text message from an empty desk mug at 3 PM begging its drinker for a refill.

## The line

> hi, it's your mug at 3pm — empty since the standup, and those last three sips were pure hopeful air. refill me before we both crash?

132 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` by default, creating the
directory if needed, and also leaves a best-effort copy beside the
script. Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry against the brief before writing.

## License

MIT — see [LICENSE](LICENSE).
