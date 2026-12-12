# 3D model credits

## grom-barbarian.glb

- Source: "Barbarian" from KayKit : Adventurers Character Pack 1.0 by Kay Lousberg (https://www.kaylousberg.com)
- License: Creative Commons Zero (CC0 1.0), https://creativecommons.org/publicdomain/zero/1.0/
- Free for personal, educational and commercial use. Credit isn't required, but we give it gladly.
- Changes for this game: kept only the 2-handed axe, helmet and cape, and only the six animations the
  game uses (2H_Melee_Idle, 2H_Melee_Attack_Chop, Hit_A, Block, Death_A, Cheer). That cut the file from
  3.6 MB to about 0.5 MB.

To swap in a model of your own from Blender: export a rigged character as glTF Binary (.glb) with the
same animation names (or change the clip names in `src/three/GlbHero.tsx`), drop it in this folder,
and point `url` at it.
