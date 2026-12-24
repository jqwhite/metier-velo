'use strict';

const appearanceButtons = document.querySelectorAll('.appearance');
const page = document.documentElement;
function syncAppearance() {
  const light = page.dataset.theme === 'light';
  const label = light ? 'Use charcoal background' : 'Use light background';
  for (const button of appearanceButtons) {
    button.setAttribute('aria-label', label);
    button.title = label;
    button.hidden = false;
  }
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(page).getPropertyValue('--surface').trim();
}
for (const button of appearanceButtons) {
  button.addEventListener('click', () => {
    page.dataset.theme = page.dataset.theme === 'light' ? 'charcoal' : 'light';
    syncAppearance();
    try {
      localStorage.setItem('metier-velo-theme', page.dataset.theme);
    } catch { /* Reading preferences can still change when storage is unavailable. */ }
  });
}
syncAppearance();

const builds = [
  {
    name: 'Winter Training Bike', year: 2016,
    photos: [
      ['Bicycle', 'winter', 'The Winter Training Bike with white bar tape, a white saddle, and disc brakes against a corrugated metal wall.',
        'The Winter Training Bike weighed 17.4 lb ready to ride. The frame has clearance for 33 mm tubular tires.'],
      ['Head lug', 'winter-lug', 'A raised fleur-de-lis on the titanium head lug just below the headset.',
        'The fleur-de-lis was printed directly into the head lug where the top tube meets the head tube.'],
      ['On the road', 'winter-ride', 'The Winter Training Bike resting in the snow beside a mountain road.',
        'The Winter Training Bike out for some winter training.']
    ]
  },
  {
    name: 'Classic Race', year: 2016,
    photos: [
      ['Bicycle', 'classic', 'Jamie’s Classic Race, with a white saddle and a sloping top tube.',
        'For his own race bike, Jamie kept the head and seat tube angles of his 1992 Trek 2300. He lowered the front end and gave the top tube an eight-degree slope.'],
      ['Seat lug', 'classic-stays', 'The rear brake and number holder beside the titanium seat lug, with Jamie White’s name on the seat tube.',
        'The small bracket beside the rear brake is a K3 race number holder. Jamie’s name runs down the seat tube in titanium lettering.'],
      ['Front end', 'classic-head', 'The handlebar, stem, and front brake, with a black cable entering the titanium head lug.',
        'The rear brake cable enters the frame at the head lug. With SRAM eTap wireless shifting, only the brake cables run from the bars.']
    ]
  },
  {
    name: 'Emma’s Do-It-All Road Bike', year: 2016,
    photos: [
      ['Bicycle', 'emma', 'Emma’s road bicycle with tan sidewalls against a red wooden wall.',
        'The top tube slopes down 12° to give Emma room to stand over the bike. Her small frame takes full-size 700c wheels.'],
      ['Rear brake', 'emma-brake', 'The rear disc brake caliper and bridge beside the left dropout on Emma’s bike.',
        'To make room for the brake bridge, Jamie offset the left seatstay 10 mm back and 30 mm up from the center of the rear axle.'],
      ['First ride', 'emma-ride', 'Emma rides away from the camera toward a left-hand bend in the road.',
        'Emma’s first ride. Jamie set the bottle mounts low and gave the frame 80 mm of bottom bracket drop for stability on rough descents.']
    ]
  },
  {
    name: 'Super622', year: 2017,
    photos: [
      ['Bicycle', 'super622', 'Side view of the Super622 with deep-section rims and a tapered top tube.',
        'Tim Crossman Composites made the filament-wound carbon tubes specifically for Métier Vélo. The slender seatstays on the Super622 measure just 8 mm across.'],
      ['Head tube', 'super622-front', 'An angled view of the Super622’s handlebars, titanium head lug, and front rim brake.',
        'The Métier Vélo fleur-de-lis sits between the ENVE handlebars and the TRP front brake. Kanfit3D printed the titanium lugs.'],
      ['Dropout', 'super622-hub', 'The Super622’s left rear dropout in front of the hub and spokes.',
        'The left seatstay and chainstay meet at this titanium dropout. The dropout on the opposite side takes a replaceable Paragon Machine Works DR4022 derailleur hanger.']
    ]
  },
  {
    name: 'Mountain Bike', year: 2017,
    photos: [
      ['Frame', 'mtb', 'The bare mountain bike frame on a stand, with an elevated right chainstay.',
        'For Métier Vélo’s first mountain bike, Poly-Shape in France printed the titanium lugs. The frame takes either 27.5+ or 29-inch wheels.'],
      ['Chainstay', 'mtb-stays', 'The right chainstay joins the titanium bottom bracket lug higher than the left chainstay.',
        'Raising the right chainstay gave the rear tire more room and kept the chain from slapping against the stay.'],
      ['Dropouts', 'mtb-dropouts', 'A close view of the hollow titanium dropouts on the mountain bike frame.',
        'Poly-Shape printed the titanium dropouts with hollow interiors. They take a Syntace X-12 thru-axle.']
    ]
  }
];

