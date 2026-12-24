# First Flight · Production record

[View First Flight](https://paulreverre.github.io/history-in-motion/#first-flight) · [Exhibition notes](../PRODUCTION.md)

This silent AI reconstruction includes two generated shots. The film is an interpretation. The elapsed time and distance of the original flight come from the historical record.

### First Flight · 17 December 1903

[Library of Congress plate](https://www.loc.gov/pictures/item/00652085/) · [National Park Service account](https://www.nps.gov/places/12-12-seconds-that-changed-the-world.htm) · [5,000 × 3,604 TIFF](https://tile.loc.gov/storage-services/master/pnp/ppprs/00600/00626u.tif)

John T. Daniels operated Orville Wright’s camera at Kill Devil Hills, North Carolina. The first powered, controlled flight lasted twelve seconds and covered 120 feet. This glass negative shows both skids above the launch rail. The broken corner is part of the plate. The Library lists no known restrictions on publication. The 1903 image is in the US public domain.

The AI edit uses the supplied closer view of the same scene. It retains the diagonal rail, the prone pilot, Wilbur to the right and the tools on the sand. The flat, diffuse light suggests restraint in the shadows. The blue-grey sky, cream cloth, wind-scoured sand, strut details and coat colour are interpretations. The central wing structure is the hardest feature to preserve when the plane recedes. The model sharpens the low horizon and changes the rigging slightly.

## Motion review

Scores are curatorial judgements on a ten-point scale. Photorealism asks whether the frame resembles a camera exposure. Fidelity covers composition, identity, materials and the direction of the event. Motion assesses physical plausibility. Consistency covers frame-to-frame geometry and texture. Quality includes definition and overlays. All playable takes were decoded and sampled. No score is assigned to an upload, a queue entry or a failed request.

| Study and take | Photorealism | Historical fidelity | Motion realism | Temporal consistency | Visual quality |
|---|---:|---:|---:|---:|---:|
| First Flight · MiniMax opening | 7 | 7 | 6 | 7 | 7 |
| First Flight · Wan continuation | 7 | 6 | 6 | 7 | 6 |
| **First Flight · joined film** | **7** | **7** | **6** | **6** | **7** |

### First Flight

Wan motion brief, seed 19031217

> Locked tripod, a single continuous natural colour documentary shot on a cold windy morning on flat sand in 1903. Seen from behind, the powered wooden Wright Flyer is already clear of the rail. It flies steadily away from the camera towards the distant dunes, gaining only a little height into a strong headwind. Its two pale muslin wings keep the same rigid span, many fine vertical struts and taut wires. The twin rear propellers flicker in rotational blur. The dark pilot stays lying prone in the centre. The man at far right takes two running steps forward on the sand, slowing to watch, coat hem fluttering. The shadow follows under the skids. The rail and tools stay fixed. Level horizon, constant exposure, winter daylight, realistic scale.

The [Mind Forge](https://mindforgeai.app/free-image-to-video-no-signup) guest pool was full. The same shorter instruction went to [Image To Video](https://image-to-video.pro/) with LTX Video, five seconds, landscape, 720p requested.

> Locked tripod on flat sand in a strong headwind, 1903. Seen from behind, the wooden Wright Flyer flies steadily away towards the distant dunes, rising only slightly. Keep both pale muslin wings rigid, the vertical struts, tension wires and skids intact. Two rear propellers spin with fine motion blur. The pilot stays lying prone. The man at far right strides forward two paces, slowing to watch, his coat hem fluttering. Shadow follows under the plane. Rail, tools, dunes and camera stay fixed. Cold daylight, one continuous natural colour documentary shot, silent, no titles.

[Raphael](https://raphael.app/image-to-video) · MiniMax H3 Turbo, 16:9, 480p, 4 s, automatic prompt enhancement and sound off. The free plan limits outputs to [noncommercial uses](https://raphael.app/tos). The frame retains both wingtips and people while trimming sky and sand.

> A candid single tripod shot, sand flats at Kill Devil Hills in cold morning light. The camera is behind a Wright Flyer moving slowly away, straight into a stiff headwind. The fragile wood and muslin biplane glides a few feet above the ground, slowly getting smaller. Twin propellers spin. The pilot remains prone on the lower wing. At far right the lone man takes a couple of steps and watches it leave him behind. Preserve the original wing geometry and struts, static tools and launch rail. Only the aircraft, shadow and man move. True speed, unbroken view.

The first clip contains 107 frames at 24 fps (4.46 s) at 864 × 480. Wilbur stops and the aircraft continues into the distance. The rail and tools remain fixed. The pilot and the bracing wires lose detail as the machine recedes. Wilbur’s steps are stiff and the plane travels to the right faster than the flight path in the opening frame suggests.

A second Raphael request used frame 96 of the first clip. No playable file from that request or the queued LTX job was available for review. Neither appears in the finished film.

> A fixed tripod documentary view from behind. The same early powered biplane is in flight and continues smoothly away from the camera, receding steadily into the distance over flat sands. Both white cloth wings stay straight, level and intact. The little plane remains just above the sand, passing beyond the man and gradually becoming smaller as it goes. The single man in the dark suit stands still, back to camera, watching the aircraft, his jacket stirring slightly. A faint trail of sand dissipates downwind. Identical morning light and a completely stationary camera, dunes, launch rail and tools.

**Closing shot.** [Wan 2.2 14B rCM](https://huggingface.co/spaces/linoyts/wan2-2-i2v-rCM) on ZeroGPU used the last decoded MiniMax frame. A 2.5 s request needed 36 GPU seconds against an available 32. Reducing the duration to 1.5 s worked. Settings were four steps, guidance 1 in both stages, fixed seed 19031218. The service delivered 25 frames at 16 fps and 832 × 480.

> Locked tripod, documentary shot from behind on a cold windy morning. The powered 1903 biplane keeps flying straight away from the camera, shrinking slowly over the flat sand, a few feet above its moving shadow. Both long pale wings stay taut, level, parallel and intact. Twin propellers spin. The pilot remains prone between the struts. The man in the dark coat stands with his back to us, watching. Only his coat hem stirs in the wind. A faint veil of blowing sand thins out to the left. The dunes, horizon, rail and tools stay completely fixed. Continuous natural light.

Negative prompt

> camera movement, pan, zoom, cuts, extra aircraft, new people, running, wheels, changing wing shape, modern airplane, approaching plane, text, grain

**Final edit.** The Wan service cropped 16 pixels from each side. The opening shot has the same fixed crop. The edit uses 106 MiniMax frames and all 25 Wan frames, with the first Wan frame replacing the shared reference. The native 24 and 16 fps timings are preserved in a variable-rate H.264 MP4. A small constant brightness and chroma correction on the second shot reduces a visible exposure change. The edit uses no slow motion, repeated frames, interpolation, camera effects or synthetic sound.

The wings line up at 4.42 s. Look for a small change in sand texture at the join and a change in cadence in the last second. The distant pilot, spinning propellers and lift are less convincing than the static foreground. The reconstruction cannot establish the Flyer’s speed or altitude.
