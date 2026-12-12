# phone-dies-line

One funny line about a phone dying at 1%: the goodbye text sent to the charger instead. Run it and it validates the line (single line, at most 160 chars, anchored to the 1% moment) and writes it to `entry.txt`, verifying the file byte-for-byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