const materials = [
  {
    name: 'On the build plate', category: '3D-printed titanium',
    photos: [
      ['Supports', 'plate', 'Titanium lugs resting on delicate lattice supports above a square metal plate.',
        'All the lugs for one frame fit on a single build plate. The fine lattice holds the overhanging parts in place as the printer builds them up, layer by layer.'],
      ['From above', 'plate-overhead', 'The lugs, dropouts, and two sets of Métier lettering packed together on the plate.',
        'Look along the edges of the plate. Even the letters for the down tube and Emma’s name fit in the gaps between the lugs.'],
      ['Lettering', 'plate-type', 'Raised titanium letters spelling Métier, still attached to their supports.',
        'The letters, right down to the accent on the É, came out of the printer in the same 6/4 titanium alloy as the lugs.']
    ]
  },
  {
    name: 'Inside the lugs', category: '3D-printed titanium',
    photos: [
      ['Cable guides', 'bottom-bracket', 'Two small hollow guides inside the bottom bracket lug, below a raised fleur-de-lis.',
        'The cable guides were printed as part of the Winter Training Bike’s bottom bracket lug. The rear derailleur cable runs through the lug into the chainstay.'],
      ['Head lug', 'head-lug', 'The head lug standing upright, with the fleur-de-lis and cable ports on its face.',
        'GPI Prototypes removed the supports and shot-peened the titanium. The badge and cable ports are part of the print.'],
      ['Socket', 'lug-socket', 'A close view of the curved lip and grainy inner surface of a titanium socket.',
        'The printed titanium looks a little like cast metal. That fine texture gives the epoxy a good surface to grip when the carbon tube goes in.']
    ]
  },
  {
    name: 'Before assembly', category: '3D-printed titanium',
    photos: [
      ['Team Edition', 'team-lugs', 'Three pointed lugs, two dropouts, a brake bridge, and Métier lettering laid out on light gray.',
        'Kanfit3D printed lugs for the Team Edition. Here the head lug is on the left, with the seat lug above the bottom bracket lug.'],
      ['Emma’s bike', 'emma-lugs', 'Loose titanium pieces for Emma’s bike, including two copies of her name in script.',
        'Jamie placed Emma’s titanium nameplates near the front of the top tube so the raised letters would clear her legs. The head lug came in a separate box.'],
      ['MTB', 'mtb-lugs', 'Tagged titanium mountain bike parts laid out with Poly-Shape and Métier lettering on light gray.',
        'Poly-Shape printed these parts in France. The two dropouts at the bottom of the photograph are hollow.']
    ]
  },
  {
    name: 'Tim Crossman’s tubes', category: 'Filament-wound carbon',
    photos: [
      ['Tubeset', 'crossman', 'Seven carbon tubes of different diameters against a light gray background. Diagonal bands of fiber wrap around the tubes, and the leftmost tube bears a handwritten measurement.',
        'Tim Crossman wound this tubeset for Métier Vélo. The top tube and oval chainstays taper, and the slender seatstays measure 11 mm across.'],
      ['Head lug', 'crossman-head', 'The top tube and down tube of the Super622 meeting a titanium head lug in the workshop.',
        'Jamie bonded Tim Crossman’s top tube and down tube into this titanium head lug. The fleur-de-lis sits just above the Métier Vélo name.'],
      ['Super622', 'crossman-frame', 'The bare Super622 frame leaning against a corrugated metal wall, with its slender seatstays on the right.',
        'Tim made the entire tubeset for the Super622. The two slender stays running from the seat lug to the rear axle measure just 8 mm across.']
    ]
  },
  {
    name: 'Mountain bike frame', category: 'Filament-wound carbon',
    photos: [
      ['Head tube', 'crossman-stays', 'The top tube and down tube meet at the titanium head tube. Raised Métier lettering runs along the down tube.',
        'The top tube and down tube meet at the 3D-printed titanium head tube. Rock West Composites supplied both carbon tubes.'],
      ['Dropouts', 'crossman-dropouts', 'The four carbon stays where they meet the two titanium rear dropouts on the bare frame.',
        'Tim Crossman wound the seatstays and chainstays. Each titanium dropout joins a seatstay to a chainstay and holds one end of the rear axle.'],
      ['Rear view', 'crossman-rear', 'View from behind the mountain bike frame showing the different heights of the left and right chainstays.',
        'The height difference between the chainstays is clearest from behind. The raised right stay also makes room for a Gates Carbon Drive belt.']
    ]
  },
  {
    name: 'In the workshop', sequence: true, thumbnail: 'workshop-finishing',
    photos: [
      ['Design', 'workshop-design', 'A three-dimensional frame model rising out of a side drawing of the Winter Training Bike.',
        'Jamie drew the Winter Training Bike in BikeCAD Pro, then used that drawing to model the frame in Fusion 360.'],
      ['Machining', 'workshop-machining', 'A circular cutter against a titanium lug held between red vise jaws. Small curls of metal surround the cutter.',
        'The printer gave each lug its shape. Jamie reamed and faced the bearing seats by hand before fitting the carbon tubes.'],
      ['Dry fit', 'workshop-dry-fit', 'A complete frame held in the jig beside the workshop window, with snow outside.',
        'Jamie tried the whole frame in the jig without epoxy. Each tube needed just enough play to slip into its sockets without putting the frame under stress.'],
      ['Bonding', 'workshop-bonding', 'Jamie sights along the carbon tubes toward the head lug as he works at the frame jig.',
        'The order mattered. Jamie bonded the down tube first, then the top tube, the seat tube, the chainstays, and finally the seatstays.'],
      ['Finishing', 'workshop-finishing', 'Jamie in a pink respirator working by hand around the raised Métier lettering on the down tube.',
        'The titanium letters came off the same build plate as the lugs. Jamie bonded them to the down tube and finished the frame by hand with fine steel wool.'],
      ['Varnish', 'workshop-varnish', 'Jamie applies varnish to the carbon frame, looking through the main triangle as he works.',
        'The resin in the carbon tubes needed protection from ultraviolet light. Jamie brushed on marine varnish, leaving the carbon visible.'],
      ['On the road', 'workshop-ride', 'The finished Winter Training Bike in the snow beside a guardrail, with mountains beyond.',
        'With pedals and bar tape, the Winter Training Bike weighed 17.4 lb. Time for some winter training.', { image: 'winter-ride' }]
    ]
  }
];

