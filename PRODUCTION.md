# Timeline production record

[Open the exhibition](https://paulreverre.github.io/history-in-motion/) · [First Flight, Migrant Mother and Earthrise production notes](pilot/PRODUCTION.md)

## Scope and sources

The timeline combines the three pilot studies with seven other photographs. The existing First Flight colour, scan and film files were left intact. The 1936 entries are ordered by month. A Little Spinner is the 1908 Lewis Hine photograph of a child in a cotton mill.

The three supplied photographs were checked against these reproductions. The supplied files guided the colour work. Web views are resized or re-encoded copies. Higher-resolution downloads are kept separately.

* The Great Chains. [The Met, Robert Howlett, 1857](https://www.metmuseum.org/art/collection/search/283083), 2,851 × 3,722. Howlett’s portrait shows Isambard Kingdom Brunel in front of the chains that restrained the Great Eastern during launch. The Met marks its image public domain.
* Jesse Owens’ Salute. [AP-distributed photograph and publication record](https://commons.wikimedia.org/wiki/File:Jesse_Owens_Salute.jpg), 3,688 × 4,500. Commons lists US public domain status based on publication without notice. [Olympedia](https://www.olympedia.org/results/58318) dates the long jump final to 4 August 1936. The 11 August date on the copy is a press date.
* I Have a Dream. [NPS image record](https://commons.wikimedia.org/wiki/File:Martin_Luther_King_Jr_National_Historic_Site_(36233249121).jpg), 5,163 × 3,407. The National Park Service shared [Martin Luther King Jr National Historic Site](https://www.flickr.com/photos/42600860@N02/36233249121) under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). The archive also notes US public domain status. Colour and motion were generated for this exhibition. The [King Institute](https://kinginstitute.stanford.edu/i-have-dream) documents the speech. The pictured gesture cannot be synchronised to a sentence.
* The Last Rail. Andrew J. Russell, 10 May 1869. The [restored public domain print](https://commons.wikimedia.org/wiki/File:East_and_West_Shaking_hands_at_the_laying_of_last_rail_Union_Pacific_Railroad_-_Restoration.jpg) comes from Yale, restored by Adam Cuerden. The [National Park Service](https://www.nps.gov/gosp/learn/historyculture/a-moment-in-time.htm) identifies the engineers and their locomotives. The new Wan film supersedes the earlier exhaust simulation.

## Motion review

The three subjects chosen for this Wan 2.2 pass were The Last Rail, Jesse Owens’ Salute and I Have a Dream. Only completed, decoded films receive scores. The goal was 8 out of 10 in each category. Each judgement compares the film with its source for material and facial realism, historical composition, physical movement, continuity over time and image quality.

| Study | Photorealism | Historical fidelity | Motion realism | Temporal consistency | Visual quality |
|---|---:|---:|---:|---:|---:|
| The Last Rail | 8 | 8 | 8 | 7 | 8 |
| I Have a Dream | 8 | 7 | 7 | 8 | 8 |

The [Wan 2.2 image-to-video Space](https://huggingface.co/spaces/Saravutw/WAN2.2_I2V_LIGHTNING_4-8step_custom) ran on the free [ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu) allowance. The completed films use a 5 s request, 81 generated frames at 16 fps, UniPC Multistep, flow shift 3, guidance 1 in both stages and export quality 9. The Space uses the negative prompt only above guidance 1. No frame interpolation, artificial camera moves, slow motion or sound were added. The downloadable cloud files were decoded in full. H.264 web copies retain each frame and its original timing. The web encodes were decoded again and compared with the originals.

The remaining three older Wan films for A Little Spinner, Into the Jaws of Death and Above Nagasaki use monochrome references and 53 frames at 16 fps. The new colour stills are independent studies. The Great Chains has a colour still only. It was outside the requested three-video pass.

### The Last Rail

832 × 640 · 16 fps · 5.06 s · 6 steps · seed 18690510.

[Play the film](media/last-rail.mp4)

The chimneys emit distinct plumes that drift in the same wind. Both engines hold their shape, as does the handshake. Some faces and hat brims shift in the crowd, and a few small movements look abrupt.

Motion direction

> This exact photograph becomes a single live-action shot in bright Utah sunshine. Tripod locked, wide group portrait. Both steam locomotives are parked and immobile. A small puff of translucent grey exhaust curls up out of the opening of the wide left smokestack, bends gently to screen right in the wind and disperses. A faint wisp rises from the narrow right chimney. A slight breeze ripples the nearest sagebrush. Everyone is holding a pose for the photographer, the two central hands remain clasped and both bottles stay raised. Preserve the original faces, clothes, wheels and engine parts. Fixed perspective and constant exposure, fine realistic textures, restrained motion in real time.

### Jesse Owens’ Salute

No film was returned. A queue timeout and an aborted GPU task consumed the remaining allowance. The gallery presents the archive and colour study only. There is no substitute motion or rating.

Motion direction

> A continuous, steady contemporary documentary shot of a historic Olympic medal ceremony. The three athletes remain on the same podium steps, holding the exact poses of the photograph throughout. Jesse Owens in the centre takes one quiet breath, the fabric at his chest rises slightly and settles, his eyes blink once, his right hand stays at his brow. A breeze lightly stirs the little oak leaves. Behind them the soft distant crowd shifts gently, individual spectators turn their heads. All athletes stay solemn and keep looking ahead. Natural skin, consistent facial structure, identical clothing, unchanged hands. Fixed tripod, no reframing. Even natural daylight.

### I Have a Dream

832 × 544 · 16 fps · 5.06 s · 4 steps · seed 19630828.

[Play the film](media/dream.mp4)

The light, face and monument stay recognisable throughout. The raised hand moves higher, its fingers soften and King appears to form words. The crowd and cameras change in small ways. The photograph cannot establish what he said or how he moved.

Motion direction

> A single quiet documentary shot just after the speech. The camera is locked on a tripod. Dr. King holds his raised hand steady to acknowledge the gathering. He blinks once gently, his lips settle closed, and he takes a quiet breath. His exact face, moustache, suit, lapel button and raised fingers stay consistent. His other hand holds the same papers against the rail, one paper edge barely flutters in the light breeze. The two press cameras stay up. Small independent movements among the distant spectators, gentle leaf movement in the trees. Stationary monument, pool and railing. Same framing, natural summer light and skin texture. Silent, restrained, continuous action.

## Colour reconstructions

The built-in OpenAI image tool produced the following six new stills from the corresponding photographic references. The interface exposed no model revision or seed. The colour palette and reconstructed detail are interpretive. The two attempted edits of the 1936 Olympic photograph returned no image. With approval, [DDColor](https://huggingface.co/spaces/gudada/DDColor) colourised the original photograph in the cloud, retaining the 1,280 × 1,562 frame. No text prompt was used by DDColor. Some colour bleeds into the white uniforms.

### The Great Chains

[Source view](media/chains.jpg) · [Colour study](media/chains-colour.png)

> Use case: identity-preserve. Edit reference image one, the complete vertically framed studio-quality 1857 photograph of engineer Isambard Kingdom Brunel leaning before the launching chains of SS Great Eastern at Millwall. Reconstruct this precise photograph in modern true colour. Match his exact likeness, brow and gaze, full head to toe position, worn top hat, dark weathered wool frock coat and waistcoat, high cream shirt collar, dark neckcloth, diagonal strap, fine watch chain, cigar at its exact angle, hands in pockets, dirt on boots and the original mighty iron links. Keep the giant chain pattern, timber block and entire original composition, 1280:1672 vertical proportions. Cool diffuse London daylight. Dull dark iron with diverse rust patches, soot, pale brown earth and soft charcoal tailoring. Natural skin with visible pores and realistic sideburns. Delicate depth of field, no stage lighting. Do not add details, lettering, smoke, grain, filters, sepia or motion. This is a single high-fidelity colour photograph as a documentary cinematographer would capture it today.

### The Last Rail

[Source view](media/last-rail.jpg) · [Colour study](media/last-rail-colour.png)

> Use case: historical-scene. Make a photorealistic full colour restoration of the uploaded 1869 Andrew J. Russell photograph at Promontory Summit, keeping the EXACT original composition and 1.315:1 aspect. Imagine one documentary photograph on a modern high resolution camera in the original place at that instant. Preserve both stationary steam locomotives, the huge black funnel on the left and thin chimney on the right, the square lanterns, rivets, brass trim, muted red and blue-black details, and the men posed on their boilers. Keep each person exactly where they are with original period clothing, stances, hand positions and individual faces. Keep the two extended arms with bottles in the middle sky and handshake directly below them at the centre. Dusty grey, brown and navy wool, ochre earth, muted sage, pale blue Utah sky with hard midday sun. Keep the machinery and faces clear, believable and detailed, with no extra smoke, mountains, flags, extra people, lettering or modern elements. No sepia, grain, retouching glow or artificial skin. Respect the full original frame all the way to each edge.

### A Little Spinner

[Source view](media/little-spinner.jpg) · [Colour study](media/little-spinner-colour.png)

> Use case: identity-preserve. Faithfully restore the attached Lewis Hine 1908 historical photograph as a high resolution natural colour documentary still. Replicate the exact viewpoint down the mill aisle, identical rows of spinning machines, the off-centre child standing at her original modest size in the distance, identical sober expression, hands, age, period work dress and dark stockings, foreground partial figure at right, cotton lint and striped light on the floor. Use indirect daylight through left factory windows, cool muted grey and green iron, dull wood, unbleached yarn, faded grey-blue cotton dress, unretouched skin. Keep both diffuse foreground and distant focal plane. Match original 1.355:1 landscape frame. Dignified archival interpretation. No modern elements, signs, fabricated figures, fashion treatment, blur filter, grain, glamour or dramatic colour effects.

### Into the Jaws of Death

[Source view](media/omaha-beach.jpg) · [Colour study](media/omaha-beach-colour.png)

> Use case: historical-scene. Reconstruct the exact attached June 1944 Coast Guard landing photograph as a faithful natural colour documentary still. Keep the original 5:4 horizontal composition including the massive dark overhead shape across the whole upper edge, both converging grey landing craft sides, metal ramp with detail exactly placed, foreground helmet at lower right, same number, spacing and poses of soldiers wading away with wet olive drab uniforms, packs and dark olive helmets, white sea foam and pale mist over the distant beach. Cold overcast early morning. High fidelity water sheen, salty spray and steel fasteners, muted slate sea with subtle green tones. Natural available light. No additions, no combat effects, no casualties, no smoke beyond what is visible, no artificial grain, sepia, new lettering or movie colour grade. Preserve the source view pixel closely.

### Above Nagasaki

[Source view](media/nagasaki.jpg) · [Colour study](media/nagasaki-colour.png)

> Use case: historical-scene. Make a quiet, factual, modern colour documentary restoration of the supplied August 1945 archival photograph from altitude. Keep the exact vertical 0.835:1 frame, mushroom cloud top silhouette and diagonal billows, thin middle column, dark denser foreground column, lower cloud formations, soft horizon and solar illumination. Preserve foreground and distant layers with their original optical softness. Pale sunlit white and warm grey vapour, dense cool grey and brown ash, muted aerial blue-grey haze between natural clouds with a subdued blue sky at altitude. Match the tonal hierarchy accurately. No visible fire, no orange blast, no city details, no human figures, no writing, no dramatic colour grade, no new objects or sensational embellishments. Full resolution, no scratches or vintage grain.

### I Have a Dream

[Source view](media/dream.jpg) · [Colour study](media/dream-colour.png)

> Use case: identity-preserve. Edit the entire uploaded archival photograph into a faithful photorealistic natural colour reconstruction, aspect ratio 1.515:1 landscape. It is the March on Washington, late August 1963. Match exactly Martin Luther King Jr.'s profile in three-quarter view, his expression, hairline, moustache, hands, raised arm, paper notes in lower hand, lapel button, white shirt and pocket square, charcoal wool suit, dark tie, existing folds and original body position. Keep the rail, trees, huge crowd, Washington Monument at upper left, reflecting pool, scaffold and press photographers operating period cameras at the right in exactly their current places. No podium, new microphones, gestures or signs. Keep the full width of the photograph. Sunlit humid summer afternoon, softly hazy blue sky, deep subdued natural greens, quiet multicoloured period clothing in the distance. True warm skin tones, visible natural pores, subtle light and shadow on tailoring. Premium modern documentary photography with no grain, monochrome, sepia, vignette, added text, artificial sharpening, dramatic filters or invented features. Preserve the dignity and specificity of the original person and moment.
