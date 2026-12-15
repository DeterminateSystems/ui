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
