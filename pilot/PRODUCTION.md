# History in Motion · Three motion studies

[Open the three studies on the timeline](https://paulreverre.github.io/history-in-motion/pilot/) · [Main exhibition](https://paulreverre.github.io/history-in-motion/)

## What you’re seeing

A camera documented one moment in each scene. The next seconds are inventions. Each AI still was generated from a photograph and used as the starting image for a cloud image-to-video model. Original opens the complete archive view. Compare keeps it alongside the AI still or film. The two images sometimes have different edges. The viewer fits both independently so that subject matter remains visible. The films are silent. No sound was recorded with the photographs.

This document records the earlier pilot. Its three films now appear on the [revised timeline](../PRODUCTION.md), and all previous pilot links open the corresponding exhibit. For the three studies, select **AI film** to play, then **Compare** to see the original alongside it. Use the arrow keys to move between photographs, C to compare, F for fullscreen and Space to play or pause outside the controls.

| Watch the study | Cloud generation | Screen copy | Length |
|---|---|---|---|
| [First Flight](https://paulreverre.github.io/history-in-motion/pilot/#first-flight) | MiniMax H3 Turbo and Wan 2.2 rCM | 832 × 480, 131 frames | 5.94 s |
| [Migrant Mother](https://paulreverre.github.io/history-in-motion/pilot/#migrant-mother) | FreeGenVideo | 768 × 960, 124 frames | 5.17 s |
| [Earthrise](https://paulreverre.github.io/history-in-motion/pilot/#earthrise) | MoveFrame | 480 × 480, 124 frames | 5.17 s |

These films are for review in a noncommercial exhibition. The archive’s permissions cover its source photographs. Separate terms apply to generated material, including [Raphael’s noncommercial restriction for free outputs](https://raphael.app/tos), [FreeGenVideo’s conditions](https://freegen.video/terms) and [MoveFrame’s conditions](https://moveframe.app/terms/).

## Source and reconstruction decisions

### First Flight · 17 December 1903

[Library of Congress plate](https://www.loc.gov/pictures/item/00652085/) · [National Park Service account](https://www.nps.gov/places/12-12-seconds-that-changed-the-world.htm) · [5,000 × 3,604 TIFF](https://tile.loc.gov/storage-services/master/pnp/ppprs/00600/00626u.tif)

John T. Daniels operated Orville Wright’s camera at Kill Devil Hills, North Carolina. The first powered, controlled flight lasted twelve seconds and covered 120 feet. This glass negative shows both skids above the launch rail. The broken corner is part of the plate. The Library lists no known restrictions on publication. The 1903 image is in the US public domain.

The AI edit uses the supplied closer view of the same scene. It retains the diagonal rail, the prone pilot, Wilbur to the right and the tools on the sand. The flat, diffuse light suggests restraint in the shadows. The blue-grey sky, cream cloth, wind-scoured sand, strut details and coat colour are interpretations. The central wing structure is the hardest feature to preserve when the plane recedes. The model sharpens the low horizon and changes the rigging slightly.

### Migrant Mother · March 1936

[Library of Congress negative](https://www.loc.gov/pictures/item/2017762891/) · [Series and print comparison](https://guides.loc.gov/migrant-mother/images/) · [Rights statement](https://www.loc.gov/rr/print/res/071_fsab.html) · [6,849 × 8,539 TIFF](https://tile.loc.gov/storage-services/master/pnp/fsa/8b29000/8b29500/8b29516u.tif)

Dorothea Lange photographed Florence Owens Thompson and her children in a pea pickers’ camp at Nipomo, California. The photograph became one of the most widely reproduced images of Depression-era hardship. Lange was working for the US Resettlement Administration. The Library records no known restrictions on these federal images. The government work is in the US public domain. This exhibit does not claim family endorsement.

The digitised nitrate negative was retouched in the 1930s to remove a thumb near the tent pole. The archive also holds an [earlier print showing the thumb](https://guides.loc.gov/migrant-mother/images/) ([5,744 × 7,042 TIFF](https://tile.loc.gov/storage-services/master/pnp/ppmsca/23800/23845u.tif)). The surviving negative was the basis of the displayed photograph. An image derived from that negative guided the AI still. The fingers, lines around the eyes, two turned heads and the infant’s blanket form a tight triangular composition in soft shelter light. The model removed film edges, inferred skin and fabric colours and made the brow more pronounced.

### Earthrise · 24 December 1968

[NASA photograph](https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/) · [Apollo 8 account](https://science.nasa.gov/earth/earth-observatory/earthrise-revisited-82693/) · [NASA reconstruction](https://svs.gsfc.nasa.gov/4129/) · [Raw scan policy](https://tothemoon.ser.asu.edu/about#aup) · [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/)

William Anders made AS08-14-2383 during Apollo 8’s fourth lunar orbit. A spacecraft roll revealed the view. The small, partly illuminated Earth framed by the empty sky and lunar ground helped viewers see the planet as one shared environment.

The [unprocessed scan](https://tothemoon.ser.asu.edu/data_a70/AS08/raw/AS08-14-2383.tif) is a 14,161 × 16,021, 16-bit RGB TIFF of 1,361,368,799 bytes. ASU distinguishes public-domain raw flight scans from its processed products, which carry restrictions on derivative work. The exhibit uses the [NASA Science 3,000 × 3,000 agency JPEG](https://assets.science.nasa.gov/content/dam/science/psd/solar/2023/09/a/as08-14-2383.jpg) in its familiar horizontal orientation for display and as the source for the final image edit. An earlier test from another reproduction was discarded. This independent educational interpretation implies no NASA endorsement.

The original is in colour. The AI edit preserved the diagonal ridge, black sky and Earth’s phase but increased local contrast, inventing some lunar texture. The proposed motion comes from orbital travel. None of the short clips is a calibrated trajectory.

## Production method

The archival TIFFs are retained separately from the website. The gallery serves smaller whole-frame copies of the Library scans and NASA’s JPEG. The colour PNG files are the exact generated stills, before any aspect fitting by the video providers. Image work used OpenAI’s built-in image generation tool with the photographs attached. The interface did not expose a model revision or seed. The following are summaries of the still directions.

* First Flight — keep the supplied crop, exact wing arrangement, prone pilot and lone witness. Restore contemporary colour and fine wood, muslin and sand texture in diffuse winter light. Preserve the rail and tools.
* Migrant Mother — match the mother’s gaze, fingers, weathered clothes and children’s poses. Use subdued natural skin, canvas and worn cloth tones. Preserve irregularities without adding grain or smoothing the skin.
* Earthrise — use the NASA frame alone. Match the square view, globe size, illuminated arc, cloud pattern, negative space and grey lunar relief. Keep the sky empty.

[Qwen Image Edit](https://huggingface.co/Qwen/Qwen-Image-Edit-2511) was considered for reference editing. The available built-in editor avoided competing for video GPU time. [Wan 2.2](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) was the first motion choice. A five-second request to the [Lightning Space](https://huggingface.co/spaces/Saravutw/WAN2.2_I2V_LIGHTNING_4-8step_custom) was refused because the signed-in [ZeroGPU allowance](https://huggingface.co/docs/hub/spaces-zerogpu) was too low for the requested 80 seconds of GPU time. A smaller Wan job later produced the closing shot of First Flight. The proposed settings were 81 frames, 16 fps, four steps, guidance 1/1, UniPC, flow shift 3 and no interpolation. The other sources below were tested with their free cloud allowances. No local inference, digital pans, zooms or parallax were used for these films.

## Motion prompts and review

Scores are curatorial judgements on a ten-point scale. Photorealism asks whether the frame resembles a camera exposure. Fidelity covers composition, identity, materials and the direction of the event. Motion assesses physical plausibility. Consistency covers frame-to-frame geometry and texture. Quality includes definition and overlays. All playable takes were decoded and sampled. No score is assigned to an upload, a queue entry or a failed request.

| Study and take | Photorealism | Historical fidelity | Motion realism | Temporal consistency | Visual quality |
|---|---:|---:|---:|---:|---:|
| First Flight · MiniMax opening | 7 | 7 | 6 | 7 | 7 |
| First Flight · Wan continuation | 7 | 6 | 6 | 7 | 6 |
| **First Flight · joined film** | **7** | **7** | **6** | **6** | **7** |
| Migrant Mother · FreeGenVideo | 8 | 7 | 5 | 7 | 8 |
| Earthrise · LTX 2.5, rejected | 7 | 2 | 2 | 5 | 7 |
| Earthrise · VideoAI, rejected | 7 | 6 | 5 | 7 | 2 |
| Earthrise · MoveFrame | 7 | 7 | 5 | 8 | 6 |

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

### Migrant Mother

[FreeGenVideo](https://freegen.video/image-to-video) · one starting frame, portrait 3:4 selection, 720p setting, 5 s, sound off. The site did not expose the underlying model. The delivered image area is 768 × 960, 124 frames at 24 fps. The gallery copy keeps the original video stream and omits the audio track.

> One quiet observational colour documentary portrait at eye level. Camera absolutely stationary. The same mother holds her troubled distant gaze just to camera left with lips closed. Her eyelids close and open once in a brief gentle natural blink. A slight breath lifts the threadbare fabric at her shoulder then it settles. Her fingertips stay resting against the very same cheek, unchanged. Both older children hold still with their faces completely buried against her shoulders. The swaddled infant rests in her lap. Keep her exact brow lines, bone structure, skin texture, hair, worn seams and blanket folds, fixed canvas background, soft daylight reflected into the shelter and stable focus. Intimate and restrained.

The figure grouping, fingers and gaze survive, but the repeated change in cheek pressure and several blinks look too regular. Fine wrinkles soften during the motion. A future pass should ask only for one breath, leaving the eyes and hand at rest.

### Earthrise

1. [LoreMotion](https://loremotion.com/generate/) · LTX 2.5, square, 720p setting. The returned 704 × 704 film runs for 121 frames. The lunar ridge rises over the planet and obscures it. Rejected for reversing the event.

> Single fixed telephoto view from a window aboard Apollo 8 coasting in lunar orbit. With the camera held on distant Earth, the near lunar horizon slips smoothly down a very small distance across the five seconds as the spacecraft moves forward. Keep every lunar crater and ridge rigid, moving together in perspective. Distant Earth holds its exact small size, asymmetric phase, ocean blues, cloud markings and sun direction. Deep unbroken black sky remains perfectly empty. Constant focal length, still framing, precise hard sunlight, neutral grey lunar rock, unchanged black level and exposure. A quiet moment of orbital flight.

2. [VideoAI](https://getvideoai.app/) · square, 960 × 960, 124 frames. Upward motion was restored, but a large central preview mark obscures the composition. Rejected with all branding intact.

> Earth RISES very slowly above the Moon. The tiny blue-white Earth travels UPWARD a few pixels over five seconds. The black gap below Earth grows slightly wider from first frame to last. Earth remains entirely visible high in black space at every instant. The rocky grey lunar ridge stays anchored near the bottom of the frame, every crater fixed. Preserve exactly the same curved shadow, blue oceans and cloud patterns on the tiny distant Earth. Same focal length, same framing, constant sunlight. Real Apollo 8 spacecraft documentary view. Single steady silent shot, starless black sky.

3. [MoveFrame](https://moveframe.app/) · Animate photo, Still camera, Subtle motion, Silent, 1:1, Standard. Delivered at 480 × 480 with 124 frames at 24 fps. The service lists multiple backends and did not identify which served this clip. The framing holds and the direction is correct. Tracking the visible disc’s bounding box gives a rise of about 50 pixels and rightward drift of 25 pixels, with a width near 72 pixels. This is too fast for an accurate five-second orbital view. The small export also loses fine detail.

> Apollo 8. Earth rises just a few pixels. The black gap above the lunar horizon widens very slowly. Keep the blue globe tiny, rigid and fully visible. Fixed lens. Constant phase, clouds, grey craters, sunlight and empty black sky.
