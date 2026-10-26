# Confidential material: cleanup record

Two internal venture documents used to sit in this folder. Code Review #10 on
the October review sheet required their removal before this repository
transfers to the Ighodalo-Labs organisation.

This file is the record of what was done, so that nobody has to guess later.

## Done

1. Both files removed from the working tree and the index.
2. The Git history rewritten with `git filter-repo --invert-paths`, so the
   files are not present in any commit on any branch.
3. One local tooling checkpoint ref (written by an editor extension) still
   pointed at an old tree containing them. That ref was deleted.
4. Reflogs expired and `git gc --prune=now` run, so the underlying objects are
   gone from the object store, not merely unreferenced.

Verified afterwards, all four returning nothing:

```bash
git log --all --oneline -- "Documents/<name>.html"
git rev-list --all --objects | grep -i "<venture>"
git cat-file -e <original blob sha>          # both blobs
git grep -il "<venture>" $(git rev-list --all)
```

A full backup of the repository as it stood before the rewrite was taken first,
as a Git bundle. Delete that bundle once the force push has landed and been
checked.

## What this means for anyone holding a clone

Every commit hash changed. An older clone is no longer compatible with the
remote and cannot be fixed by pulling. Delete it and clone again.

## Still required

A force push. Until that lands, the old objects remain on the remote. Note that
the affected commit is an ancestor of several branches, not only `main`, so
every branch that is kept has to be force pushed and every branch that is not
needed has to be deleted on the remote.

If the repository was ever forked, or the files ever appeared in a pull
request, GitHub can still serve those objects by direct SHA until it runs
garbage collection. For a private repository with no forks the force push is
enough in practice. Otherwise, ask GitHub Support to run it.

## Rule going forward

Internal or client working material does not belong in this repository, even
when it is excluded from deployment. `.vercelignore` stops a file being served.
It does not stop it being read by anyone with repository access.

Do not copy venture names or internal detail from client or venture material
into public pages, image file names or public documentation. A venture that is
published in the portfolio is a different matter: naming it there is deliberate.
