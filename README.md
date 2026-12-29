# Dum Dum's Derriere Depot

A walkable lingerie shop for Spectralvania, outside and inside, made entirely by code.

Dum Dum the ogre is in love with the finest derriere in the land: the full Moon. The whole shop is practice for one garment. The house is dressed like its owner, with a beret on the crooked tower, moss on the roof shoulders, a magenta bikini of two triangle windows in the gable and a round navel window with a gold moon ring. Behind the house two bays wear sequin bloomers, care label included, and those are the fitting rooms. The left wall shows a striped stocking leg under its own eave, the right wall is held together by a laced corset, and gilt letters across the bloomers say FULL MOON. Follow the pink thread from Dum Dum's needle up the stairs to see who the big order is for.

![Street](previews/01_street.jpg)

| Dum Dum at the counter | The big order |
|---|---|
| ![Dum Dum](previews/close_dum_dum.jpg) | ![The Moon](previews/close_moon.jpg) |

| The house shows a leg | The wall that wears a corset |
|---|---|
| ![Leg](previews/close_leg.jpg) | ![Corset](previews/close_corset.jpg) |

## Look at it

Open `index.html` in a browser. It is one file and works without internet.

| Control | What it does |
|---|---|
| W A S D or arrow keys | walk |
| Shift | hurry |
| drag the mouse | look around |
| double-click | lock the mouse, Esc lets go |
| G | dog view, eye at 30 cm |
| 1 to 9 and 0 | jump to a room |
| H | hide the menu |
| phone or tablet | drag on the left to walk, on the right to look |

Doors open when you come close.

## Rooms

Ground floor: stage and window displays, aisle 1 Teeny, aisle 2 Middling, aisle 3 Magnificent, the invisible range, the counter with Dum Dum and the register, a waiting nook, two fitting rooms called Left Cheek and Right Cheek, and a back door. Upstairs: the sewing loft over the aisles, the cloth shelf, the cutting table, the desk with the love letters, and the tower with the Moon.

## Second rendition (1.1.0)

New head for Dum Dum, new tower room (altar, candle ring, failed prototypes on a string, love letters, a constellation called The Great Behind), buttoned love seat, quilted fitting rooms, the leg, the corset, the gilt letters, a swinging trade sign, joke signs and posters on the shelves, kicking legs and hat boxes on top of them, a wall of paper patterns in the loft and a clear view into the display window.

## Files

| File | What |
|---|---|
| `SM_D_dumdum.glb` | the model, in named parts |
| `dumdum.json` | outer size, 3 door leaves, 40 lights and credits, in Unreal centimetres |
| `index.html` | the walk-through |
| `previews/` | pictures, person height and dog height |
| `source/` | the code, textures and fonts |
| `LICENSES.txt` | licences of third-party material |

## Size

Real metres, origin on the ground in the middle of the front door, street side along +x.

- The house itself is 11.6 m deep and 12.6 m wide at the walls, 14.0 m to the top.
- With eaves, signs, fitting-room bays, flags and yard it takes x −17.3 to 3.2 m, z −8.6 to 8.5 m. That is 20.5 × 17.1 m.
- Floors are level at 0.17 m and 3.75 m. Front door opening 2.36 m wide, made for an ogre. Stair: 19 steps of 19 cm.

## For Unreal

- `SM_D_dumdum` is fixed. `_door`, `_door2` and `_door3` have their origin on the hinge. `_sign` and `_fx` are separate parts. `_col` is the simple collision mesh, with a ramp on the stair.
- `open_degrees` in `dumdum.json` is the yaw to use in Unreal. In glTF viewers the same turn has the opposite sign.
- No light is baked into the model, only soft corner shadows in the vertex colours. The browser page has its own baked light.
- The uneven mossy stones close to the walls belong to the model. The rest of the street, the street lamps, sky and chimney steam exist only on the browser page.
- Import into Unreal has not been tried yet.

## Build it again

Needs Node 22.

```
cd source
npm install
node build.mjs          # everything, a few minutes
node build.mjs --fast   # rougher shadows, about a minute
node walktest.mjs       # walks all routes on the collision mesh, as a person and as the dog
node facecheck.mjs      # finds faces that would flicker and flipped faces (add: open, for open doors)
node flicker.mjs        # moves the camera a few millimetres in every room and counts jumping pixels, needs Chromium
node look.mjs figures.mjs out.jpg   # draws single figures and props on a plain background, needs Chromium
node check.mjs          # the four checks above plus the size limits, all at once, prints only what needs attention
node compare.mjs old new out   # two folders of previews side by side
node tri.mjs            # triangles per part of the building
node atlas.mjs          # redraws signs and labels, needs Chromium (set CHROME=path)
node fabrics.mjs        # redraws lace, net and sequins
npm run previews
```

Garments are cut as flat patterns, sewn and hung by the small cloth simulator in `cloth.mjs`. Figures are sculpted in `figures.mjs`. The first build makes them all and takes longer; after that they come from `source/.cache`.

## Credits

See `source/credits.json`. Characters and artwork belong to Spectralvania. Craft was studied from davethegun's buildings; none of their geometry, code or drawings are used.
