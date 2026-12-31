`showLineNumbers` numbers each line:

```yaml title=".github/workflows/ci.yml" showLineNumbers
on:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: DeterminateSystems/determinate-nix-action@v3
      - run: nix flake check
```

With `{10}` as well:

```yaml title=".github/workflows/check.yml" showLineNumbers {10}
on:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: DeterminateSystems/determinate-nix-action@v3
      - run: nix flake check
```
