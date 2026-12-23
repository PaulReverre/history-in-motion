'use strict';
const studies = [
  {
    id:'flight', slug:'first-flight', title:'First Flight', year:1903, theme:'Powered flight',
    date:'17 December 1903', location:'Kill Devil Hills, North Carolina', credit:'John T. Daniels · Library of Congress',
    alt:'The Wright Flyer clears a wooden rail over sand. Orville is prone between the wings and Wilbur stands to the right.',
    context:'Orville Wright flew 120 feet into the wind in 12 seconds. John Daniels squeezed the shutter bulb just as the Flyer left its rail. Wilbur had been steadying a wing. He is still running alongside.',
    archive:'The damaged corner belongs to the surviving glass plate. Follow the rail across the sand to the skids, already clear of the ground. Two propellers sit behind the pilot.',
    still:'The tighter framing follows a supplied copy of the photograph. Cold blue light, cream muslin and the colour of the sand are inferred. The model sharpened the dunes and redrew some of the rigging.',
    aim:'Watch the skids separate from their shadow as Wilbur slows to a stop. Two AI shots imagine what followed the exposure. Look closely at the sand as the second begins, just over four seconds in.',
    rights:'Library of Congress, Wright Brothers Negatives, LC-DIG-ppprs-00626. The Library records no known publication restrictions on this 1903 photograph. A supplied crop guided the colour still. The film includes free Raphael footage and is limited to noncommercial use.',
    links:[
      ['Library of Congress','https://www.loc.gov/pictures/item/00652085/'],
      ['First flight account','https://www.nps.gov/places/12-12-seconds-that-changed-the-world.htm'],
      ['Glass plate · 18 MB TIFF','https://tile.loc.gov/storage-services/master/pnp/ppprs/00600/00626u.tif'],
      ['Film terms','https://raphael.app/tos']
    ],
    movie:{provider:'MiniMax H3 Turbo via Raphael + Wan 2.2 rCM',spec:'832 × 480 · 24 then 16 fps · 5.94 s',scores:[7,7,6,6,7],
      critique:'The rail and tools stay fixed. The wings retain their shape across the cut, but the Flyer veers right and recedes too quickly. The rigging and pilot lose definition, Wilbur’s steps look stiff and the sand texture changes slightly at the join.'}
  },
  {
    id:'mother', slug:'migrant-mother', title:'Migrant Mother', year:1936, theme:'Human gesture',
    date:'March 1936', location:'Nipomo, California', credit:'Dorothea Lange · Library of Congress',
    alt:'Florence Owens Thompson touches her cheek. Two children lean into her shoulders and an infant lies across her lap.',
    context:'When the pea crop failed, families looking for work were stranded in Nipomo. Dorothea Lange made several exposures of Florence Owens Thompson and her children. In this close view only the mother looks out.',
    archive:'The dark border frames the nitrate negative. A thumb by the tent pole at lower right was retouched out in the 1930s. The Library’s earlier print preserves it.',
    still:'The model inferred the brown canvas, the colours of the worn clothes and the skin tones. It removed the negative border and deepened lines around the eyes. The direction of the light follows the open shelter.',
    aim:'The camera holds on the family. The blinks and fingers pressing the cheek are imagined. Watch the hand as it moves back and forth more regularly than a resting hand would.',
    rights:'Library of Congress, LC-USF34-009058-C. Lange made the photograph on assignment for the federal Resettlement Administration. The Library lists no known restrictions on these government images. The archive view shows the surviving retouched negative.',
    links:[
      ['Negative record','https://www.loc.gov/pictures/item/2017762891/'],
      ['Lange’s assignment','https://guides.loc.gov/migrant-mother'],
      ['The series and early print','https://guides.loc.gov/migrant-mother/images/'],
      ['Earlier print · 121 MB TIFF','https://tile.loc.gov/storage-services/master/pnp/ppmsca/23800/23845u.tif'],
      ['Rights statement','https://www.loc.gov/rr/print/res/071_fsab.html'],
      ['Negative · 59 MB TIFF','https://tile.loc.gov/storage-services/master/pnp/fsa/8b29000/8b29500/8b29516u.tif']
    ],
    movie:{provider:'FreeGenVideo', spec:'768 × 960 · 24 fps · 5.17 s',scores:[8,7,5,7,8],
      critique:'The eyes and fingers hold their shape, and the sleeping infant remains in place. Several tight blinks and a repeating hand movement make the performance look rehearsed. The cheek compresses and the fine wrinkles soften as her hand moves.'}
  },
  {
    id:'earth', slug:'earthrise', title:'Earthrise', year:1968, theme:'Orbital motion',
    date:'24 December 1968', location:'Lunar orbit', credit:'Bill Anders · NASA, Apollo 8',
    alt:'A small, partially lit blue Earth hangs over the sloping grey lunar horizon against black space.',
    context:'On Apollo 8’s fourth orbit, a roll of the spacecraft brought Earth into view. Bill Anders reached for colour film. Above the grey surface of the Moon, the crew could see their entire world at once.',
    archive:'The original exposure was already in colour. A small blue Earth floats above a diagonal horizon. The black between them makes even a slight change in their separation easy to see.',
    still:'The model preserved the planet’s size and phase but increased contrast in the lunar terrain. Some craters and cloud edges differ from the NASA frame. The photograph needed no colourisation.',
    aim:'Earth rises as the spacecraft moves. The widening gap is an interpretation of the view through the window. The simulation exaggerates the speed of the rise.',
    rights:'NASA, AS08-14-2383. The exhibit uses NASA Science’s colour image for educational display and an independent AI interpretation. The raw flight film scan is public domain under the archive’s policy. No ASU processed scan is reproduced here. NASA has no affiliation with this project.',
    links:[
      ['NASA Science','https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/'],
      ['Apollo 8 account','https://science.nasa.gov/earth/earth-observatory/earthrise-revisited-82693/'],
      ['Orbit reconstruction','https://svs.gsfc.nasa.gov/4129/'],
      ['NASA usage','https://www.nasa.gov/nasa-brand-center/images-and-media/'],
      ['Scan policy','https://tothemoon.ser.asu.edu/about#aup'],
      ['Raw film · 1.36 GB TIFF','https://tothemoon.ser.asu.edu/data_a70/AS08/raw/AS08-14-2383.tif']
    ],
    movie:{provider:'MoveFrame',spec:'480 × 480 · 24 fps · 5.17 s',scores:[7,7,5,8,6],
      critique:'The globe stays fully in view. The lighting and sloped horizon remain consistent, but Earth moves up and to the right too quickly. Fine cloud detail softens at this resolution. Two earlier takes had a reversed trajectory and an intrusive watermark, respectively.'}
  }
];
