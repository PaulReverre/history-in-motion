# History in Motion

[Visit the exhibition](https://paulreverre.github.io/history-in-motion/)

[Explore the separate three-photograph pilot](https://paulreverre.github.io/history-in-motion/pilot/) · [Production log and review](pilot/PRODUCTION.md)

Ten archival photographs, each paired with a short silent motion study. Every moving image is a reconstruction. Only the source images record what the photographers saw.

## Visiting

Choose a year or open Collection. Exhibit notes give the historical record, the imagined movement, credits, rights information, the full scan and the motion direction for that photograph. An exhibit link opens directly at that photograph. Compare reveals the original on the left and the moving study on the right. Original shows the full archival composition. The initial cover uses a responsive crop.

The individual films loop. Documentary mode shows the films in order at 55% speed with written captions and chapter controls. The final two wartime chapters show the Normandy landings and the bombing of Nagasaki.

Use the left and right arrows to navigate. Space controls playback in the viewer, F toggles fullscreen, and Escape closes the viewer. The timeline scrolls horizontally on small screens. Swiping the cover changes exhibits.

## Production and provenance

The [selection index](https://en.wikipedia.org/wiki/List_of_photographs_considered_the_most_important) identifies each work. The exhibition relies on museum and archive records for context. See [collection.js](collection.js) for image-level sources, full-size download URLs, rights statements, descriptive text and prompts. Archive sources sometimes include mounts, print borders, color variations or other differences from the web copies. The child labor photograph uses a monochrome restoration. The Yellowstone Falls print comes from the Library of Congress survey collection with the paper mount cropped away.

| Work | Archive or collection | Reconstruction |
| --- | --- | --- |
| The Brig | [Nelson-Atkins Museum of Art](https://art.nelson-atkins.org/objects/54118/brig-upon-the-water) | Wan 2.2 |
| The Last Rail | [National Park Service](https://www.nps.gov/gosp/learn/historyculture/a-moment-in-time.htm) · Yale print restored by Adam Cuerden | Simulated exhaust and RIFE |
| Yellowstone Falls | [Library of Congress](https://www.loc.gov/resource/ppmsca.68716/) | Wan 2.2 |
| The Horse in Motion | [Library of Congress](https://www.loc.gov/item/97502309/) | Recorded poses and RIFE |
| A Little Spinner | [National Child Labor Committee](https://www.loc.gov/rr/print/res/097_hine.html) | Wan 2.2 |
| The Tetons | [National Archives](https://www.archives.gov/research/ansel-adams) | Wan 2.2 |
| American Gothic | [Library of Congress](https://www.loc.gov/item/2016646280/) | Wan 2.2 |
| Into the Jaws of Death | [National Archives](https://www.archives.gov/research/still-pictures/highlights/into-the-jaws-of-death) | Wan 2.2 |
| Above Nagasaki | [National Archives](https://www.archives.gov/news/topics/hiroshima-nagasaki-75) | Wan 2.2 |
| Earthrise | [NASA](https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/) | Wan 2.2 |

The [Wan 2.2 image-to-video demonstration](https://huggingface.co/spaces/Saravutw/WAN2.2_I2V_LIGHTNING_4-8step_custom) ran on [Hugging Face ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu). The eight selected Wan films are 53 frames each at 16 fps. Inputs were resized copies of the cited pictures. Generation used four steps and a 3.3 second target. Seeds were 428 for The Brig, 534 for American Gothic and 821 plus the numeric collection ID for the other six. The Space configuration and available models may change. Results can include small changes to faces, objects, perspective, lighting and apparent camera position.

The first three tests explored water, machinery and a human portrait. Two generated railway takes introduced changes in the crowd. The exhibited version holds the original crowd in place and adds simulated exhaust above the two stacks. Local [RIFE 4.9](https://huggingface.co/edgetools/rife) interpolation supplies intermediate frames within the exhaust region. The horse study uses the first nine moving panels, generates two intermediate frames per step with RIFE and repeats the stride three times at 24 fps. See the [RIFE research implementation](https://github.com/hzwer/ECCV2022-RIFE).

The [Metropolitan Museum of Art](https://www.metmuseum.org/art/collection/search/261937) and Nelson-Atkins Museum differ on how Le Gray exposed the seascape. The label leaves the negative count open. Dates refer to the photographed scenes, even where a surviving print was made later. The motion of the Apollo 8 view is illustrative. NASA has no affiliation with this project.

## Running or publishing

Open index.html in a current browser, or serve this directory with a static server. The site needs no build, remote font service, account or API key. All video files are H.264 MP4s in media, with separate full-view JPEGs and thumbnails. Keep the relative directory structure.

On GitHub Pages, select Deploy from a branch, then main and the repository root. The empty .nojekyll file bypasses Jekyll. A fork should update the public URL in index.html, museum.js and this file. The site sends no visitor data to AI services.

Newsreader and DM Sans use the SIL Open Font License. Phosphor icons use the MIT license. License texts are in [type](type/). Archive credits and rights apply to their respective images. No blanket license for third-party material is implied.