const components = [
  {
    name: 'MASM', category: 'Saddle mount',
    photos: [
      ['On the bike', 'masm', 'A white saddle with black rails clamped to the titanium mount above a carbon seat tube.',
        'Jamie’s Micro-Adjusting Saddle Mount lets the rider slide the saddle forward or back without changing its tilt.',
        { quote: '“Death to the seatpost. Long live the MASM!”' }],
      ['Mount', 'masm-body', 'The bare titanium mount on its side, with two rectangular openings in the curved cradle and a fleur-de-lis on the front.',
        'The curve of the 3D-printed titanium cradle puts the virtual pivot on the saddle. As the rider adjusts the tilt with the two clamp bolts, the saddle height barely changes.'],
      ['Height', 'masm-sleeve', 'The titanium sleeve with fine internal threads, at left.',
        'Each turn of the mount in the threaded sleeve moves the saddle 1 mm up or down. The full range is 60 mm. The lockring holds the setting.',
        { pair: ['masm-lockring', 'The matching lockring with a row of fleurs-de-lis, at right.'] }],
      ['Cutaway', 'masm-cutaway', 'An angled CAD section through the hollow mount, showing the thin reinforcing ribs beneath the saddle cradle.',
        'This cutaway shows what the printer could build inside the mount. Thin titanium ribs reinforce the hollow body beneath the clamp.']
    ]
  },
  {
    name: 'Dropouts', category: '3D-printed titanium',
    photos: [
      ['Quick release', 'dropouts', 'A road dropout with two cylindrical plugs, an open axle slot, and a silver derailleur hanger held by two bolts.',
        'Jamie set the angle between the two plugs to match the seatstay and chainstay of each frame. This quick-release dropout takes a replaceable Paragon Machine Works DR0022 hanger.'],
      ['X-12', 'x12', 'Two titanium dropouts for a thru-axle, with a split clamp on the left and a bent seatstay plug on the right.',
        'A 12 mm Syntace X-12 thru-axle passes through both dropouts and the rear hub. The plugs bond into the ends of the carbon stays.'],
      ['Road', 'x12-road', 'A pair of X-12 dropouts with the separate road derailleur hanger lying below them.',
        'Jamie designed this removable hanger for SRAM and Shimano road derailleurs. The dropout also accepts hangers from Syntace, Paragon Machine Works, and Wheels Manufacturing.'],
      ['Direct mount', 'x12-direct', 'A long silver hanger extends diagonally from the drive-side X-12 dropout.',
        'Here the same X-12 dropout carries a Paragon Machine Works hanger for a Shimano direct-mount derailleur. Only the hanger changes.']
    ]
  }
];

