`title="flake.nix"` names the file:

```nix title="flake.nix"
{
  inputs.nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";

  outputs = { self, nixpkgs }: {
    packages.x86_64-linux.default = nixpkgs.legacyPackages.x86_64-linux.hello;
  };
}
```

A shell language gets a terminal's frame:

```shell
fh init
git push origin main
```

`frame="terminal" title="Log in to FlakeHub"`:

```shell frame="terminal" title="Log in to FlakeHub"
determinate-nixd login
```

`download` adds a link that saves the file, as `download="name.ext"` names it:

```yaml title=".github/workflows/flakehub-publish.yml" download
on:
  push:
    tags: ["v*.*.*"]
jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
    steps:
      - uses: DeterminateSystems/flakehub-push@main
```
