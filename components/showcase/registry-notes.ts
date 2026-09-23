// Things that don't fit the install-a-component pattern above, but are
// worth documenting so they aren't silently dropped or faked.
export interface RegistryNote {
  label: string
  homepage: string
  note: string
}

export const REGISTRY_NOTES: RegistryNote[] = [
  {
    label: "anime.js",
    homepage: "https://animejs.com",
    note:
      "Not a shadcn registry — it's an animation engine, already installed here as the animejs " +
      "npm package, so there's nothing to `add` and no components to install. It does have a " +
      "large API though, so all 95 of its documented API pages are catalogued above under the " +
      "anime.js filter and link out to its docs (animejs.com refuses to be embedded, same as " +
      "Magic UI). The live bouncing-dots demo in Installed runs this exact package. The `motion` " +
      "animation package is installed the same way, for the same reason.",
  },
]