const find = id => document.getElementById(id);
const about = find('about');
const gallery = find('gallery');
const enlarged = find('enlarged');
const picture = gallery.querySelector('.picture');
const photo = find('photo');
const angles = find('angles');
const previews = find('previews');
const thumbnails = find('thumbnails');
const collections = new Map([
  [builds, find('show-bicycles')],
  [materials, find('show-materials')],
  [components, find('show-components')]
]);
// A photo can be linked directly, even when the same image appears in two stories.
const sections = new Map();
for (const items of collections.keys()) {
  items.forEach((item, index) => item.photos.forEach(([, file], view) => {
    sections.set(photoHash(file), [items, index, view]);
  }));
}
sections.set('#previews', sections.get('#gallery'));
sections.set('#masm', sections.get('#components'));
// Keep existing links to the head tube photograph working after the caption correction.
sections.set('#crossman-stays', sections.get('#mtb-head-tube'));
let collection;
let selected = 0;
let angle = 0;

function photoHash(file) {
  // The original image filename stays stable even when the public label changes.
  const links = {
    winter: 'gallery', plate: 'materials', crossman: 'tubes', 'crossman-stays': 'mtb-head-tube',
    'workshop-design': 'workshop', masm: 'components'
  };
  return '#' + (links[file] ?? file);
}

// Retry a failed gallery image once, unless the visitor has moved on.
function retryImage(event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.src || img.src !== img.currentSrc) return;
  const url = new URL(img.src);
  if (url.searchParams.has('retry')) return;
  window.setTimeout(() => {
    if (!img.isConnected || img.src !== url.href || img.naturalWidth) return;
    url.searchParams.set('retry', '1');
    img.src = url.href;
  }, 350);
}
gallery.addEventListener('error', retryImage, true);
enlarged.addEventListener('error', retryImage, true);

function setCreditText(element, text) {
  const name = 'Tim Crossman';
  const start = text.indexOf(name);
  if (start === -1) {
    element.textContent = text;
    return;
  }
  const link = document.createElement('a');
  link.textContent = name;
  link.href = 'https://www.youtube.com/@TimCrossman/videos';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.title = 'Watch Tim Crossman’s videos on YouTube (opens in a new tab)';
  element.replaceChildren(text.slice(0, start), link, text.slice(start + name.length));
}

