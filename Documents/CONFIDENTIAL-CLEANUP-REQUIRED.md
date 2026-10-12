# Confidential material: cleanup status

The two MyPropGuard files that used to sit in this folder named a venture and
held internal working material. Code Review #10 on the October review sheet
required their removal before this repository transfers to the Ighodalo-Labs
organisation.

## Done

- `MyPropGuard Creative Brief.html` removed from the working tree and the index.
- `MyPropGuard Working Document.html` removed from the working tree and the index.

## Still required, before the repository is transferred

They remain in the Git history, so anyone with repository access can still
recover them. The history must be rewritten before the transfer, because the
new organisation inherits the full history.

Run this on a fresh clone, with no other work in flight:

```bash
# from a clean clone of the repository
pip install git-filter-repo
git filter-repo --invert-paths \
  --path "Documents/MyPropGuard Creative Brief.html" \
  --path "Documents/MyPropGuard Working Document.html"

# confirm nothing is left
git log --all --oneline -- "Documents/MyPropGuard*"   # expect no output

git push --force --all
git push --force --tags
```

This rewrites every commit hash. Do it **before** the transfer, tell Desmond
first, and expect anyone else with a clone to re-clone afterwards.

## Rule going forward

Do not copy venture names or internal details from client or venture material
into public pages, image file names or public documentation.
