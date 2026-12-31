`collapse={4-12}` folds lines away until the reader opens them:

```yaml title=".github/workflows/flakehub.yml" showLineNumbers collapse={4-12} {18}
on:
  push:
    tags: ["v*.*.*"]
  workflow_dispatch:
    inputs:
      tag:
        description: "The tag to publish"
        type: string
        required: true

permissions:
  contents: read

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
    steps:
      - uses: DeterminateSystems/flakehub-push@main
        with:
          visibility: public
```