function renderPhoto(img) {
  const [, file, alt, , options = {}] = collection[selected].photos[angle];
  img.alt = alt;
  img.src = 'img/' + (options.image ?? file) + '.jpg';
  const holder = img.parentElement;
  holder.classList.toggle('paired', !!options.pair);
  img.nextElementSibling?.remove();
  if (options.pair) {
    const [secondFile, description] = options.pair;
    const second = new Image();
    second.alt = description;
    second.src = 'img/' + secondFile + '.jpg';
    holder.append(second);
  }
}

const related = find('related');
function showRelated(file) {
  const cover = collection[selected].photos[0][1];
  related.hidden = false;
  if (cover === 'super622') {
    related.href = find('press-gcn').href;
    related.target = '_blank';
    related.rel = 'noopener noreferrer';
    related.textContent = 'Watch GCN at Bespoked · 1:56';
  } else if (cover === 'winter' || file === 'plate' || file === 'workshop-ride') {
    const finished = file === 'workshop-ride';
    related.href = finished ? '#gallery' : '#workshop';
    related.removeAttribute('target');
    related.removeAttribute('rel');
    related.textContent = finished ? 'Winter Training Bike' : 'In the workshop';
  } else {
    related.hidden = true;
  }
}

function showPhoto(index) {
  angle = index;
  const item = collection[selected];
  const [label, file, , caption, options = {}] = item.photos[angle];
  renderPhoto(photo);
  picture.setAttribute('aria-description', [photo.alt, options.pair?.[1]].filter(Boolean).join(' '));
  if (location.hash !== photoHash(file)) history.replaceState(null, '', photoHash(file));
  find('category').textContent = item.sequence
    ? label + ' · ' + (angle + 1) + ' of ' + item.photos.length
    : item.category ?? item.year;
  setCreditText(find('caption'), caption);
  find('quotation').hidden = !options.quote;
  find('quotation').textContent = options.quote ?? '';
  showRelated(file);
  const noun = collection === builds ? 'bicycle' : collection === components ? 'component' : 'subject';
  find('previous').setAttribute('aria-label', item.sequence && angle > 0 ? 'Previous step' : 'Previous ' + noun);
  find('next').setAttribute('aria-label', item.sequence && angle < item.photos.length - 1 ? 'Next step' : 'Next ' + noun);
  for (const [i, button] of [...angles.children].entries()) {
    button.setAttribute('aria-pressed', String(i === angle));
  }
  if (enlarged.open) renderPhoto(find('large-photo'));
}

