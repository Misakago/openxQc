# Garage simulator

From the repository root, stage the static site and its media in a fresh directory, then preview it locally.

```bash
build=$(mktemp -d)/public
python3 scripts/build_site.py "$build"
python3 -m http.server 8080 --directory "$build"
```

Open http://localhost:8080/. Use `?lang=en&fix=3&roll=1` to reproduce the 395-vehicle rollback. Media credits are in the [archive](./memes/README.md).
