{
  inputs = {
    nixpkgs.url = "https://flakehub.com/f/DeterminateSystems/nixpkgs-weekly/*";
  };

  outputs =
    inputs:
    let
      systems = [
        "aarch64-darwin"
        "aarch64-linux"
        "x86_64-linux"
      ];

      forEachSystem =
        f:
        inputs.nixpkgs.lib.genAttrs systems (
          system:
          f {
            pkgs = inputs.nixpkgs.legacyPackages.${system};
          }
        );
    in
    {
      devShells = forEachSystem (
        { pkgs }:
        {
          default = pkgs.mkShellNoCC {
            name = "determinate-ui";

            buildInputs = [
              pkgs.codespell
              pkgs.nodejs_latest
              pkgs.process-compose
            ];

            # The browsers for the story tests, from Nix rather than
            # `playwright install`. They're built for one Playwright release,
            # so package.json pins `playwright` to this one's version.
            PLAYWRIGHT_BROWSERS_PATH = pkgs.playwright-driver.browsers;
            PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
            PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1";
          };

          publish = pkgs.mkShellNoCC {
            name = "publish";

            buildInputs = [
              pkgs.nodejs_latest
            ];
          };
        }
      );
    };
}