function showItem(index, view = 0) {
  selected = (index + collection.length) % collection.length;
  const item = collection[selected];
  setCreditText(find('model'), item.name);
  for (const [i, link] of [...thumbnails.children].entries()) {
    if (i === selected) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  const hadFocus = angles.contains(document.activeElement);
  angles.classList.toggle('steps', !!item.sequence);
  angles.setAttribute('aria-label', item.sequence ? 'Stages of the build' : 'Photographic views');
  angles.replaceChildren(...item.photos.map(([label], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.sequence ? i + 1 : label;
    if (item.sequence) {
      button.title = label;
      button.setAttribute('aria-label', (i + 1) + '. ' + label);
    }
    button.addEventListener('click', () => showPhoto(i));
    return button;
  }));
  showPhoto(view);
  if (hadFocus) angles.children[angle].focus({ preventScroll: true });
}

function turn(direction) {
  const nextAngle = angle + direction;
  if (nextAngle < 0) {
    const prev = (selected + collection.length - 1) % collection.length;
    showItem(prev, collection[prev].photos.length - 1);
  } else if (nextAngle === collection[selected].photos.length) {
    showItem(selected + 1);
  } else {
    showPhoto(nextAngle);
  }
}

function openCollection(items, index = 0, view = 0) {
  if (collection !== items) {
    collection = items;
    const isBicycles = items === builds;
    for (const [group, button] of collections) {
      button.setAttribute('aria-pressed', String(group === items));
    }
    const noun = isBicycles ? 'bicycle' : items === components ? 'component' : 'subject';
    thumbnails.setAttribute('aria-label', 'Select a ' + noun);
    thumbnails.replaceChildren(...items.map((item, i) => {
      const link = isBicycles ? previews.children[i].cloneNode(true) : document.createElement('a');
      link.removeAttribute('aria-haspopup');
      if (!isBicycles) {
        const file = item.photos[0][1];
        const img = document.createElement('img');
        img.alt = '';
        img.fetchPriority = 'low';
        img.src = 'img/' + (item.thumbnail ?? file) + '-thumb.jpg';
        link.href = photoHash(file);
        link.setAttribute('aria-label', item.name);
        link.title = item.name;
        link.append(img);
      }
      intercept(link, () => showItem(i));
      return link;
    }));
  }
  showItem(index, view);
  if (!gallery.open) gallery.showModal();
  gallery.scrollTop = 0;
}

function intercept(link, action) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    action();
  });
}
function showAbout(press) {
  const panel = find('press-panel');
  panel.hidden = !press;
  about.querySelector('.story').hidden = press;
  about.querySelector('.about-image').hidden = press;
  about.setAttribute('aria-label', press ? 'Press & interviews' : 'About Métier Vélo');
  about.querySelector('.close').setAttribute('aria-label', press ? 'Close press and interviews' : 'Close about');
  about.scrollTop = 0;
  if (!about.open) about.showModal();
  else if (press) panel.querySelector('h2').focus({ preventScroll: true });
  else find('press-link').focus();
}
for (const id of ['about-link', 'press-link', 'back-to-about']) {
  const link = find(id);
  intercept(link, () => {
    history.replaceState(null, '', link.hash);
    showAbout(link.hash === '#press');
  });
}
intercept(find('gallery-link'), () => openCollection(builds));
[...previews.children].forEach((link, i) => {
  const previewIndex = builds[i].photos.findIndex(([, file]) => link.getAttribute('href') === 'img/' + file + '.jpg');
  intercept(link, () => openCollection(builds, i, previewIndex));
});

for (const [items, button] of collections) {
  button.addEventListener('click', () => {
    if (collection !== items) openCollection(items);
  });
}
function pageThrough(direction) {
  const item = collection[selected];
  const step = angle + direction;
  if (item.sequence && step >= 0 && step < item.photos.length) showPhoto(step);
  else showItem(selected + direction);
}
find('previous').addEventListener('click', () => pageThrough(-1));
find('next').addEventListener('click', () => pageThrough(1));
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
}
about.addEventListener('click', event => {
  if (event.target === about) about.close();
});

picture.addEventListener('click', () => {
  renderPhoto(find('large-photo'));
  enlarged.showModal();
});
enlarged.addEventListener('click', () => enlarged.close());
for (const dialog of [gallery, enlarged]) {
  dialog.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    turn(e.key === 'ArrowLeft' ? -1 : 1);
  });
}

function enableSwiping(element) {
  let start;
  element.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchcancel', () => { start = null; });
  element.addEventListener('touchend', e => {
    if (!start || e.touches.length || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (e.cancelable) e.preventDefault();
      turn(dx < 0 ? 1 : -1);
    }
  }, { passive: false });
}
enableSwiping(picture);
enableSwiping(enlarged.querySelector('.photographs'));
function openSection() {
  if (enlarged.open) enlarged.close();
  const isAbout = location.hash === '#about' || location.hash === '#press';
  if (!isAbout && about.open) about.close();
  const section = sections.get(location.hash);
  if (section) {
    const fromRelated = document.activeElement === related;
    openCollection(...section);
    if (fromRelated) angles.children[angle].focus({ preventScroll: true });
  } else {
    if (gallery.open) gallery.close();
    if (isAbout) showAbout(location.hash === '#press');
  }
}
gallery.addEventListener('close', () => {
  if (!gallery.open && sections.has(location.hash)) history.replaceState(null, '', location.pathname + location.search);
});
about.addEventListener('close', () => {
  if (!about.open && ['#about', '#press'].includes(location.hash)) history.replaceState(null, '', location.pathname + location.search);
});
window.addEventListener('hashchange', openSection);
openSection();
