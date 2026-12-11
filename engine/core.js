(() => {
  const THEMES = /*__THEMES_PLACEHOLDER__*/{};
  const PET_ASSETS = /*__PET_ASSETS_PLACEHOLDER__*/{};
  const THEME_KEYS = Object.keys(THEMES);
  const DEFAULT_THEME_KEY = THEME_KEYS[0] || 'Default';

  const STORAGE_THEME = 'agy_theme_v3';
  const STORAGE_BUBBLE = 'agy_bubble_v3';
  const STORAGE_INPUT = 'agy_input_v3';
  const STORAGE_DIMMING = 'agy_dimming_v3';
  const STORAGE_WP_ENABLED = 'agy_wp_enabled_v3';
  const STORAGE_CUSTOM_WP = 'agy_custom_wp_v3';
  const STORAGE_WP_POS = 'agy_wp_pos_v3';
  const STORAGE_USER_AVATAR = 'agy_user_avatar_v3';
  const STORAGE_AGENT_AVATAR = 'agy_agent_avatar_v3';
  const STORAGE_GLASS_BLUR = 'agy_glass_blur_v3';
  const STORAGE_AVATAR_SIZE = 'agy_avatar_size_v3';
  const STORAGE_AVATAR_RADIUS = 'agy_avatar_radius_v3';
  const STORAGE_CUSTOM_BUBBLE = 'agy_custom_bubble_v3';
  const STORAGE_CUSTOM_COMPOSER = 'agy_custom_composer_v3';
  const STORAGE_CUSTOM_PALETTE = 'agy_custom_palette_v3';
  const STORAGE_CUSTOM_PRESETS = 'agy_custom_presets_v3';
  const STORAGE_PET_CONFIG = 'agy_pet_config_v3';
  const STORAGE_ROOF_PET = 'agy_roof_pet_v3';
  const STORAGE_SYNC_REV = 'agy_sync_rev_v3';

  const DEFAULT_PET_CONFIG = {
    enabled: true,
    type: 'black_cat',
    size: 68,
    roam: true,
    speech: true,
    eyeTrack: true,
    wellnessReminder: true,
    personality: 'gentle',
    name: '',
    customLines: '',
    bondExp: 0,
    customImage: '',
    posRight: null,
    posBottom: null
  };

  const DEFAULT_ROOF_PET_CONFIG = {
    enabled: true,
    type: 'pixel_cat',
    size: 44,
    roam: true,
    walkSpeed: 'normal',
    pixelated: true,
    spriteFrames: 1,
    customImage: ''
  };

  const ROOF_PET_KEYS = ['pixel_fors', 'pixel_cat', 'pixel_corgi', 'pixel_slime', 'custom'];
  const MAIN_PET_KEYS = ['fors_wall', 'black_cat', 'shiba', 'sakura_fox', 'custom'];

  function renderPixelGridGroup(rows, palette, cls) {
    let rects = '';
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        const fill = palette[ch];
        if (!fill) { x++; continue; }
        let run = 1;
        while (x + run < row.length && row[x + run] === ch) run++;
        rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${fill}"/>`;
        x += run;
      }
    }
    return `<g class="${cls}">${rects}</g>`;
  }

  function renderPixelFramesSvg(framesObj, palette, w, h) {
    const groups = Object.entries(framesObj)
      .map(([cls, rows]) => renderPixelGridGroup(rows, palette, cls))
      .join('');
    return `<svg class="agy-px-svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${groups}</svg>`;
  }

  const PIXEL_CAT_SVG = renderPixelFramesSvg({
    'agy-px-f0': [
      '................',
      '........H...H...',
      '.......HKH.HKH..',
      '.......HPKKKPH..',
      '.......KKKKKKKH.',
      '..HH...KYWKKYWK.',
      '.HKK...KKKPKKKK.',
      '.HKK....KKKKKK..',
      '..HKK..HAAKAAH..',
      '...HKKKKKKKKKH..',
      '...HKKKKKKKKKH..',
      '....KKKKKKKKK...',
      '....KKK...KKK...',
      '....KK.....KK...',
      '....HH.....HH...',
      '................'
    ],
    'agy-px-f1': [
      '................',
      '..HH....H...H...',
      '.HKK...HKH.HKH..',
      '.HKK...HPKKKPH..',
      '..HK...KKKKKKKH.',
      '..HK...KYWKKYWK.',
      '..HKK..KKKPKKKK.',
      '...HKK..KKKKKK..',
      '...HKK.HAAKAAH..',
      '...HKKKKKKKKKH..',
      '...HKKKKKKKKKH..',
      '....KKKKKKKKK...',
      '.....KKK.KKK....',
      '.....KK...KK....',
      '.....HH...HH....',
      '................'
    ],
    'agy-px-f2': [
      '................',
      '........H...H...',
      '.......HKH.HKH..',
      '.......HPKKKPH..',
      '.HH....KKKKKKKH.',
      'HKK....KYWKKYWK.',
      '.HKK...KKKPKKKK.',
      '..HKK...KKKKKK..',
      '...HKK.HAAKAAH..',
      '...HKKKKKKKKKH..',
      '...HKKKKKKKKKH..',
      '....KKKKKKKKK...',
      '...KKK.....KKK..',
      '..KK.........KK.',
      '..HH.........HH.',
      '................'
    ],
    'agy-px-f3': [
      '................',
      '........H...H...',
      '..HH...HKH.HKH..',
      '.HKK...HPKKKPH..',
      '.HKK...KKKKKKKH.',
      '..HKK..KYWKKYWK.',
      '...HK..KKKPKKKK.',
      '...HKK..KKKKKK..',
      '...HKK.HAAKAAH..',
      '...HKKKKKKKKKH..',
      '...HKKKKKKKKKH..',
      '....KKKKKKKKK...',
      '....KKK...KKK...',
      '....KK....KK....',
      '....HH....HH....',
      '................'
    ],
    'agy-px-sleep': [
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '.........H..H...',
      '........HKHHKH..',
      '...HHHH.HPKKPH..',
      '..HKKKKKKKKKKKH.',
      '.HKKKKKKYKKYKKH.',
      '.HKKKKKKKKPKKKH.',
      '..HKKAAKKKKKKH..',
      '...HHHHHHHHHH...',
      '................'
    ]
  }, { K: '#181322', H: '#3c3158', P: '#f48fb1', Y: '#fbbf24', W: '#ffffff', A: '#f6ad55' }, 16, 16);

  const PIXEL_CORGI_SVG = renderPixelFramesSvg({
    'agy-px-f0': [
      '................',
      '.......D....D...',
      '......DOD..DOD..',
      '......DPODODPD..',
      '......OOOOOOOO..',
      '......OOEOOEOO..',
      '..DD..OOCEECOO..',
      '.DOO..OOCCCCOO..',
      '..DOO..DRRRRD...',
      '...DOOOOOOOOOO..',
      '...DOOCCCCCCOO..',
      '....OCCCCCCCCO..',
      '....CCC....CCC..',
      '....CC......CC..',
      '....DD......DD..',
      '................'
    ],
    'agy-px-f1': [
      '................',
      '.......D....D...',
      '......DOD..DOD..',
      '......DPODODPD..',
      '..DD..OOOOOOOO..',
      '.DOO..OOEOOEOO..',
      '..DO..OOCEECOO..',
      '..DOO.OOCCCCOO..',
      '...DO..DRRRRD...',
      '...DOOOOOOOOOO..',
      '...DOOCCCCCCOO..',
      '....OCCCCCCCCO..',
      '.....CCC..CCC...',
      '.....CC....CC...',
      '.....DD....DD...',
      '................'
    ],
    'agy-px-f2': [
      '................',
      '.......D....D...',
      '......DOD..DOD..',
      '......DPODODPD..',
      '......OOOOOOOO..',
      '.DD...OOEOOEOO..',
      'DOO...OOCEECOO..',
      '.DOO..OOCCCCOO..',
      '..DOO..DRRRRD...',
      '...DOOOOOOOOOO..',
      '...DOOCCCCCCOO..',
      '....OCCCCCCCCO..',
      '...CCC......CCC.',
      '..CC..........CC',
      '..DD..........DD',
      '................'
    ],
    'agy-px-f3': [
      '................',
      '.......D....D...',
      '......DOD..DOD..',
      '......DPODODPD..',
      '......OOOOOOOO..',
      '......OOEOOEOO..',
      '..DD..OOCEECOO..',
      '.DOO..OOCCCCOO..',
      '..DOO..DRRRRD...',
      '...DOOOOOOOOOO..',
      '...DOOCCCCCCOO..',
      '....OCCCCCCCCO..',
      '....CCC....CCC..',
      '....CC.....CC...',
      '....DD.....DD...',
      '................'
    ],
    'agy-px-sleep': [
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '.........D..D...',
      '........DODDOD..',
      '...DDDD.DPOOPD..',
      '..DOOOOOOOOOOOD.',
      '.DOOOOOOEOOEOOD.',
      '.DOOOCCCCCCCCOD.',
      '..DOOCRRRRCCOD..',
      '...DDDDDDDDDD...',
      '................'
    ]
  }, { O: '#e89440', D: '#9c5618', C: '#fff4de', E: '#1c1410', R: '#ef4444', P: '#fb7185' }, 16, 16);

  const PIXEL_SLIME_SVG = renderPixelFramesSvg({
    'agy-px-f0': [
      '................',
      '................',
      '................',
      '................',
      '......MMMM......',
      '....MMMMMMMM....',
      '...MMLLMMMMMM...',
      '..MMLMMMMMMMMM..',
      '..MMMMMMMMMMMM..',
      '.MMMMEEMMMMEEMM.',
      '.MMMPMMMMMMMPMM.',
      '.MMMMMMMMMMMMMM.',
      '..MMMMMMMMMMMM..',
      '...MMMMMMMMMM...',
      '....SSSSSSSS....',
      '................'
    ],
    'agy-px-f1': [
      '................',
      '................',
      '................',
      '................',
      '................',
      '.....MMMMMM.....',
      '...MMLLMMMMMM...',
      '..MMLMMMMMMMMM..',
      '.MMMMMMMMMMMMMM.',
      '.MMMMEEMMMMEEMM.',
      '.MMMPMMMMMMMPMM.',
      '.MMMMMMMMMMMMMM.',
      '.MMMMMMMMMMMMMM.',
      '..MMMMMMMMMMMM..',
      '...SSSSSSSSSS...',
      '................'
    ],
    'agy-px-f2': [
      '................',
      '................',
      '......MMMM......',
      '.....MMMMMM.....',
      '....MMLLMMMM....',
      '...MMLMMMMMMM...',
      '...MMMMMMMMMM...',
      '...MMEEMMMMEEM..',
      '...MPMMMMMMMPM..',
      '...MMMMMMMMMM...',
      '....MMMMMMMM....',
      '.....MMMMMM.....',
      '................',
      '................',
      '.....SSSSSS.....',
      '................'
    ],
    'agy-px-f3': [
      '................',
      '................',
      '................',
      '......MMMM......',
      '....MMMMMMMM....',
      '...MMLLMMMMMM...',
      '..MMLMMMMMMMMM..',
      '..MMMMMMMMMMMM..',
      '..MMMEEMMMMEEM..',
      '..MMPMMMMMMMPM..',
      '..MMMMMMMMMMMM..',
      '...MMMMMMMMMM...',
      '....MMMMMMMM....',
      '................',
      '....SSSSSSSS....',
      '................'
    ],
    'agy-px-sleep': [
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '.....MMMMMM.....',
      '...MMLLMMMMMM...',
      '..MMMMMMMMMMMM..',
      '.MMMMEEMMMMEEMM.',
      '.MMMPMMMMMMMPMM.',
      '.MMMMMMMMMMMMMM.',
      '..SSSSSSSSSSSS..',
      '................'
    ]
  }, { M: 'var(--agy-pet-accent, #f6ad55)', L: 'rgba(255,255,255,0.88)', E: '#14101d', P: '#f48fb1', S: 'rgba(0,0,0,0.26)' }, 16, 16);

  const PIXEL_FORS_SVG = renderPixelFramesSvg({
    'agy-px-f0': [
      '.....HHHHHH.....',
      '....HRRRRRRH....',
      '..HHHHHHHHHHHH..',
      '...WWWWWWRWWW...',
      '...WSSWSSWSSW...',
      '...WSEWSSEWSW...',
      '...WSSSSSSSSW...',
      '....WCCCCCCW....',
      '...WWCCBBCCWW...',
      '...W.CRRRRC.W...',
      '....DDDDDDDD....',
      '...DDDDDDDDDD...',
      '...CCCCCCCCCC...',
      '.....RR..RR.....',
      '.....KK..KK.....',
      '................'
    ],
    'agy-px-f1': [
      '.....HHHHHH.....',
      '....HRRRRRRH....',
      '..HHHHHHHHHHHH..',
      '...WWWWWWRWWW...',
      '...WSSWSSWSSW...',
      '...WSEWSSEWSW...',
      '...WSSSSSSSSW...',
      '....WCCCCCCW....',
      '...WWCCBBCCWW...',
      '...W.CRRRRC.G...',
      '....DDDDDDDD....',
      '...DDDDDDDDDD...',
      '...CCCCCCCCCC...',
      '......RR.RR.....',
      '......KK.KK.....',
      '................'
    ],
    'agy-px-f2': [
      '.....HHHHHH.....',
      '....HRRRRRRH....',
      '..HHHHHHHHHHHH..',
      '...WWWWWWRWWW...',
      '...WSSWSSWSSW...',
      '...WSEWSSEWSW...',
      '...WSSSSSSSSW...',
      '....WCCCCCCW....',
      '...WWCCBBCCWW...',
      '..GW.CRRRRC.W...',
      '....DDDDDDDD....',
      '...DDDDDDDDDD...',
      '...CCCCCCCCCC...',
      '....RR....RR....',
      '....KK....KK....',
      '................'
    ],
    'agy-px-f3': [
      '.....HHHHHH.....',
      '....HRRRRRRH....',
      '..HHHHHHHHHHHH..',
      '...WWWWWWRWWW...',
      '...WSSWSSWSSW...',
      '...WSEWSSEWSW...',
      '...WSSSSSSSSW...',
      '....WCCCCCCW....',
      '...WWCCBBCCWW...',
      '...W.CRRRRC.W...',
      '....DDDDDDDD....',
      '...DDDDDDDDDD...',
      '...CCCCCCCCCC...',
      '.....RR..RR.....',
      '.....KK...KK....',
      '................'
    ],
    'agy-px-sleep': [
      '................',
      '................',
      '................',
      '.....HHHHHH.....',
      '....HRRRRRRH....',
      '..HHHHHHHHHHHH..',
      '...WWWWWWRWWW...',
      '...WSSWSSWSSW...',
      '...WKWWSSWKWW...',
      '...WSSSSSSSSW...',
      '...WWCCBBCCWW...',
      '..WDDDDDDDDDDW..',
      '..DDDDDDDDDDDD..',
      '..KKCCCCCCCCKK..',
      '...RRRRRRRRRR...',
      '................'
    ]
  }, {
    H: '#ebe1cb',
    R: '#5b3c27',
    W: '#8c5a3c',
    S: '#fce4cf',
    E: '#4a90c8',
    C: '#f7f0e2',
    D: '#a58c74',
    B: '#2d7a6e',
    G: '#fbbf24',
    K: '#3d281b'
  }, 16, 16);

  const FORS_DOOR_PORTAL_SVG = `<svg viewBox="0 0 96 128" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="agyDoorAura" cx="50%" cy="52%" r="50%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.52"/>
        <stop offset="48%" stop-color="#7eb8d6" stop-opacity="0.34"/>
        <stop offset="82%" stop-color="#38bdf8" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="agyDoorCosmos" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stop-color="#112240" stop-opacity="0.96"/>
        <stop offset="52%" stop-color="#1d3c6a" stop-opacity="0.94"/>
        <stop offset="100%" stop-color="#4e84b4" stop-opacity="0.88"/>
      </linearGradient>
      <linearGradient id="agyDoorGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef3c7"/>
        <stop offset="45%" stop-color="#e6b97a"/>
        <stop offset="100%" stop-color="#9a6b32"/>
      </linearGradient>
      <linearGradient id="agyDoorLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.72"/>
        <stop offset="50%" stop-color="#93c5fd" stop-opacity="0.54"/>
        <stop offset="100%" stop-color="#e6b97a" stop-opacity="0.62"/>
      </linearGradient>
      <clipPath id="agyDoorArchClip">
        <path d="M 22 114 L 22 50 A 26 26 0 0 1 74 50 L 74 114 Z"/>
      </clipPath>
    </defs>
    <ellipse cx="48" cy="68" rx="46" ry="56" fill="url(#agyDoorAura)"/>
    <ellipse cx="48" cy="116" rx="30" ry="5.5" fill="#7eb8d6" opacity="0.35"/>
    <path d="M 18 116 L 18 48 A 30 30 0 0 1 78 48 L 78 116 Z" fill="none" stroke="url(#agyDoorGold)" stroke-width="2.6"/>
    <path d="M 22 114 L 22 50 A 26 26 0 0 1 74 50 L 74 114 Z" fill="url(#agyDoorCosmos)" stroke="#fef3c7" stroke-width="1.1" stroke-opacity="0.82"/>
    <g clip-path="url(#agyDoorArchClip)">
      <path d="M 28 114 L 28 53 A 20 20 0 0 1 68 53 L 68 114" fill="none" stroke="#93c5fd" stroke-width="0.9" stroke-opacity="0.58" stroke-dasharray="3 2.5"/>
      <path d="M 34 114 L 34 56 A 14 14 0 0 1 62 56 L 62 114" fill="none" stroke="#fde68a" stroke-width="0.85" stroke-opacity="0.65"/>
      <path d="M 40 114 L 40 59 A 8 8 0 0 1 56 59 L 56 114" fill="none" stroke="#e0f2fe" stroke-width="0.7" stroke-opacity="0.55"/>
      <g class="agy-door-stars">
        <path d="M 48 40 L 49.6 44.4 L 54 46 L 49.6 47.6 L 48 52 L 46.4 47.6 L 42 46 L 46.4 44.4 Z" fill="#fef08a"/>
        <path d="M 33 66 L 34 68.7 L 36.7 69.7 L 34 70.7 L 33 73.4 L 32 70.7 L 29.3 69.7 L 32 68.7 Z" fill="#bae6fd"/>
        <path d="M 63 76 L 64 78.6 L 66.6 79.6 L 64 80.6 L 63 83.2 L 62 80.6 L 59.4 79.6 L 62 78.6 Z" fill="#fde68a"/>
        <circle cx="38" cy="88" r="1.4" fill="#ffffff" opacity="0.9"/>
        <circle cx="57" cy="56" r="1.2" fill="#e0f2fe" opacity="0.85"/>
        <circle cx="46" cy="96" r="1.5" fill="#fde68a" opacity="0.85"/>
        <circle cx="62" cy="98" r="1.1" fill="#bae6fd" opacity="0.8"/>
      </g>
      <g class="agy-door-leaf-l" style="transform-origin: 22px 82px;">
        <rect x="22" y="24" width="26" height="90" fill="url(#agyDoorLeaf)" stroke="#fde68a" stroke-width="0.9"/>
        <path d="M 27 52 L 43 52 L 43 106 L 27 106 Z" fill="none" stroke="#fef3c7" stroke-width="0.7" opacity="0.7"/>
      </g>
      <g class="agy-door-leaf-r" style="transform-origin: 74px 82px;">
        <rect x="48" y="24" width="26" height="90" fill="url(#agyDoorLeaf)" stroke="#fde68a" stroke-width="0.9"/>
        <path d="M 53 52 L 69 52 L 69 106 L 53 106 Z" fill="none" stroke="#fef3c7" stroke-width="0.7" opacity="0.7"/>
      </g>
    </g>
    <path d="M 48 9 L 50.2 15.2 L 56.4 17.4 L 50.2 19.6 L 48 25.8 L 45.8 19.6 L 39.6 17.4 L 45.8 15.2 Z" fill="#fef08a" stroke="#b8843f" stroke-width="0.7"/>
    <circle cx="24" cy="26" r="1.8" fill="#7eb8d6" opacity="0.9"/>
    <circle cx="72" cy="26" r="1.8" fill="#fde68a" opacity="0.9"/>
  </svg>`;

  const PET_BOND_TITLES = [
    'Mới quen', 'Quen mặt', 'Bạn tốt', 'Đồng hành', 'Ăn ý',
    'Thân thiết', 'Gắn bó', 'Tâm giao', 'Tri kỷ', 'Tri kỷ code đêm ★'
  ];

  function getPetBondInfo(expRaw) {
    const exp = Math.max(0, parseFiniteInt(expRaw, 0));
    const level = Math.min(10, Math.floor(Math.sqrt(exp / 8)) + 1);
    const curBase = (level - 1) * (level - 1) * 8;
    const nextNeed = level >= 10 ? curBase : level * level * 8;
    const pct = level >= 10 ? 100 : Math.min(100, Math.round(((exp - curBase) / Math.max(1, nextNeed - curBase)) * 100));
    return { exp, level, title: PET_BOND_TITLES[level - 1] || PET_BOND_TITLES[0], nextNeed, pct };
  }

  const PET_PERSONALITIES = {
    gentle: {
      label: 'Dịu dàng',
      pet: ['Meow~ ấm quá ♥', 'Cố lên nha, mình ở đây ✦', 'Cậu làm tốt lắm đó ♥', 'Nhẹ nhàng thôi nha~ ♪', 'Thích được vuốt ve lắm ♥'],
      tickle: ['Á nhột quá đi~ >_<', 'Hihi dừng tay nào 💦', 'Nhột nhột! Quậy quá đó~'],
      eat: ['Ngon quá~ cảm ơn cậu! 🍰', 'Măm măm~ đầy năng lượng rồi ♥', 'Tuyệt vời luôn~ ✨'],
      play: ['Chạy một vòng nào! 🎾', 'Vui quá đi~ ♪', 'Bắt lấy nè! ✨'],
      burst: ['Đang vào flow cực cháy! ✨', 'Gõ mượt quá nè~ 🔥'],
      thinking: ['✦ AI đang xử lý...', 'Chờ xíu nha~ ✦'],
      thinkingLong: ['Tác vụ hơi dài, thư giãn vai một chút nha~', 'Sắp xong rồi đó, kiên nhẫn xíu nha ✦'],
      completed: ['✨ Xong rồi nè! Xem thử đi~', 'AI trả lời xong rồi đó! ✦'],
      attention: ['👀 Có mục đang chờ cậu xem kìa!', 'Ê ơi, có nút cần cậu duyệt nè 👀'],
      sleep: ['Z z z... ngủ chút nha', 'Ngáy khò khò... 💤'],
      wake: ['Ơi! Mình dậy rồi nè ✨', 'Chào mừng quay lại~ ♥'],
      morning: ['Chào buổi sáng tốt lành ☀️', 'Sáng nay code thật vui nha ☀️'],
      noon: ['Trưa rồi, nhớ ăn uống đầy đủ nha 🍱'],
      evening: ['Buổi tối dịu dàng nhé~ ✨'],
      lateNight: ['Khuya rồi, xong việc sớm nghỉ ngơi nha 🌙'],
      wellness: ['Làm việc 45 phút rồi, uống nước & nghỉ mắt 20s nha~ 💧']
    },
    tsundere: {
      label: 'Tsundere',
      pet: ['H-hừm! Không phải tại tôi thích đâu nhé!', 'Vuốt nhẹ thôi... đồ ngốc! ♥', 'Đừng có làm quá lên... (thích lắm)'],
      tickle: ['N-này! Dừng lại ngay!! >///<', 'Á!! Nhột chết mất! Đồ xấu xa 💦'],
      eat: ['Cho ăn thì tôi nhận vậy... ngon đấy 🍰', 'Hừm, cũng tạm được... thêm miếng nữa đi!'],
      play: ['Chơi một chút thôi đó nha! 🎾', 'Đừng tưởng tôi rảnh lắm đâu~ ✨'],
      burst: ['Gõ gì mà nhanh thế... cũng giỏi đấy! ✦'],
      thinking: ['Đợi chút đi, đừng hối!', 'AI đang làm việc kìa...'],
      thinkingLong: ['Lâu ghê... cậu cứ ngồi thẳng lưng đợi đi!'],
      completed: ['Xong rồi kìa! Mau xem đi còn gì! ✨', 'Hừm, xong rồi đó, kiểm tra kỹ vào!'],
      attention: ['Này! Có chỗ chờ cậu bấm kìa! 👀'],
      sleep: ['Ngủ đây... đừng có gọi đấy 💤'],
      wake: ['Gì nữa?! Tôi có ngủ đâu!'],
      morning: ['Dậy rồi à? Hôm nay đừng lười đấy ☀️'],
      noon: ['Trưa rồi không ăn là xỉu bây giờ 🍱'],
      evening: ['Tối rồi mà vẫn chăm chỉ ghê...'],
      lateNight: ['Khuya lắm rồi! Lo đi ngủ đi đồ ngốc 🌙'],
      wellness: ['45 phút rồi! Uống nước nghỉ mắt ngay, không phải tôi lo đâu nhé! 💧']
    },
    playful: {
      label: 'Hài hước',
      pet: ['Hehe phê quá~ 😼', 'Cho 5 sao dịch vụ gãi đầu ★', 'Code không bug = thêm snack nha!'],
      tickle: ['Ối giời ơi nhột muốn xỉu 🤣', 'Cứu bé với!! Quậy quá trời 💦'],
      eat: ['Ngon nhức nách! 🍰', 'Nạp đủ caffeine & bánh rồi ⚡'],
      play: ['Parkour góc màn hình! 🎾', 'Vèo vèo vèo~ 💨'],
      burst: ['Bàn phím sắp bốc khói rồi kìa 🔥', 'Tốc độ ánh sáng luôn! ⚡'],
      thinking: ['AI đang gồng hết công suất... 💪', 'Đang nấu kết quả ngon lành 🍳'],
      thinkingLong: ['Hơi lâu xíu, chắc AI đang nghĩ sâu lắm 🤔'],
      completed: ['Ting ting! Hàng về rồi nè! ✨', 'Xong xuôi, mời sếp nghiệm thu! 🎉'],
      attention: ['Alo sếp ơi, có mục cần duyệt kìa! 👀'],
      sleep: ['Tạm tắt não sạc pin... 💤'],
      wake: ['Ơ ai gọi tôi đó? Có tôi! ✨'],
      morning: ['Chào buổi sáng! Hôm nay diệt sạch bug nha ☀️'],
      noon: ['Đói bụng quá, đi ăn trưa thôi sếp ơi 🍱'],
      evening: ['Chiều tối chill chill nào~ ♪'],
      lateNight: ['Cú đêm ơi, nhớ đi ngủ giữ nhan sắc nha 🌙'],
      wellness: ['45 phút rồi đó, vươn vai uống ngụm nước chống đau lưng đi! 💧']
    },
    quiet: {
      label: 'Tối giản',
      pet: ['♥', '✦'],
      tickle: ['>_<'],
      eat: ['🍰 ✓'],
      play: ['✦'],
      burst: ['⚡'],
      thinking: ['✦'],
      thinkingLong: ['...'],
      completed: ['✓ Xong'],
      attention: ['👀 Duyệt'],
      sleep: ['💤'],
      wake: ['✦'],
      morning: ['☀️'],
      noon: ['🍱'],
      evening: ['✨'],
      lateNight: ['🌙'],
      wellness: ['💧 Nghỉ mắt 20s'],
      teleport: ['✦ Door...'],
      teleportArrive: ['✦']
    },
    magician: {
      label: 'Ma Thuật Sư',
      pet: [
        'Xoa đầu lấy cảm hứng viết chương mới hả~ ✦',
        'Đừng thúc deadline nữa mà... cho lười thêm 5 phút đi ♥',
        'Ngài Khờ phù hộ cậu code không bug nhé ✦',
        'Sổ Leymano ghi chép đầy đủ rồi, yên tâm nha~'
      ],
      tickle: [
        'Ấy! Rơi bút lông bây giờ!! >_<',
        'Đừng chọc nữa, Xio mà thấy lại cằn nhằn đó 💦',
        'Á! Nữa là mình mở cổng trốn sang Backlund đấy!'
      ],
      eat: [
        'Trà chiều Backlund và bánh ngọt~ tuyệt vời 🍰',
        'Ăn no rồi... hay là dời deadline sang ngày mai nhỉ ♥',
        'Ngon quá~ có sức viết thêm hai trang bản thảo rồi ✨'
      ],
      play: [
        'Đi bộ mỏi chân lắm, dùng Blink cho nhanh nhé! ✦',
        'Cẩn thận nhé, mình sắp mở cổng Cánh Cửa đây~ ✧',
        'Xem màn ảo thuật của Tiểu thư Ma Thuật Sư nè ✦'
      ],
      burst: [
        'Gõ nhanh như đang chạy deadline nộp biên tập vậy! 🔥',
        'Tốc độ này xứng đáng chép vào Sổ du hành Leymano~ ✦'
      ],
      thinking: [
        'Để mình lật Sổ du hành Leymano tra thử xem... ✦',
        'Đang mở cổng qua Linh Giới tìm câu trả lời...'
      ],
      thinkingLong: [
        'Hơi lâu chút, tựa ghế thư giãn như Hoàng đế Roselle dặn đi~',
        'Linh Giới hôm nay hơi đông, chờ mình một lát nhé ✦'
      ],
      completed: [
        '✦ Xong rồi nè! Nộp bản thảo đúng hạn luôn nhé~',
        'Ghi chép xong rồi! Nhớ 300 bảng phí thuê Leymano nha~ ✧'
      ],
      attention: [
        '👀 Có mục đang chờ cậu duyệt kìa, đừng trì hoãn như mình nhé!',
        'Này, có nút cần cậu xác nhận trước khi mở cổng tiếp đó 👀'
      ],
      sleep: [
        'Buồn ngủ quá... để bản thảo mai viết vậy 💤',
        'Khò khò... đừng gọi Xio sang đây nhé 💤'
      ],
      wake: [
        'Ơ... mình đâu có ngủ quên deadline đâu! ✦',
        'Dậy rồi dậy rồi, pha tách trà nóng rồi làm tiếp nhé~'
      ],
      morning: [
        'Chào buổi sáng~ giá mà hôm nay không có deadline nhỉ ☀️',
        'Buổi sáng tốt lành! Nhớ uống trà rồi hãy mở cổng làm việc nhé ☀️'
      ],
      noon: [
        'Trưa rồi, ăn ngon rồi chợp mắt một lát cho có cảm hứng nha 🍱'
      ],
      evening: [
        'Hoàng hôn đẹp thật... hợp để nằm đọc tiểu thuyết ghê~ ✨'
      ],
      lateNight: [
        'Khuya rồi! Đừng thức trắng đêm cày bản thảo như mình nhé 🌙'
      ],
      wellness: [
        'Làm 45 phút rồi! Hoàng đế Roselle bảo phải biết hưởng thụ, uống nước nghỉ mắt đi~ 💧'
      ],
      teleport: [
        'Door... Mở cổng đây! ✦',
        'Đi bộ mệt lắm, mở cổng qua Linh Giới chút nhé~ ✧',
        'Blink! Đường tắt Cánh Cửa tiện thật đấy ✦',
        'Đổi chỗ ngồi cho thoáng một chút nào~ ✧'
      ],
      teleportArrive: [
        'Tới nơi rồi~ đỡ phải đi bộ! ✦',
        'Cửa đã đóng, hạ cánh an toàn~ ✧',
        'Góc này ngắm cảnh dễ viết tiểu thuyết hơn hẳn~ ✦',
        'Blink xong! Xio chắc không tìm ra chỗ trốn deadline này đâu~'
      ]
    }
  };

  function pickPetLine(pc, category) {
    const persKey = PET_PERSONALITIES[pc.personality] ? pc.personality : 'gentle';
    const pack = PET_PERSONALITIES[persKey];
    const customList = String(pc.customLines || '')
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(Boolean);
    let pool = pack[category];
    if (!pool) {
      if (category === 'teleport' || category === 'teleportArrive') {
        pool = PET_PERSONALITIES.magician[category];
      } else {
        pool = pack.pet;
      }
    }
    if ((category === 'pet' || category === 'play') && customList.length > 0 && Math.random() < 0.68) {
      pool = customList;
    }
    const line = pool[Math.floor(Math.random() * pool.length)] || '♥';
    const name = String(pc.name || '').trim();
    if (name && persKey !== 'quiet' && (category === 'morning' || category === 'completed' || category === 'wellness')) {
      return `${name}: ${line}`;
    }
    return line;
  }

  const PET_CATALOG = {
    fors_wall: {
      label: 'Fors Wall Chibi',
      isForsChibi: true,
      canTeleport: true,
      lines: ['Door... Mở cổng đây! ✦', 'Cho lười thêm 5 phút đi~ ♥', 'Ngài Khờ phù hộ cậu ✦'],
      svg: PIXEL_FORS_SVG
    },
    black_cat: {
      label: 'Mèo Đen',
      lines: ['Meow~ ♥', 'Ngoan nào~ ✦', 'Code mượt quá!', 'Nghỉ mắt xíu nha ♥', 'Purr purr~ ♪'],
      svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g class="agy-pet-tail" style="transform-origin: 58px 58px;">
          <path d="M56 58 Q74 52 70 36 Q68 28 62 32" fill="none" stroke="#1b1526" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M56 58 Q74 52 70 36 Q68 28 62 32" fill="none" stroke="#342848" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        </g>
        <ellipse cx="40" cy="70" rx="18" ry="4" fill="rgba(0,0,0,0.28)"/>
        <g class="agy-pet-body-grp" style="transform-origin: 40px 66px;">
          <ellipse cx="40" cy="54" rx="18" ry="15" fill="#1b1526" stroke="#3c2f54" stroke-width="1.4"/>
          <ellipse cx="32" cy="66" rx="5.5" ry="3.5" fill="#1b1526" stroke="#3c2f54" stroke-width="1" class="agy-pet-paw-l"/>
          <ellipse cx="48" cy="66" rx="5.5" ry="3.5" fill="#1b1526" stroke="#3c2f54" stroke-width="1" class="agy-pet-paw-r"/>
          <path d="M26 30 L21 13 L35 23 Z" fill="#1b1526" stroke="#3c2f54" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M25.5 26 L23.5 17.5 L31.5 23 Z" fill="#f4a8c0" opacity="0.72"/>
          <path d="M54 30 L59 13 L45 23 Z" fill="#1b1526" stroke="#3c2f54" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M54.5 26 L56.5 17.5 L48.5 23 Z" fill="#f4a8c0" opacity="0.72"/>
          <ellipse cx="40" cy="34" rx="19" ry="15.5" fill="#1b1526" stroke="#3c2f54" stroke-width="1.4"/>
          <g class="agy-pet-eyes-open">
            <ellipse cx="32.5" cy="34" rx="4.2" ry="4.8" fill="#fbbf24"/>
            <ellipse cx="47.5" cy="34" rx="4.2" ry="4.8" fill="#fbbf24"/>
            <g class="agy-pet-pupils">
              <ellipse cx="32.8" cy="34.2" rx="2.1" ry="3.4" fill="#0f0b16"/>
              <ellipse cx="47.8" cy="34.2" rx="2.1" ry="3.4" fill="#0f0b16"/>
              <circle cx="31.2" cy="32.2" r="1.4" fill="#ffffff"/>
              <circle cx="46.2" cy="32.2" r="1.4" fill="#ffffff"/>
            </g>
          </g>
          <g class="agy-pet-eyes-sleep">
            <path d="M28.5 34.5 Q32.5 38 36.5 34.5" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
            <path d="M43.5 34.5 Q47.5 38 51.5 34.5" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
          </g>
          <ellipse cx="26.5" cy="38.5" rx="3" ry="1.6" fill="#f48fb1" opacity="0.45"/>
          <ellipse cx="53.5" cy="38.5" rx="3" ry="1.6" fill="#f48fb1" opacity="0.45"/>
          <polygon points="38.2,37.8 41.8,37.8 40,39.8" fill="#f4a8c0"/>
          <path d="M36.5 41.2 Q38.5 43.2 40 40.8 Q41.5 43.2 43.5 41.2" fill="none" stroke="#f8d4e0" stroke-width="1.3" stroke-linecap="round"/>
          <path d="M22 36 L14 34.5 M22 39 L14.5 40.5 M58 36 L66 34.5 M58 39 L65.5 40.5" stroke="#6d5c8a" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
          <path d="M30 47 Q40 50.5 50 47" fill="none" stroke="#f6ad55" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="40" cy="50" r="2.6" fill="#fbbf24" stroke="#b45309" stroke-width="0.8"/>
        </g>
      </svg>`
    },
    shiba: {
      label: 'Cún Shiba',
      lines: ['Gâu gâu~ ♥', 'Đi dạo thôi! ✦', 'Tập trung nào!', 'Giỏi lắm nè ♥', 'Wof wof~ ♪'],
      svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g class="agy-pet-tail" style="transform-origin: 57px 54px;">
          <path d="M56 54 Q70 46 66 36 Q61 31 58 38" fill="none" stroke="#e89b49" stroke-width="7" stroke-linecap="round"/>
          <path d="M62 36 Q64 34 61 37" fill="none" stroke="#fff4e0" stroke-width="3" stroke-linecap="round"/>
        </g>
        <ellipse cx="40" cy="70" rx="18" ry="4" fill="rgba(0,0,0,0.25)"/>
        <g class="agy-pet-body-grp" style="transform-origin: 40px 66px;">
          <ellipse cx="40" cy="55" rx="18" ry="14" fill="#e89b49" stroke="#b86b24" stroke-width="1.3"/>
          <ellipse cx="40" cy="58" rx="11" ry="10" fill="#fff4e0"/>
          <ellipse cx="32" cy="66" rx="5.2" ry="3.5" fill="#fff4e0" stroke="#b86b24" stroke-width="1" class="agy-pet-paw-l"/>
          <ellipse cx="48" cy="66" rx="5.2" ry="3.5" fill="#fff4e0" stroke="#b86b24" stroke-width="1" class="agy-pet-paw-r"/>
          <path d="M25 29 L21 14 L34 22 Z" fill="#e89b49" stroke="#b86b24" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M25.5 25.5 L23.5 18 L31 22.5 Z" fill="#ffd7b5"/>
          <path d="M55 29 L59 14 L46 22 Z" fill="#e89b49" stroke="#b86b24" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M54.5 25.5 L56.5 18 L49 22.5 Z" fill="#ffd7b5"/>
          <ellipse cx="40" cy="34" rx="19.5" ry="15.5" fill="#e89b49" stroke="#b86b24" stroke-width="1.3"/>
          <path d="M22 36 Q28 31 35 36 Q40 31 45 36 Q52 31 58 36 Q56 49 40 49.5 Q24 49 22 36 Z" fill="#fff4e0"/>
          <ellipse cx="34" cy="27.5" rx="2.4" ry="1.5" fill="#fff4e0"/>
          <ellipse cx="46" cy="27.5" rx="2.4" ry="1.5" fill="#fff4e0"/>
          <g class="agy-pet-eyes-open">
            <g class="agy-pet-pupils">
              <circle cx="32.5" cy="33.5" r="3.1" fill="#1f1712"/>
              <circle cx="47.5" cy="33.5" r="3.1" fill="#1f1712"/>
              <circle cx="31.5" cy="32.3" r="1.1" fill="#ffffff"/>
              <circle cx="46.5" cy="32.3" r="1.1" fill="#ffffff"/>
            </g>
          </g>
          <g class="agy-pet-eyes-sleep">
            <path d="M29 34 Q32.5 37 36 34" fill="none" stroke="#1f1712" stroke-width="2" stroke-linecap="round"/>
            <path d="M44 34 Q47.5 37 51 34" fill="none" stroke="#1f1712" stroke-width="2" stroke-linecap="round"/>
          </g>
          <ellipse cx="26.5" cy="38" rx="3" ry="1.7" fill="#fb7185" opacity="0.45"/>
          <ellipse cx="53.5" cy="38" rx="3" ry="1.7" fill="#fb7185" opacity="0.45"/>
          <ellipse cx="40" cy="37.5" rx="2.8" ry="2" fill="#231914"/>
          <path d="M36.5 40.5 Q38.5 42.8 40 40.2 Q41.5 42.8 43.5 40.5" fill="none" stroke="#231914" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M28 47 Q40 51 52 47 L40 54 Z" fill="#ef4444"/>
        </g>
      </svg>`
    },
    sakura_fox: {
      label: 'Cáo Sakura',
      lines: ['Kon kon~ ♥', 'Hoa anh đào rơi kìa 🌸', 'Nhẹ nhàng thôi nha~', 'Hôm nay thật dịu ♥', 'Lấp lánh quá ✦'],
      svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g class="agy-pet-tail" style="transform-origin: 56px 56px;">
          <path d="M55 57 Q75 50 71 33 Q67 24 58 31 Q54 40 56 54 Z" fill="#f8f4ff" stroke="#d8b4fe" stroke-width="1.3"/>
          <path d="M67 28 Q72 31 70 38 Q65 34 62 30 Z" fill="#f48fb1"/>
        </g>
        <ellipse cx="40" cy="70" rx="18" ry="4" fill="rgba(0,0,0,0.25)"/>
        <g class="agy-pet-body-grp" style="transform-origin: 40px 66px;">
          <ellipse cx="40" cy="55" rx="17" ry="14" fill="#f8f4ff" stroke="#d8b4fe" stroke-width="1.3"/>
          <ellipse cx="32.5" cy="66" rx="5" ry="3.3" fill="#f48fb1" stroke="#d8b4fe" stroke-width="1" class="agy-pet-paw-l"/>
          <ellipse cx="47.5" cy="66" rx="5" ry="3.3" fill="#f48fb1" stroke="#d8b4fe" stroke-width="1" class="agy-pet-paw-r"/>
          <path d="M24 30 L18 11 L35 22 Z" fill="#f8f4ff" stroke="#d8b4fe" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M23 23 L18 11 L28 18 Z" fill="#f48fb1"/>
          <path d="M56 30 L62 11 L45 22 Z" fill="#f8f4ff" stroke="#d8b4fe" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M57 23 L62 11 L52 18 Z" fill="#f48fb1"/>
          <ellipse cx="40" cy="34" rx="19" ry="15" fill="#f8f4ff" stroke="#d8b4fe" stroke-width="1.3"/>
          <g class="agy-pet-eyes-open">
            <g class="agy-pet-pupils">
              <ellipse cx="32.5" cy="34" rx="3.4" ry="4" fill="#6366f1"/>
              <ellipse cx="47.5" cy="34" rx="3.4" ry="4" fill="#6366f1"/>
              <circle cx="31.5" cy="32.5" r="1.3" fill="#ffffff"/>
              <circle cx="46.5" cy="32.5" r="1.3" fill="#ffffff"/>
            </g>
          </g>
          <g class="agy-pet-eyes-sleep">
            <path d="M29 34.5 Q32.5 37.5 36 34.5" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round"/>
            <path d="M44 34.5 Q47.5 37.5 51 34.5" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round"/>
          </g>
          <ellipse cx="26.5" cy="38.5" rx="3.2" ry="1.7" fill="#f48fb1" opacity="0.55"/>
          <ellipse cx="53.5" cy="38.5" rx="3.2" ry="1.7" fill="#f48fb1" opacity="0.55"/>
          <polygon points="38.5,37.8 41.5,37.8 40,39.6" fill="#ec4899"/>
          <path d="M36.8 41 Q38.5 42.8 40 40.5 Q41.5 42.8 43.2 41" fill="none" stroke="#7c3aed" stroke-width="1.3" stroke-linecap="round"/>
          <path d="M30 47 Q40 50.5 50 47" fill="none" stroke="#a5b4fc" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="40" cy="49.5" r="2.6" fill="#f48fb1"/>
        </g>
      </svg>`
    },
    pixel_fors: {
      label: 'Fors Pixel',
      isPixel: true,
      canTeleport: true,
      lines: ['Door Blink~ ✦', 'Đi tuần trên nóc khung chat~', 'Lười đi bộ nên mở cổng chút ✧'],
      svg: PIXEL_FORS_SVG
    },
    pixel_cat: {
      label: 'Mèo Pixel',
      isPixel: true,
      lines: ['Meow 8-bit~ ♥', 'Bước chân pixel ✦', 'Đang đi tuần khung chat~'],
      svg: PIXEL_CAT_SVG
    },
    pixel_corgi: {
      label: 'Corgi Pixel',
      isPixel: true,
      lines: ['Gâu pixel~ ♥', 'Chân ngắn chạy nhanh! ✦', 'Cho bánh quy đi~'],
      svg: PIXEL_CORGI_SVG
    },
    pixel_slime: {
      label: 'Slime Pixel',
      isPixel: true,
      lines: ['Boing boing~ ♥', 'Nảy nảy vui quá ✦', 'Slime hỗ trợ code!'],
      svg: PIXEL_SLIME_SVG
    },
    custom: {
      label: 'Pet riêng (GIF/PNG)',
      lines: ['♥', 'Cố lên nhé! ✦', 'Đang đồng hành cùng bạn~', 'Tuyệt vời! ♥'],
      svg: ''
    }
  };

  window.__AGY_USER_ASSET_DATA__ = window.__AGY_USER_ASSET_DATA__ || {};
  window.__AGY_REQUESTED_ASSETS__ = window.__AGY_REQUESTED_ASSETS__ || {};

  const CHECK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  const INPUT_STYLES = {
    'sync': {
      label: 'Synced Ornament Frame',
      desc: 'Follows the active theme borders & decorative SVG ornament'
    },
    'double_gold': {
      label: 'Amber Gold Double Border',
      desc: 'Warm metallic double border with corner filigree'
    },
    'glass': {
      label: 'Translucent Crystal Glass',
      desc: 'Lets more of your background artwork shine through'
    },
    'minimal': {
      label: 'Minimal Clean',
      desc: 'Sleek subtle border without top decorative stickers'
    }
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeCssUrl(url) {
    return String(url || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, '%27');
  }

  // Convert large data:image URIs into tiny cached blob: URLs so <style> stays ~10KB instead of 450KB+
  function toFastAssetUrl(url) {
    if (!url || typeof url !== 'string' || !url.startsWith('data:image/') || !url.includes(';base64,')) {
      return url || '';
    }
    window.__AGY_BLOB_CACHE__ = window.__AGY_BLOB_CACHE__ || {};
    const key = url.length + ':' + url.slice(0, 64) + ':' + url.slice(-32);
    if (window.__AGY_BLOB_CACHE__[key]) return window.__AGY_BLOB_CACHE__[key];
    try {
      const comma = url.indexOf(',');
      const meta = url.slice(5, comma);
      const mime = meta.split(';')[0] || 'image/webp';
      const bin = atob(url.slice(comma + 1));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
      window.__AGY_BLOB_CACHE__[key] = blobUrl;
      return blobUrl;
    } catch (e) {
      return url;
    }
  }

  function parseFiniteInt(val, fallback) {
    if (val === undefined || val === null || val === '') return fallback;
    const n = parseInt(val, 10);
    return Number.isFinite(n) ? n : fallback;
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return fallback;
  }

  function parseHexRgb(hex, fb) {
    const clean = String(hex || '').trim().replace(/^#/, '');
    if (/^[0-9a-f]{6}$/i.test(clean)) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }
    if (/^[0-9a-f]{3}$/i.test(clean)) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    return fb || [20, 14, 22];
  }

  function rgbaHex(hex, alpha, fb) {
    const [r, g, b] = parseHexRgb(hex, fb);
    const a = Math.min(1, Math.max(0, Number(alpha)));
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
  }

  function rgbToHex(r, g, b) {
    const cl = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + cl(r) + cl(g) + cl(b);
  }

  function cssColorToHex(color, fallback) {
    const s = String(color || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
    const m = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) return rgbToHex(Number(m[1]), Number(m[2]), Number(m[3]));
    const parts = s.split(',').map(x => Number(x.trim()));
    if (parts.length === 3 && parts.every(Number.isFinite)) {
      return rgbToHex(parts[0], parts[1], parts[2]);
    }
    return fallback || '#140e16';
  }

  function hasDaemonAssetStorage() {
    return Boolean(window.agySaveUserAsset && window.__AGY_DAEMON_CAPS__ && window.__AGY_DAEMON_CAPS__.userAssets);
  }

  function persistUploadedAsset(dataUrl, prefix) {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return dataUrl || '';
    }
    if (!hasDaemonAssetStorage()) {
      return dataUrl;
    }
    let ext = 'webp';
    if (dataUrl.startsWith('data:image/gif')) ext = 'gif';
    else if (dataUrl.startsWith('data:image/svg+xml')) ext = 'svg';
    else if (dataUrl.startsWith('data:image/png')) ext = 'png';
    else if (dataUrl.startsWith('data:image/jpeg')) ext = 'jpg';
    const ref = `user-asset://${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
    window.__AGY_USER_ASSET_DATA__[ref] = dataUrl;
    try {
      window.agySaveUserAsset(JSON.stringify({ ref, dataUrl }));
    } catch (e) {
      return dataUrl;
    }
    return ref;
  }

  function requestUserAssets(refs) {
    if (!window.agyLoadUserAssets || !Array.isArray(refs) || refs.length === 0) return;
    const needed = [];
    for (const r of refs) {
      if (typeof r === 'string' && r.startsWith('user-asset://') && !window.__AGY_USER_ASSET_DATA__[r] && !window.__AGY_REQUESTED_ASSETS__[r]) {
        window.__AGY_REQUESTED_ASSETS__[r] = true;
        needed.push(r);
      }
    }
    if (needed.length === 0) return;
    try {
      window.agyLoadUserAssets(JSON.stringify({ refs: needed }));
    } catch (e) {}
  }

  function resolveAssetRef(val) {
    if (!val || typeof val !== 'string') return '';
    if (val.startsWith('user-asset://')) {
      const dataUrl = window.__AGY_USER_ASSET_DATA__[val];
      if (!dataUrl) {
        requestUserAssets([val]);
        return '';
      }
      return toFastAssetUrl(dataUrl);
    }
    return toFastAssetUrl(val);
  }

  window.__AGY_RECEIVE_USER_ASSETS__ = (assetMap) => {
    if (!assetMap || typeof assetMap !== 'object') return;
    let added = 0;
    for (const [k, v] of Object.entries(assetMap)) {
      if (typeof v === 'string' && v) {
        window.__AGY_USER_ASSET_DATA__[k] = v;
        added++;
      }
    }
    if (added > 0) {
      applyTheme();
      const backdrop = document.getElementById('agy-custom-theme-modal-backdrop');
      if (backdrop && backdrop.style.display === 'flex') {
        const body = backdrop.querySelector('#agy-theme-modal-body');
        if (body) renderThemePanels(body);
      }
    }
  };

  window.__AGY_FETCH_IMG_PENDING__ = window.__AGY_FETCH_IMG_PENDING__ || {};
  window.__AGY_RECEIVE_FETCHED_IMAGE__ = (res) => {
    if (!res || !res.reqId) return;
    const entry = window.__AGY_FETCH_IMG_PENDING__[res.reqId];
    if (!entry) return;
    delete window.__AGY_FETCH_IMG_PENDING__[res.reqId];
    if (entry.timer) clearTimeout(entry.timer);
    entry.resolve(res);
  };

  function fetchRemoteImageAsDataUrl(rawUrl) {
    const url = String(rawUrl || '').trim();
    if (!url) return Promise.resolve({ ok: false, error: 'URL trống.' });
    if (url.startsWith('data:image/')) {
      const m = url.match(/^data:(image\/[a-z0-9.+-]+);/i);
      return Promise.resolve({ ok: true, dataUrl: url, mime: m ? m[1].toLowerCase() : 'image/png' });
    }
    if (url.startsWith('user-asset://')) {
      const cached = window.__AGY_USER_ASSET_DATA__ && window.__AGY_USER_ASSET_DATA__[url];
      if (cached) {
        const m = cached.match(/^data:(image\/[a-z0-9.+-]+);/i);
        return Promise.resolve({ ok: true, dataUrl: cached, mime: m ? m[1].toLowerCase() : 'image/png' });
      }
      return Promise.resolve({ ok: false, error: 'Chưa nạp được ảnh từ ổ đĩa.' });
    }

    const tryBrowserFallback = () => {
      return new Promise((resolve) => {
        const finishCorsErr = () => resolve({ ok: false, corsBlocked: true, error: 'Host chặn CORS trình duyệt.' });
        const tryImgCanvas = () => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            try {
              const c = document.createElement('canvas');
              c.width = img.naturalWidth || 256;
              c.height = img.naturalHeight || 256;
              const ctx = c.getContext('2d');
              if (!ctx) return finishCorsErr();
              ctx.drawImage(img, 0, 0);
              const dUrl = c.toDataURL('image/png');
              resolve({ ok: true, dataUrl: dUrl, mime: 'image/png' });
            } catch (e) {
              finishCorsErr();
            }
          };
          img.onerror = finishCorsErr;
          img.src = url;
        };
        if (typeof fetch !== 'function') {
          tryImgCanvas();
          return;
        }
        fetch(url, { mode: 'cors', credentials: 'omit' })
          .then((resp) => {
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            return resp.blob();
          })
          .then((blob) => {
            const reader = new FileReader();
            reader.onload = () => {
              const dataUrl = String(reader.result || '');
              if (dataUrl.startsWith('data:image/')) {
                resolve({ ok: true, dataUrl, mime: blob.type || 'image/png' });
              } else {
                tryImgCanvas();
              }
            };
            reader.onerror = tryImgCanvas;
            reader.readAsDataURL(blob);
          })
          .catch(() => tryImgCanvas());
      });
    };

    if (window.agyFetchImageUrl && window.__AGY_DAEMON_CAPS__ && window.__AGY_DAEMON_CAPS__.fetchImage) {
      return new Promise((resolve) => {
        const reqId = 'img_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
        const timer = setTimeout(() => {
          delete window.__AGY_FETCH_IMG_PENDING__[reqId];
          tryBrowserFallback().then(resolve);
        }, 14000);
        window.__AGY_FETCH_IMG_PENDING__[reqId] = {
          timer,
          resolve: (res) => {
            if (res && res.ok && res.dataUrl) resolve(res);
            else tryBrowserFallback().then((fb) => resolve(fb.ok ? fb : (res || fb)));
          }
        };
        try {
          window.agyFetchImageUrl(JSON.stringify({ reqId, url }));
        } catch (e) {
          clearTimeout(timer);
          delete window.__AGY_FETCH_IMG_PENDING__[reqId];
          tryBrowserFallback().then(resolve);
        }
      });
    }
    return tryBrowserFallback();
  }

  window.__AGY_REMOVE_BG_PENDING__ = window.__AGY_REMOVE_BG_PENDING__ || {};
  window.__AGY_RECEIVE_REMOVE_BG__ = (res) => {
    if (!res || !res.reqId) return;
    const entry = window.__AGY_REMOVE_BG_PENDING__[res.reqId];
    if (!entry) return;
    delete window.__AGY_REMOVE_BG_PENDING__[res.reqId];
    if (entry.timer) clearTimeout(entry.timer);
    entry.resolve(res);
  };

  function hasDaemonAiRemoveBg() {
    return Boolean(window.agyRemoveBg && window.__AGY_DAEMON_CAPS__ && window.__AGY_DAEMON_CAPS__.aiRemoveBg);
  }

  function removeSubjectBackgroundRemote(opts) {
    if (!hasDaemonAiRemoveBg()) {
      return Promise.resolve({ ok: false, unavailable: true, error: 'Daemon chưa có bộ tách chủ thể AI (hãy khởi động lại Antigravity).' });
    }
    return new Promise((resolve) => {
      const reqId = 'rmbg_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      const timer = setTimeout(() => {
        delete window.__AGY_REMOVE_BG_PENDING__[reqId];
        resolve({ ok: false, fallback: true, error: 'Quá thời gian tách chủ thể AI.' });
      }, 48000);
      window.__AGY_REMOVE_BG_PENDING__[reqId] = { timer, resolve };
      try {
        window.agyRemoveBg(JSON.stringify({ reqId, ...(opts || {}) }));
      } catch (e) {
        clearTimeout(timer);
        delete window.__AGY_REMOVE_BG_PENDING__[reqId];
        resolve({ ok: false, fallback: true, error: 'Lỗi gọi bộ tách chủ thể AI.' });
      }
    });
  }

  function buildThemeFromPalette(baseTheme, pal) {
    const base = baseTheme || THEMES[DEFAULT_THEME_KEY] || {};
    const p = pal || {};
    const isLight = p.isLight !== undefined ? Boolean(p.isLight) : Boolean(base.isLight);
    const primary = p.primary || base.primary || '#f6ad55';
    const secondary = p.secondary || base.secondary || '#a5b4fc';
    const glassHex = p.glassColor || cssColorToHex(base.sidebarBg || base.overlayRgb, isLight ? '#f4f7fb' : '#140e16');
    const aiHex = p.aiCardColor || cssColorToHex(base.aiCardBg || base.overlayRgb, isLight ? '#ffffff' : '#140e16');
    const [gr, gg, gb] = parseHexRgb(glassHex, isLight ? [244, 247, 251] : [20, 14, 22]);
    const overlayRgb = `${gr}, ${gg}, ${gb}`;
    const darkText = '#0f172a';
    const lightText = '#f8fafc';
    return {
      ...base,
      isLight,
      primary,
      secondary,
      glow: rgbaHex(primary, 0.28),
      secondaryGlow: rgbaHex(secondary, 0.22),
      borderColor: rgbaHex(primary, isLight ? 0.42 : 0.36),
      innerBorder: `1px solid ${rgbaHex(secondary, 0.22)}`,
      overlayRgb,
      clearBackdrop: true,
      unifiedGlass: false,
      sidebarBg: rgbaHex(glassHex, isLight ? 0.72 : 0.54),
      sidebarHoverBg: rgbaHex(primary, isLight ? 0.16 : 0.15),
      sidebarEnhanceText: false,
      headerBg: rgbaHex(glassHex, isLight ? 0.72 : 0.54),
      headerBorder: rgbaHex(primary, 0.18),
      aiCardBg: rgbaHex(aiHex, isLight ? 0.84 : 0.78),
      aiCardBorder: rgbaHex(primary, isLight ? 0.22 : 0.20),
      bg: isLight
        ? `linear-gradient(145deg, ${rgbaHex(aiHex, 0.92)} 0%, ${rgbaHex(glassHex, 0.94)} 100%)`
        : `linear-gradient(145deg, ${rgbaHex(glassHex, 0.88)} 0%, ${rgbaHex(aiHex, 0.94)} 100%)`,
      frameBg: `linear-gradient(135deg, ${rgbaHex(primary, 0.78)} 0%, ${rgbaHex(secondary, 0.65)} 100%)`,
      textColor: isLight ? darkText : lightText,
      btnBg: rgbaHex(glassHex, isLight ? 0.78 : 0.64),
      inputGlassBg: rgbaHex(glassHex, isLight ? 0.68 : 0.58),
      inputCardBg: `linear-gradient(145deg, ${rgbaHex(aiHex, isLight ? 0.92 : 0.88)} 0%, ${rgbaHex(glassHex, isLight ? 0.96 : 0.94)} 100%)`,
      modalBg: rgbaHex(glassHex, 0.96),
      modalHeaderBg: rgbaHex(aiHex, 0.92),
      cardBg: rgbaHex(aiHex, isLight ? 0.86 : 0.82),
      cardSelectedBg: rgbaHex(primary, isLight ? 0.20 : 0.24),
      uiTextColor: isLight ? darkText : 'rgba(248, 250, 252, 0.96)',
      uiMutedColor: isLight ? '#334155' : 'rgba(241, 245, 249, 0.88)',
      pillBg: isLight ? 'rgba(255, 255, 255, 0.84)' : rgbaHex(glassHex, 0.82),
      pillHoverBg: isLight ? 'rgba(255, 255, 255, 0.96)' : rgbaHex(primary, 0.26),
      pillTextColor: isLight ? darkText : lightText,
      pillBorder: rgbaHex(primary, isLight ? 0.28 : 0.26)
    };
  }

  function getAllThemes(stOverride) {
    const customPresets = (stOverride && stOverride.customPresets) || readJsonStorage(STORAGE_CUSTOM_PRESETS, (window.__AGY_INITIAL_CONFIG__ || {}).customPresets || {});
    const merged = { ...THEMES };
    if (customPresets && typeof customPresets === 'object') {
      for (const [name, p] of Object.entries(customPresets)) {
        if (!p || typeof p !== 'object') continue;
        const base = THEMES[p.baseTheme] || THEMES[DEFAULT_THEME_KEY] || {};
        const built = buildThemeFromPalette(base, p);
        merged[name] = {
          ...built,
          concept: p.concept || 'Custom Preset • Saved in UI',
          wallpaper: p.wallpaper !== undefined ? p.wallpaper : '',
          bgPosition: p.wpPosition || base.bgPosition || 'center center',
          userAvatar: p.userAvatar !== undefined ? p.userAvatar : '',
          agentAvatar: p.agentAvatar !== undefined ? p.agentAvatar : '',
          isOrnament: false,
          sticker: p.sticker || '',
          isCustomPreset: true,
          __rawCustomPreset: p
        };
      }
    }
    return merged;
  }

  function extractAutoPaletteFromImage(imgUrl, callback) {
    if (!imgUrl) {
      callback(null, 'Chưa có ảnh nền để rút màu.');
      return;
    }
    const img = new Image();
    if (/^https?:\/\//i.test(imgUrl)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      try {
        const w = 64, h = 36;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          callback(null, 'Không tạo được canvas.');
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let lumSum = 0, rSum = 0, gSum = 0, bSum = 0, count = 0;
        const buckets = new Array(12).fill(null).map(() => ({ r: 0, g: 0, b: 0, w: 0 }));
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          lumSum += lum; rSum += r; gSum += g; bSum += b; count++;
          const sat = max > 0 ? (max - min) / max : 0;
          if (sat > 0.22 && lum > 0.18 && lum < 0.88) {
            let hue = 0;
            const d = max - min;
            if (d > 0) {
              if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
              else if (max === g) hue = ((b - r) / d + 2) * 60;
              else hue = ((r - g) / d + 4) * 60;
            }
            const bi = Math.floor(((hue % 360) + 360) % 360 / 30) % 12;
            const weight = sat * sat * (1 - Math.abs(lum - 0.55));
            buckets[bi].r += r * weight;
            buckets[bi].g += g * weight;
            buckets[bi].b += b * weight;
            buckets[bi].w += weight;
          }
        }
        const avgLum = count ? lumSum / count : 0.3;
        const avgR = count ? rSum / count : 24;
        const avgG = count ? gSum / count : 20;
        const avgB = count ? bSum / count : 32;
        const ranked = buckets.map((bk, idx) => ({ idx, ...bk })).filter(bk => bk.w > 0.1).sort((a, b) => b.w - a.w);
        const boostAccent = (r, g, b, isLt) => {
          const mix = isLt ? 0.12 : 0.24;
          const target = isLt ? 40 : 255;
          return rgbToHex(r + (target - r) * mix, g + (target - g) * mix, b + (target - b) * mix);
        };
        const isLight = avgLum > 0.68;
        let primary = isLight ? '#2563eb' : '#f6ad55';
        let secondary = isLight ? '#7c3aed' : '#a5b4fc';
        if (ranked.length > 0) {
          const b1 = ranked[0];
          primary = boostAccent(b1.r / b1.w, b1.g / b1.w, b1.b / b1.w, isLight);
          const b2 = ranked.find(b => {
            const diff = Math.abs(b.idx - b1.idx);
            return Math.min(diff, 12 - diff) >= 2;
          });
          if (b2) {
            secondary = boostAccent(b2.r / b2.w, b2.g / b2.w, b2.b / b2.w, isLight);
          } else {
            secondary = boostAccent(255 - (b1.r / b1.w) * 0.45, 255 - (b1.g / b1.w) * 0.35, 255 - (b1.b / b1.w) * 0.2, isLight);
          }
        }
        const glassColor = isLight
          ? rgbToHex(232 + avgR * 0.08, 235 + avgG * 0.08, 240 + avgB * 0.08)
          : rgbToHex(12 + avgR * 0.12, 10 + avgG * 0.12, 16 + avgB * 0.12);
        const aiCardColor = isLight
          ? rgbToHex(244 + avgR * 0.04, 246 + avgG * 0.04, 249 + avgB * 0.04)
          : rgbToHex(10 + avgR * 0.10, 9 + avgG * 0.10, 14 + avgB * 0.10);
        callback({ enabled: true, isLight, primary, secondary, glassColor, aiCardColor }, null);
      } catch (e) {
        callback(null, 'Ảnh từ link ngoài bị chặn CORS nên không tự rút màu được — hãy upload ảnh từ máy hoặc chọn 4 màu thủ công.');
      }
    };
    img.onerror = () => callback(null, 'Không tải được ảnh để rút màu.');
    img.src = imgUrl;
  }

  function getState() {
    const init = window.__AGY_INITIAL_CONFIG__ || {};
    if (init._forceSyncRev && localStorage.getItem(STORAGE_SYNC_REV) !== String(init._forceSyncRev)) {
      try {
        if (init.petConfig && typeof init.petConfig === 'object') {
          localStorage.setItem(STORAGE_PET_CONFIG, JSON.stringify(init.petConfig));
        }
        if (init.roofPetConfig && typeof init.roofPetConfig === 'object') {
          localStorage.setItem(STORAGE_ROOF_PET, JSON.stringify(init.roofPetConfig));
        }
        localStorage.setItem(STORAGE_SYNC_REV, String(init._forceSyncRev));
      } catch (e) {}
    }
    const customPresets = readJsonStorage(STORAGE_CUSTOM_PRESETS, init.customPresets || {});
    const allThemes = getAllThemes({ customPresets });
    const rawTheme = localStorage.getItem(STORAGE_THEME) || init.themeName || DEFAULT_THEME_KEY;
    const themeName = allThemes[rawTheme] ? rawTheme : DEFAULT_THEME_KEY;
    const rawBubble = localStorage.getItem(STORAGE_BUBBLE) || init.bubbleName || themeName;
    const bubbleName = allThemes[rawBubble] ? rawBubble : themeName;
    const inputStyle = localStorage.getItem(STORAGE_INPUT) || init.inputStyle || 'sync';
    const dimming = parseFiniteInt(localStorage.getItem(STORAGE_DIMMING) ?? init.dimming, 69);
    const wpEnabled = localStorage.getItem(STORAGE_WP_ENABLED) !== null
      ? localStorage.getItem(STORAGE_WP_ENABLED) !== 'false'
      : (init.wpEnabled !== undefined ? init.wpEnabled : true);
    const customWp = localStorage.getItem(STORAGE_CUSTOM_WP) ?? init.customWp ?? '';
    const wpPosition = localStorage.getItem(STORAGE_WP_POS) ?? init.wpPosition ?? '';
    const userAvatar = localStorage.getItem(STORAGE_USER_AVATAR) ?? init.userAvatar ?? '';
    const agentAvatar = localStorage.getItem(STORAGE_AGENT_AVATAR) ?? init.agentAvatar ?? '';
    const glassBlur = parseFiniteInt(localStorage.getItem(STORAGE_GLASS_BLUR) ?? init.glassBlur, 3);
    const avatarSize = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_SIZE) ?? init.avatarSize, 32);
    const avatarRadius = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_RADIUS) ?? init.avatarRadius, 50);
    const customBubble = readJsonStorage(STORAGE_CUSTOM_BUBBLE, init.customBubble || {});
    const customComposer = readJsonStorage(STORAGE_CUSTOM_COMPOSER, init.customComposer || {});
    const customPalette = readJsonStorage(STORAGE_CUSTOM_PALETTE, init.customPalette || {});
    const rawPet = readJsonStorage(STORAGE_PET_CONFIG, init.petConfig || {});
    const petConfig = { ...DEFAULT_PET_CONFIG, ...(rawPet && typeof rawPet === 'object' ? rawPet : {}) };
    const rawRoofPet = readJsonStorage(STORAGE_ROOF_PET, init.roofPetConfig || {});
    const roofPetConfig = { ...DEFAULT_ROOF_PET_CONFIG, ...(rawRoofPet && typeof rawRoofPet === 'object' ? rawRoofPet : {}) };
    return {
      themeName, bubbleName, inputStyle, dimming, wpEnabled, customWp, wpPosition,
      userAvatar, agentAvatar, glassBlur, avatarSize, avatarRadius,
      customBubble, customComposer, customPalette, customPresets, petConfig, roofPetConfig
    };
  }

  function isValidImageUrl(url) {
    const s = String(url || '').trim();
    return /^https?:\/\/.+/i.test(s) || /^data:image\/[a-z0-9.+-]+;/i.test(s);
  }

  function scheduleSaveThemeConfig(st, immediate) {
    if (!window.agySaveThemeConfig) return;
    if (window.__AGY_SAVE_CFG_TIMER__) {
      clearTimeout(window.__AGY_SAVE_CFG_TIMER__);
      window.__AGY_SAVE_CFG_TIMER__ = 0;
    }
    const flush = () => {
      try {
        window.agySaveThemeConfig(JSON.stringify(st));
      } catch (e) {}
    };
    if (immediate) {
      flush();
    } else {
      window.__AGY_SAVE_CFG_TIMER__ = setTimeout(flush, 250);
    }
  }

  // Downscale custom wallpaper uploads to max 1920px WebP so localStorage (5MB limit) & theme_config.json stay fast
  function compressWallpaperFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
        callback(rawUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 1920;
          const natW = img.naturalWidth || 1920;
          const natH = img.naturalHeight || 1080;
          const longest = Math.max(natW, natH);
          const scale = longest > maxDim ? maxDim / longest : 1;
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { alpha: false });
          if (!ctx) {
            callback(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', 0.86);
          if (out && out.length > 1800000) {
            out = canvas.toDataURL('image/webp', 0.74);
          }
          if (out && out.startsWith('data:image/webp') && (scale < 1 || out.length < rawUrl.length)) {
            callback(out);
          } else {
            callback(rawUrl);
          }
        } catch (e) {
          callback(rawUrl);
        }
      };
      img.onerror = () => callback(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  // Downscale user/agent avatar uploads to 256x256 WebP once so theme_config.json stays tiny and crisp on HiDPI
  function compressAvatarFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
        callback(rawUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const natW = img.naturalWidth || size;
          const natH = img.naturalHeight || size;
          const side = Math.min(natW, natH);
          const sx = Math.max(0, Math.floor((natW - side) / 2));
          const sy = Math.max(0, Math.floor((natH - side) / 2));
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          const out = canvas.toDataURL('image/webp', 0.90);
          callback(out && out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/png'));
        } catch (e) {
          callback(rawUrl);
        }
      };
      img.onerror = () => callback(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  // Downscale static pet images to max 512px WebP preserving full aspect ratio & transparency (keeps GIF/SVG animated)
  function compressPetFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (file.type === 'image/gif' || file.type === 'image/svg+xml' || (file.type === 'image/webp' && rawUrl.length < 700000)) {
        callback(rawUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 512;
          const natW = img.naturalWidth || 256;
          const natH = img.naturalHeight || 256;
          const longest = Math.max(natW, natH);
          const scale = longest > maxDim ? maxDim / longest : 1;
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            callback(rawUrl);
            return;
          }
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const out = canvas.toDataURL('image/webp', 0.92);
          callback(out && out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/png'));
        } catch (e) {
          callback(rawUrl);
        }
      };
      img.onerror = () => callback(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  function findOpaqueBounds(imgData, alphaThreshold) {
    const w = imgData.width;
    const h = imgData.height;
    const d = imgData.data;
    const thr = Number.isFinite(alphaThreshold) ? alphaThreshold : 14;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      let rowOff = y * w * 4;
      for (let x = 0; x < w; x++) {
        if (d[rowOff + x * 4 + 3] > thr) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;
    return { minX, minY, maxX, maxY, width: maxX - minX + 1, height: maxY - minY + 1 };
  }

  function removeSolidBorderBg(imgData, tolerance) {
    const w = imgData.width;
    const h = imgData.height;
    const d = imgData.data;
    const tol = Math.max(4, Math.min(90, Number(tolerance) || 34));
    const samples = [
      [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1],
      [Math.floor(w / 2), 0], [Math.floor(w / 2), h - 1],
      [0, Math.floor(h / 2)], [w - 1, Math.floor(h / 2)]
    ];
    const opaqueSamples = [];
    for (let i = 0; i < samples.length; i++) {
      const idx = (samples[i][1] * w + samples[i][0]) * 4;
      if (d[idx + 3] > 200) {
        opaqueSamples.push([d[idx], d[idx + 1], d[idx + 2]]);
      }
    }
    if (opaqueSamples.length < 2) return false;

    const clusters = [];
    for (let i = 0; i < opaqueSamples.length; i++) {
      const c = opaqueSamples[i];
      let matched = null;
      for (let j = 0; j < clusters.length; j++) {
        const cl = clusters[j];
        if (Math.max(Math.abs(c[0] - cl.r), Math.abs(c[1] - cl.g), Math.abs(c[2] - cl.b)) <= tol) {
          matched = cl;
          break;
        }
      }
      if (matched) {
        const n = matched.count + 1;
        matched.r = (matched.r * matched.count + c[0]) / n;
        matched.g = (matched.g * matched.count + c[1]) / n;
        matched.b = (matched.b * matched.count + c[2]) / n;
        matched.count = n;
      } else {
        clusters.push({ r: c[0], g: c[1], b: c[2], count: 1 });
      }
    }
    clusters.sort((a, b) => b.count - a.count);
    const seeds = [clusters[0]];
    if (clusters.length > 1 && clusters[1].count >= 2) {
      const c0 = clusters[0], c1 = clusters[1];
      const sat0 = Math.max(c0.r, c0.g, c0.b) - Math.min(c0.r, c0.g, c0.b);
      const sat1 = Math.max(c1.r, c1.g, c1.b) - Math.min(c1.r, c1.g, c1.b);
      if (sat0 < 24 && sat1 < 24 && Math.min(c0.r, c1.r) > 150) {
        seeds.push(c1);
      }
    }

    const matchesBg = (idx, maxDiff) => {
      if (d[idx + 3] <= 12) return true;
      const r = d[idx], g = d[idx + 1], b = d[idx + 2];
      for (let s = 0; s < seeds.length; s++) {
        const sd = seeds[s];
        const dr = Math.abs(r - sd.r);
        const dg = Math.abs(g - sd.g);
        const db = Math.abs(b - sd.b);
        if (Math.max(dr, dg, db) <= maxDiff) return true;
      }
      return false;
    };

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;
    const pushIf = (x, y) => {
      const p = y * w + x;
      if (visited[p]) return;
      if (matchesBg(p * 4, tol)) {
        visited[p] = 1;
        queue[tail++] = p;
      }
    };
    for (let x = 0; x < w; x++) {
      pushIf(x, 0);
      pushIf(x, h - 1);
    }
    for (let y = 1; y < h - 1; y++) {
      pushIf(0, y);
      pushIf(w - 1, y);
    }
    if (tail === 0) return false;

    while (head < tail) {
      const p = queue[head++];
      const x = p % w;
      const y = (p - x) / w;
      d[p * 4 + 3] = 0;
      if (x > 0) pushIf(x - 1, y);
      if (x + 1 < w) pushIf(x + 1, y);
      if (y > 0) pushIf(x, y - 1);
      if (y + 1 < h) pushIf(x, y + 1);
    }

    const featherTol = Math.round(tol * 1.45);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (visited[p] || d[p * 4 + 3] === 0) continue;
        if (visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w]) {
          if (matchesBg(p * 4, featherTol)) {
            d[p * 4 + 3] = Math.round(d[p * 4 + 3] * 0.35);
          }
        }
      }
    }
    return tail > 0;
  }

  function quantizePixelBuffer(imgData, maxColors) {
    const k = parseInt(maxColors, 10) || 0;
    if (k <= 0) return;
    const d = imgData.data;
    const levels = k <= 8 ? 3 : (k <= 16 ? 4 : 6);
    const step = 255 / (levels - 1);
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 90) {
        d[i + 3] = 0;
        continue;
      }
      d[i + 3] = 255;
      d[i] = Math.round(Math.round(d[i] / step) * step);
      d[i + 1] = Math.round(Math.round(d[i + 1] / step) * step);
      d[i + 2] = Math.round(Math.round(d[i + 2] / step) * step);
    }
  }

  function addPixelOutline(imgData, rgb) {
    const w = imgData.width;
    const h = imgData.height;
    const d = imgData.data;
    const outR = rgb ? rgb[0] : 18;
    const outG = rgb ? rgb[1] : 14;
    const outB = rgb ? rgb[2] : 22;
    const mask = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (d[i * 4 + 3] >= 128) mask[i] = 1;
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = y * w + x;
        if (mask[p]) continue;
        const touch =
          (x > 0 && mask[p - 1]) ||
          (x + 1 < w && mask[p + 1]) ||
          (y > 0 && mask[p - w]) ||
          (y + 1 < h && mask[p + w]);
        if (touch) {
          const idx = p * 4;
          d[idx] = outR;
          d[idx + 1] = outG;
          d[idx + 2] = outB;
          d[idx + 3] = 255;
        }
      }
    }
  }

  function autoTrimAndCutoutDataUrl(dataUrl, opts) {
    const cfg = {
      autoTrim: true,
      removeBg: false,
      bgTolerance: 34,
      maxDim: 512,
      pad: 2,
      preferPng: false,
      ...(opts || {})
    };
    return new Promise((resolve) => {
      if (!dataUrl || typeof dataUrl !== 'string') {
        resolve({ dataUrl: '', width: 0, height: 0, trimmed: false, bgRemoved: false, isAnimated: false });
        return;
      }
      if (dataUrl.startsWith('data:image/gif') || dataUrl.startsWith('data:image/svg+xml')) {
        resolve({ dataUrl, width: 0, height: 0, trimmed: false, bgRemoved: false, isAnimated: true });
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const natW = img.naturalWidth || 256;
          const natH = img.naturalHeight || 256;
          const maxWork = 768;
          const workScale = Math.max(natW, natH) > maxWork ? (maxWork / Math.max(natW, natH)) : 1;
          const workW = Math.max(1, Math.round(natW * workScale));
          const workH = Math.max(1, Math.round(natH * workScale));
          const workCanvas = document.createElement('canvas');
          workCanvas.width = workW;
          workCanvas.height = workH;
          const wctx = workCanvas.getContext('2d', { willReadFrequently: true });
          if (!wctx) {
            resolve({ dataUrl, width: natW, height: natH, trimmed: false, bgRemoved: false, isAnimated: false });
            return;
          }
          wctx.clearRect(0, 0, workW, workH);
          wctx.drawImage(img, 0, 0, workW, workH);
          const imgData = wctx.getImageData(0, 0, workW, workH);

          let bgRemoved = false;
          if (cfg.removeBg) {
            bgRemoved = removeSolidBorderBg(imgData, cfg.bgTolerance);
            if (bgRemoved) wctx.putImageData(imgData, 0, 0);
          }

          let sx = 0, sy = 0, sw = workW, sh = workH;
          let trimmed = false;
          if (cfg.autoTrim) {
            const bounds = findOpaqueBounds(imgData, 14);
            if (bounds && (bounds.width < workW || bounds.height < workH)) {
              sx = bounds.minX;
              sy = bounds.minY;
              sw = bounds.width;
              sh = bounds.height;
              trimmed = true;
            }
          }

          const pad = Math.max(0, parseFiniteInt(cfg.pad, 2));
          const longest = Math.max(sw, sh);
          const outScale = longest > cfg.maxDim ? (cfg.maxDim / longest) : 1;
          const drawW = Math.max(1, Math.round(sw * outScale));
          const drawH = Math.max(1, Math.round(sh * outScale));
          const outW = drawW + pad * 2;
          const outH = drawH + pad * 2;

          const outCanvas = document.createElement('canvas');
          outCanvas.width = outW;
          outCanvas.height = outH;
          const octx = outCanvas.getContext('2d');
          octx.clearRect(0, 0, outW, outH);
          octx.drawImage(workCanvas, sx, sy, sw, sh, pad, pad, drawW, drawH);

          let outUrl = '';
          if (cfg.preferPng) {
            outUrl = outCanvas.toDataURL('image/png');
          } else {
            outUrl = outCanvas.toDataURL('image/webp', 0.92);
            if (!outUrl || !outUrl.startsWith('data:image/webp')) {
              outUrl = outCanvas.toDataURL('image/png');
            }
          }
          resolve({ dataUrl: outUrl, width: outW, height: outH, trimmed, bgRemoved, isAnimated: false });
        } catch (e) {
          resolve({ dataUrl, width: 0, height: 0, trimmed: false, bgRemoved: false, isAnimated: false });
        }
      };
      img.onerror = () => resolve({ dataUrl, width: 0, height: 0, trimmed: false, bgRemoved: false, isAnimated: false });
      img.src = dataUrl;
    });
  }

  // Pre-bake dimming scrim directly into the wallpaper bitmap once (1 opaque texture instead of 2 full-screen composited layers)
  function syncPrebakedWallpaper(wpUrl, overlayRgb, overlayAlpha) {
    const shell = document.querySelector('.agy-shell');
    if (shell) shell.style.removeProperty('--agy-wp-layers');
    if (!wpUrl) {
      window.__AGY_LAST_WP_KEY__ = null;
      return;
    }
    const key = `wp|${wpUrl}|${overlayRgb}|${overlayAlpha.toFixed(3)}`;
    window.__AGY_WP_BAKED__ = window.__AGY_WP_BAKED__ || {};
    const applyBaked = (blobUrl) => {
      const s = document.querySelector('.agy-shell');
      if (s) s.style.setProperty('--agy-wp-layers', `url("${blobUrl}")`);
    };
    if (window.__AGY_WP_BAKED__[key]) {
      window.__AGY_LAST_WP_KEY__ = key;
      applyBaked(window.__AGY_WP_BAKED__[key]);
      return;
    }
    window.__AGY_LAST_WP_KEY__ = key;
    const img = new Image();
    if (/^https?:\/\//i.test(wpUrl)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      try {
        const natW = img.naturalWidth || 1920;
        const natH = img.naturalHeight || 1080;
        const maxW = 1920;
        const scale = natW > maxW ? maxW / natW : 1;
        const w = Math.max(1, Math.round(natW * scale));
        const h = Math.max(1, Math.round(natH * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        if (overlayAlpha > 0.001) {
          ctx.fillStyle = `rgba(${overlayRgb}, ${overlayAlpha})`;
          ctx.fillRect(0, 0, w, h);
        }
        canvas.toBlob((blob) => {
          if (!blob) return;
          const blobUrl = URL.createObjectURL(blob);
          window.__AGY_WP_BAKED__[key] = blobUrl;
          if (window.__AGY_LAST_WP_KEY__ === key) {
            applyBaked(blobUrl);
          }
        }, 'image/webp', 0.9);
      } catch (e) {
        // Cross-origin image without CORS headers: keep CSS linear-gradient + url fallback
      }
    };
    img.src = wpUrl;
  }

  // Pre-bake L-shaped header/sidebar glass blur once per theme/dimming change to avoid per-frame GPU backdrop readback
  function syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, tintBg, blurStr) {
    const shell = document.querySelector('.agy-shell');
    if (!wpUrl) {
      window.__AGY_LAST_GLASS__ = null;
      if (shell) shell.style.removeProperty('--agy-l-glass-bg');
      return;
    }
    const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${overlayRgb}|${overlayAlpha.toFixed(3)}|${tintBg}|${blurStr}`;
    window.__AGY_BLUR_CACHE__ = window.__AGY_BLUR_CACHE__ || {};
    const cached = window.__AGY_BLUR_CACHE__[key];
    if (cached) {
      window.__AGY_LAST_GLASS__ = { key, url: cached };
      if (shell) shell.style.setProperty('--agy-l-glass-bg', 'url("' + cached + '")');
      return;
    }
    window.__AGY_LAST_GLASS__ = { key, url: null };
    const img = new Image();
    img.onload = () => {
      try {
        const w = 640;
        const h = Math.max(180, Math.round((img.naturalHeight || 1440) * (w / (img.naturalWidth || 2560))));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const pxMatch = String(blurStr !== undefined ? blurStr : '3px').match(/(\d+(?:\.\d+)?)/);
        const scaledBlur = Math.max(0, Math.min(16, Math.round((pxMatch ? parseFloat(pxMatch[1]) : 3) * 0.75)));
        ctx.filter = scaledBlur > 0 ? `blur(${scaledBlur}px)` : 'none';
        ctx.drawImage(img, -12, -12, w + 24, h + 24);
        ctx.filter = 'none';
        ctx.fillStyle = `rgba(${overlayRgb}, ${overlayAlpha})`;
        ctx.fillRect(0, 0, w, h);
        if (tintBg) {
          ctx.fillStyle = tintBg;
          ctx.fillRect(0, 0, w, h);
        }
        const baked = canvas.toDataURL('image/webp', 0.85);
        window.__AGY_BLUR_CACHE__[key] = baked;
        if (window.__AGY_LAST_GLASS__ && window.__AGY_LAST_GLASS__.key === key) {
          window.__AGY_LAST_GLASS__.url = baked;
          const curShell = document.querySelector('.agy-shell');
          if (curShell) curShell.style.setProperty('--agy-l-glass-bg', 'url("' + baked + '")');
        }
      } catch (e) {}
    };
    img.src = wpUrl;
  }

  function applyTheme(overrides = {}) {
    const st = { ...getState(), ...overrides };
    try {
      localStorage.setItem(STORAGE_THEME, st.themeName);
      localStorage.setItem(STORAGE_BUBBLE, st.bubbleName);
      localStorage.setItem(STORAGE_INPUT, st.inputStyle);
      localStorage.setItem(STORAGE_DIMMING, String(st.dimming));
      localStorage.setItem(STORAGE_WP_ENABLED, String(st.wpEnabled));
      if (overrides.customWp !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_WP, overrides.customWp);
      }
      if (overrides.wpPosition !== undefined) {
        localStorage.setItem(STORAGE_WP_POS, overrides.wpPosition);
      }
      if (overrides.userAvatar !== undefined) {
        localStorage.setItem(STORAGE_USER_AVATAR, overrides.userAvatar);
      }
      if (overrides.agentAvatar !== undefined) {
        localStorage.setItem(STORAGE_AGENT_AVATAR, overrides.agentAvatar);
      }
      if (overrides.glassBlur !== undefined) {
        localStorage.setItem(STORAGE_GLASS_BLUR, String(overrides.glassBlur));
      }
      if (overrides.avatarSize !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_SIZE, String(overrides.avatarSize));
      }
      if (overrides.avatarRadius !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_RADIUS, String(overrides.avatarRadius));
      }
      if (overrides.customBubble !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_BUBBLE, JSON.stringify(overrides.customBubble || {}));
      }
      if (overrides.customComposer !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_COMPOSER, JSON.stringify(overrides.customComposer || {}));
      }
      if (overrides.customPalette !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_PALETTE, JSON.stringify(overrides.customPalette || {}));
      }
      if (overrides.customPresets !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_PRESETS, JSON.stringify(overrides.customPresets || {}));
      }
      if (overrides.petConfig !== undefined) {
        localStorage.setItem(STORAGE_PET_CONFIG, JSON.stringify(overrides.petConfig || DEFAULT_PET_CONFIG));
      }
      if (overrides.roofPetConfig !== undefined) {
        localStorage.setItem(STORAGE_ROOF_PET, JSON.stringify(overrides.roofPetConfig || DEFAULT_ROOF_PET_CONFIG));
      }
    } catch (e) {}

    const overrideKeys = Object.keys(overrides);
    const isDebouncedOnly = overrideKeys.length > 0 && overrideKeys.every(k => ['dimming', 'glassBlur', 'avatarSize', 'avatarRadius', 'customBubble', 'customComposer', 'customPalette', 'petConfig', 'roofPetConfig'].includes(k));
    scheduleSaveThemeConfig(st, !isDebouncedOnly);

    if (overrideKeys.length > 0 && overrideKeys.every(k => k === 'petConfig' || k === 'roofPetConfig') && document.getElementById('antigravity-custom-theme-active')) {
      syncChatPet(st);
      syncRoofPet(st);
      return;
    }

    const allThemes = getAllThemes(st);
    const baseMainTheme = allThemes[st.themeName] || allThemes[DEFAULT_THEME_KEY];
    const mainTheme = (st.customPalette && st.customPalette.enabled)
      ? buildThemeFromPalette(baseMainTheme, st.customPalette)
      : baseMainTheme;
    const baseBubbleTheme = allThemes[st.bubbleName] || mainTheme;
    const cb = (st.customBubble && st.customBubble.enabled) ? st.customBubble : null;
    const bubbleTheme = cb ? {
      ...baseBubbleTheme,
      bg: cb.bgColor2
        ? `linear-gradient(145deg, ${rgbaHex(cb.bgColor || '#241822', (cb.opacity ?? 90) / 100)} 0%, ${rgbaHex(cb.bgColor2, Math.min(1, ((cb.opacity ?? 90) + 6) / 100))} 100%)`
        : rgbaHex(cb.bgColor || '#241822', (cb.opacity ?? 90) / 100),
      frameBg: cb.borderColor
        ? `linear-gradient(135deg, ${rgbaHex(cb.borderColor, 0.85)} 0%, ${rgbaHex(cb.borderColor, 0.45)} 100%)`
        : baseBubbleTheme.frameBg,
      textColor: cb.textColor || baseBubbleTheme.textColor || '#faf5ff',
      innerBorder: `1px solid ${rgbaHex(cb.borderColor || mainTheme.primary, 0.22)}`,
      sticker: cb.sticker === 'none' ? '' : (cb.sticker ? resolveAssetRef(cb.sticker) : baseBubbleTheme.sticker),
      isOrnament: cb.sticker && cb.sticker !== 'none' ? false : baseBubbleTheme.isOrnament,
      stickerW: cb.sticker && cb.sticker !== 'none' ? 38 : (baseBubbleTheme.stickerW || 0),
      stickerH: cb.sticker && cb.sticker !== 'none' ? 38 : (baseBubbleTheme.stickerH || 0),
      stickerTop: cb.sticker && cb.sticker !== 'none' ? -24 : (baseBubbleTheme.stickerTop || 0),
      stickerRight: cb.sticker && cb.sticker !== 'none' ? 12 : (baseBubbleTheme.stickerRight || 0),
      __radius: parseFiniteInt(cb.radius, 14),
      __borderWidth: Number.isFinite(Number(cb.borderWidth)) ? Math.max(0, Math.min(3, Number(cb.borderWidth))) : 1.2
    } : {
      ...baseBubbleTheme,
      sticker: resolveAssetRef(baseBubbleTheme.sticker || ''),
      __radius: baseBubbleTheme.isScroll ? 6 : 14,
      __borderWidth: 1.2
    };
    const rawWpUrl = st.customWp || mainTheme.wallpaper || '';
    const wpUrl = resolveAssetRef(rawWpUrl);

    const oldLegacy = document.getElementById('antigravity-ho-ly-chibi-theme');
    if (oldLegacy) oldLegacy.remove();

    const styleRoot = document.head || document.documentElement;
    if (!styleRoot) return;
    let styleEl = document.getElementById('antigravity-custom-theme-active');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'antigravity-custom-theme-active';
      styleRoot.appendChild(styleEl);
    }

    const rawOverlayAlpha = mainTheme.clearBackdrop
      ? Math.min(0.92, Math.max(0.0, ((st.dimming - 10) / 82) * 0.85))
      : Math.min(0.92, Math.max(0.12, (st.dimming / 100) * 0.78));
    const overlayAlpha = mainTheme.isLight ? Math.min(0.65, rawOverlayAlpha * 0.46) : rawOverlayAlpha;
    const overlayRgb = mainTheme.overlayRgb || '10, 7, 6';
    const bgPosition = st.wpPosition || mainTheme.bgPosition || 'center center';
    const secondaryGlowStop = mainTheme.secondaryGlow
      ? `, radial-gradient(circle at 22% 72%, ${mainTheme.secondaryGlow} 0%, transparent 55%)`
      : '';

    let bgLayers = '';
    if (wpUrl) {
      const safeWp = safeCssUrl(wpUrl);
      bgLayers = mainTheme.clearBackdrop
        ? `linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), url("${safeWp}")`
        : `radial-gradient(circle at 75% 40%, ${mainTheme.glow} 0%, transparent 65%)${secondaryGlowStop}, linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha * 0.85}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), url("${safeWp}")`;
    } else {
      bgLayers = mainTheme.pureBg || `radial-gradient(circle at 75% 30%, ${mainTheme.glow} 0%, transparent 60%), linear-gradient(160deg, rgba(${overlayRgb}, 0.96) 0%, #070910 100%)`;
    }

    const wpCss = st.wpEnabled ? `
      .agy-shell {
        position: relative !important;
        isolation: isolate !important;
        --agy-wp-layers: ${bgLayers};
        background-image: var(--agy-wp-layers) !important;
        background-size: cover !important;
        background-position: ${bgPosition} !important;
        background-repeat: no-repeat !important;
        image-rendering: auto !important;
      }
      .agy-shell > div:first-of-type {
        position: relative !important;
        z-index: 3 !important;
      }
      .agy-shell > div:not(:first-of-type) {
        position: relative !important;
        z-index: 2 !important;
      }
      .agy-sheet,
      .agy-inset-shell,
      .browser-hole-opaque,
      [data-main-content-body="true"],
      [data-side-panel-body="true"],
      [class*="agy-inset-shell"],
      [class*="--shell-canvas"],
      .agy-shell div.absolute.bottom-0.pointer-events-none,
      .agy-shell [class*="z-50"] .pointer-events-none.right-full,
      .agy-shell .bg-background:not(.settings-modal-container):not(.settings-modal-container *):not(#agy-custom-theme-modal-backdrop *) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      /* Browser split-pane hole cutout: keep wallpaper & L-glass visible outside [data-browser-hole] without covering live BrowserView or UI */
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"]::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-image: var(--agy-wp-layers);
        background-size: cover;
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        clip-path: var(--agy-hole-clip, none);
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] > :not([data-has-browser-hole="true"]):not([data-browser-hole]:not([data-browser-hole="false"])):not(.settings-modal-container),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] .browser-hole-opaque:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-pane-id]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-tiling-pane]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-main-content-header]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-side-panel-strip]:not([data-has-browser-hole="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] :is([data-main-content-body], [data-side-panel-body]):not([data-has-browser-hole="true"]) {
        box-shadow: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-split-sash] {
        background: ${mainTheme.borderColor || 'rgba(56, 189, 248, 0.14)'} !important;
        background-image: none !important;
      }
    ` : `
      .agy-shell {
        background: #111113 !important;
      }
    `;

    const defaultCornerSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M2 20 L2 6 Q2 2 6 2 L20 2' stroke='%23fbbf24' stroke-width='1.5' fill='none' opacity='0.65'/%3E%3Ccircle cx='6' cy='6' r='2' fill='%23fbbf24' opacity='0.75'/%3E%3C/svg%3E";
    const cornerFiligreeUrl = bubbleTheme.cornerSvg || defaultCornerSvg;

    const bubbleStickerCss = bubbleTheme.sticker ? (bubbleTheme.isOrnament ? `
      .group\\/user-input-step {
        padding-top: 18px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    ` : `
      .group\\/user-input-step {
        padding-top: ${Math.max(36, Math.abs(bubbleTheme.stickerTop) + 8)}px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    `) : `
      .agy-user-bubble-frame::before { display: none !important; }
    `;

    const cc = (st.customComposer && st.customComposer.enabled) ? st.customComposer : null;
    const showInputSticker = (cc && cc.showSticker !== undefined)
      ? Boolean(cc.showSticker && bubbleTheme.sticker)
      : (st.inputStyle !== 'minimal' && bubbleTheme.sticker);
    const inputStickerCss = showInputSticker ? (bubbleTheme.isOrnament ? `
      .surface-composer {
        margin-top: 16px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 8}px;
        height: ${bubbleTheme.stickerH + 2}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after {
        content: "";
        position: absolute;
        bottom: 3px;
        left: 4px;
        width: 16px;
        height: 16px;
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        transform: rotate(180deg);
        z-index: 25;
        pointer-events: none;
        opacity: 0.78;
      }
    ` : `
      .surface-composer {
        margin-top: 28px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop - 4}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 6}px;
        height: ${bubbleTheme.stickerH + 6}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after { display: none !important; }
    `) : `
      .surface-composer::before,
      .surface-composer::after { display: none !important; }
    `;

    const defaultInputCardBg =
      st.inputStyle === 'glass'
        ? (bubbleTheme.inputGlassBg || 'rgba(20, 15, 13, 0.52)')
        : st.inputStyle === 'double_gold'
        ? 'linear-gradient(145deg, rgba(44, 28, 20, 0.90) 0%, rgba(24, 15, 12, 0.92) 100%)'
        : (bubbleTheme.inputCardBg || 'rgba(28, 19, 16, 0.88)');

    const inputCardBg = cc
      ? rgbaHex(cc.bgColor || cssColorToHex(mainTheme.aiCardBg, '#16101a'), (cc.opacity ?? 88) / 100)
      : defaultInputCardBg;

    const composerBorderHex = cc ? (cc.syncBorder !== false ? mainTheme.primary : (cc.borderColor || mainTheme.primary)) : null;
    const inputOuterBorder = cc
      ? (cc.doubleBorder === false
          ? rgbaHex(composerBorderHex, 0.45)
          : `linear-gradient(135deg, ${rgbaHex(composerBorderHex, 0.84)} 0%, ${rgbaHex(mainTheme.secondary || composerBorderHex, 0.55)} 100%)`)
      : (st.inputStyle === 'double_gold'
          ? 'linear-gradient(135deg, #f59e0b 0%, rgba(217, 119, 6, 0.35) 50%, #fbbf24 100%)'
          : bubbleTheme.frameBg);
    const composerRadius = cc ? Math.max(8, Math.min(24, parseFiniteInt(cc.radius, 16))) : 16;
    const composerPadding = cc && cc.doubleBorder === false ? '1px' : '1.5px';

    const sidebarBg = mainTheme.sidebarBg || 'rgba(14, 10, 8, 0.68)';
    const sidebarHoverBg = mainTheme.sidebarHoverBg || 'rgba(255, 255, 255, 0.08)';
    const btnBg = mainTheme.btnBg || 'rgba(48, 30, 22, 0.62)';
    const modalBg = mainTheme.modalBg || 'rgba(14, 12, 12, 0.96)';
    const innerBubbleBorder = bubbleTheme.isScroll
      ? '2px solid #78350f'
      : (bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.06)');

    const isLight = Boolean(mainTheme.isLight);
    const uiInk = mainTheme.uiTextColor || (isLight ? '#0f172a' : 'rgba(248, 250, 252, 0.96)');
    const uiMutedInk = mainTheme.uiMutedColor || (isLight ? '#334155' : 'rgba(203, 213, 225, 0.88)');
    const uiLinkColor = isLight ? (mainTheme.secondary || '#2a6b54') : (mainTheme.secondary || '#7dd3fc');
    const uiShadow = isLight ? 'none' : '0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.68)';

    const adaptiveTokenCss = !isLight ? `
      :root,
      body.theme-light,
      .agy-shell {
        color-scheme: dark !important;
        --foreground: ${uiInk} !important;
        --secondary-foreground: ${uiMutedInk} !important;
        --muted-foreground: rgba(203, 213, 225, 0.78) !important;
        --placeholder: rgba(203, 213, 225, 0.56) !important;
        --link: ${uiLinkColor} !important;
        --code-foreground: #f8e4c1 !important;
        --background: rgb(${overlayRgb}) !important;
        --content: rgba(${overlayRgb}, 0.86) !important;
        --shell: rgb(${overlayRgb}) !important;
        --sidebar: rgba(${overlayRgb}, 0.92) !important;
        --sidebar-secondary: rgba(255, 255, 255, 0.10) !important;
        --sidebar-muted: rgba(255, 255, 255, 0.06) !important;
        --secondary: rgba(255, 255, 255, 0.08) !important;
        --muted: rgba(255, 255, 255, 0.05) !important;
        --card: ${modalBg} !important;
        --card-border: rgba(255, 255, 255, 0.12) !important;
        --border: rgba(255, 255, 255, 0.11) !important;
        --glass: rgba(${overlayRgb}, 0.84) !important;
        --glass-border: rgba(255, 255, 255, 0.12) !important;
        --glass-highlight: rgba(255, 255, 255, 0.12) !important;
        --onyx-frame: rgba(${overlayRgb}, 0.88) !important;
        --onyx-well: rgba(255, 255, 255, 0.07) !important;
        --onyx-raised: rgba(20, 30, 52, 0.94) !important;
        --onyx-selected: ${sidebarHoverBg} !important;
        --onyx-key: rgba(255, 255, 255, 0.10) !important;
        --editor-code-block-background: rgba(${overlayRgb}, 0.62) !important;
      }
      body.theme-light,
      .agy-shell {
        color: ${uiInk} !important;
      }
    ` : `
      :root,
      body.theme-dark,
      body.theme-light,
      .agy-shell {
        color-scheme: light !important;
        --foreground: ${uiInk} !important;
        --secondary-foreground: ${uiMutedInk} !important;
        --muted-foreground: rgba(24, 44, 34, 0.90) !important;
        --placeholder: rgba(32, 54, 42, 0.78) !important;
        --link: ${uiLinkColor} !important;
        --code-foreground: #1b4430 !important;
        --background: rgb(${overlayRgb}) !important;
        --content: rgba(${overlayRgb}, 0.86) !important;
        --shell: rgb(${overlayRgb}) !important;
        --sidebar: rgba(${overlayRgb}, 0.88) !important;
        --sidebar-secondary: rgba(24, 38, 30, 0.08) !important;
        --sidebar-muted: rgba(24, 38, 30, 0.05) !important;
        --secondary: rgba(24, 38, 30, 0.06) !important;
        --muted: rgba(24, 38, 30, 0.04) !important;
        --card: ${modalBg} !important;
        --card-border: rgba(24, 38, 30, 0.14) !important;
        --border: rgba(24, 38, 30, 0.13) !important;
        --glass: rgba(255, 255, 255, 0.82) !important;
        --glass-border: rgba(24, 38, 30, 0.12) !important;
        --glass-highlight: rgba(255, 255, 255, 0.70) !important;
        --onyx-frame: rgba(${overlayRgb}, 0.90) !important;
        --onyx-well: rgba(24, 38, 30, 0.065) !important;
        --onyx-raised: rgba(255, 255, 255, 0.94) !important;
        --onyx-selected: ${sidebarHoverBg} !important;
        --onyx-key: rgba(255, 255, 255, 0.78) !important;
        --editor-code-block-background: rgba(${overlayRgb}, 0.78) !important;
      }
      body.theme-dark,
      body.theme-light,
      .agy-shell {
        color: ${uiInk} !important;
      }
    `;
    const pillTone = (cc && cc.pillTone) || 'auto';
    const pillBg = pillTone === 'light'
      ? 'rgba(255, 255, 255, 0.86)'
      : pillTone === 'dark'
      ? 'rgba(12, 14, 24, 0.84)'
      : pillTone === 'accent'
      ? rgbaHex(mainTheme.primary, 0.24)
      : (mainTheme.pillBg || (isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(6, 11, 24, 0.78)'));
    const pillHoverBg = pillTone === 'light'
      ? 'rgba(255, 255, 255, 0.96)'
      : pillTone === 'dark'
      ? 'rgba(22, 26, 42, 0.94)'
      : pillTone === 'accent'
      ? rgbaHex(mainTheme.primary, 0.38)
      : (mainTheme.pillHoverBg || (isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(10, 18, 38, 0.92)'));
    const pillText = pillTone === 'light'
      ? '#0f172a'
      : pillTone === 'dark'
      ? '#f8fafc'
      : (mainTheme.pillTextColor || (isLight ? '#0f172a' : '#f8fafc'));
    const pillBorder = pillTone === 'accent'
      ? rgbaHex(mainTheme.primary, 0.55)
      : (mainTheme.pillBorder || (isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.16)'));
    const preCodeBg = isLight ? `rgba(${overlayRgb}, 0.72)` : `rgba(${overlayRgb}, 0.56)`;

    const effectiveUserAvatar = resolveAssetRef(st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || ''));
    const effectiveAgentAvatar = resolveAssetRef(st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || ''));
    const avSize = Math.min(52, Math.max(22, Number(st.avatarSize) || 32));
    const avAgentSize = Math.max(22, avSize - 2);
    const avRadius = Math.min(50, Math.max(0, Number.isFinite(Number(st.avatarRadius)) ? Number(st.avatarRadius) : 50));

    const avatarCss = `
      ${effectiveUserAvatar ? `
      .agy-shell [data-testid="user-message"] {
        position: relative !important;
        padding-right: ${avSize + 10}px !important;
      }
      .agy-shell [data-testid="user-message"]::after {
        content: "";
        position: absolute;
        right: 0;
        bottom: 6px;
        width: ${avSize}px;
        height: ${avSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveUserAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.primary};
        pointer-events: none;
      }
      ` : ''}
      ${effectiveAgentAvatar ? `
      .agy-shell [data-testid="agent-response"] {
        position: relative !important;
        padding-left: ${avAgentSize + 22}px !important;
        min-height: ${avAgentSize + 20}px !important;
      }
      .agy-shell [data-testid="agent-response"]::before {
        content: "";
        position: absolute;
        top: 12px;
        left: 12px;
        width: ${avAgentSize}px;
        height: ${avAgentSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveAgentAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.secondary || mainTheme.primary};
        pointer-events: none;
      }
      ` : ''}
    `;

    const sidebarEnhanceCss = (mainTheme.sidebarEnhanceText || isLight || !isLight) ? `
      .agy-shell .bg-sidebar a,
      .agy-shell .bg-sidebar span,
      .agy-shell .bg-sidebar button {
        color: ${uiInk};
        ${isLight ? 'font-weight: 500;' : ''}
        text-shadow: ${isLight ? '0 1px 2px rgba(255, 255, 255, 0.55)' : '0 1px 3px rgba(0, 0, 0, 0.88)'};
      }
      .agy-shell .bg-sidebar svg {
        color: ${isLight ? uiInk : uiMutedInk};
      }
      .agy-shell .bg-sidebar .text-muted-foreground,
      .agy-shell .bg-sidebar .text-secondary-foreground,
      .agy-shell .bg-sidebar [data-testid="section-header"] span {
        color: ${uiMutedInk} !important;
        ${isLight ? 'opacity: 0.92 !important;' : ''}
      }
    ` : '';

    const aiCardCss = mainTheme.aiCardBg ? `
      /* Translucent reading card for AI responses (zero live backdrop-filter for max 120fps scroll) */
      .agy-shell [data-testid="agent-response"] {
        background: ${mainTheme.aiCardBg} !important;
        color: ${uiInk} !important;
        backdrop-filter: none !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.1)')} !important;
        border-radius: 14px !important;
        padding: 12px 16px !important;
        box-shadow: none !important;
        box-sizing: border-box !important;
        overflow-x: clip !important;
        overflow-y: visible !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-bleed,
      .agy-shell [data-testid="agent-response"] .md-table-host {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        margin-inline: 0 !important;
        left: auto !important;
        right: auto !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-scroll {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-bottom: 2px !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-frame {
        width: fit-content !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-math-display, .katex-display) {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-bottom: 4px !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :not(.md-math-display):not(.katex-display) > .katex {
        display: inline-block !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        vertical-align: middle !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar {
        height: 8px !important;
        display: block !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-track {
        background: ${isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb {
        background: ${isLight ? 'rgba(15, 23, 42, 0.34)' : 'rgba(148, 163, 184, 0.48)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb:hover {
        background: ${isLight ? 'rgba(15, 23, 42, 0.54)' : 'rgba(148, 163, 184, 0.72)'} !important;
      }
      .agy-shell [data-testid="agent-response"] table {
        width: 100% !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        table-layout: auto !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(th, td) {
        max-width: none !important;
        white-space: normal !important;
        word-break: normal !important;
        overflow-wrap: break-word !important;
        padding: 8px 12px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(td, th) .inline-pill-wrap {
        min-width: 0 !important;
      }
      .agy-shell [data-main-content-body="true"],
      .agy-shell [data-testid="agent-response"] :is(p, li, td, th, blockquote) {
        color: ${uiInk};
        ${isLight ? 'font-weight: 460;' : ''}
      }
      .agy-shell [data-testid="agent-response"] :is(h1, h2, h3, h4, strong, b) {
        color: ${uiInk};
        font-weight: 620;
      }
      .agy-shell [data-testid="agent-response"] a {
        color: ${uiLinkColor};
        font-weight: 500;
      }
      .agy-shell [data-testid="agent-response"] :is([data-testid="worked-for-collapsible"], [data-testid="tool-group-collapsible"], [data-testid="subagent-group-collapsible"], [data-testid="step-plan-chip"]),
      .agy-shell [data-testid="agent-response"] :is([data-testid="worked-for-collapsible"], [data-testid="tool-group-collapsible"], [data-testid="subagent-group-collapsible"], [data-testid="step-plan-chip"]) :is(span, svg, .text-muted-foreground, .animate-shimmer-text, .shimmer-text-content) {
        color: ${isLight ? '#0d1d15' : '#e6eef8'} !important;
        font-weight: 520 !important;
        opacity: 1 !important;
      }
      .agy-shell [data-testid="agent-response"] + fieldset .flex.flex-wrap.items-center {
        display: inline-flex !important;
        width: fit-content !important;
        background: ${isLight ? 'rgba(250, 252, 248, 0.80)' : 'rgba(10, 16, 30, 0.78)'} !important;
        border: 1px solid ${isLight ? 'rgba(20, 42, 30, 0.20)' : 'rgba(255, 255, 255, 0.16)'} !important;
        border-radius: 9999px !important;
        padding: 3px 10px 3px 6px !important;
        margin-top: 6px !important;
        margin-left: 0 !important;
        box-shadow: ${isLight ? '0 2px 10px rgba(16, 34, 24, 0.14)' : '0 2px 10px rgba(0, 0, 0, 0.36)'} !important;
      }
      .agy-shell [data-testid="agent-response"] + fieldset :is(button, svg, span, .text-muted-foreground) {
        color: ${isLight ? '#0a1811' : '#f1f5f9'} !important;
        opacity: 1 !important;
        font-weight: 540 !important;
      }
      .agy-shell [data-testid="agent-response"] + fieldset svg {
        stroke-width: 2.1 !important;
      }
      .agy-shell [data-testid="agent-response"] + fieldset button:hover {
        background: ${isLight ? 'rgba(34, 72, 50, 0.14)' : 'rgba(255, 255, 255, 0.14)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="user-message"] button:is([aria-label="Copy"], [data-testid="revert-button"]) {
        background: ${isLight ? 'rgba(250, 252, 248, 0.82)' : 'rgba(10, 16, 30, 0.78)'} !important;
        border: 1px solid ${isLight ? 'rgba(20, 42, 30, 0.20)' : 'rgba(255, 255, 255, 0.16)'} !important;
        border-radius: 9999px !important;
        padding: 4px !important;
        color: ${isLight ? '#0a1811' : '#f1f5f9'} !important;
      }
      .agy-shell [data-testid="user-message"] button:is([aria-label="Copy"], [data-testid="revert-button"]) svg {
        color: ${isLight ? '#0a1811' : '#f1f5f9'} !important;
        opacity: 1 !important;
        stroke-width: 2.1 !important;
      }
      .agy-shell [data-testid="user-message"] .text-muted-foreground {
        color: ${isLight ? '#0a1811' : '#e2e8f0'} !important;
        font-weight: 540 !important;
        text-shadow: ${isLight ? '0 1px 4px rgba(255, 255, 255, 0.92)' : '0 1px 4px rgba(0, 0, 0, 0.85)'};
      }
      ${!isLight ? `
      .agy-shell [data-testid="agent-response"] :not(pre) > code {
        color: #f8e4c1;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.10);
        border-radius: 5px;
        padding: 1px 5px;
      }
      ` : `
      .agy-shell [data-testid="agent-response"] :not(pre) > code {
        color: #264d3a;
        background: rgba(42, 78, 56, 0.09);
        border: 1px solid rgba(42, 78, 56, 0.15);
        border-radius: 5px;
        padding: 1px 5px;
      }
      `}
      .agy-shell [data-main-content-body="true"] h1,
      .agy-shell [data-main-content-body="true"] h2 {
        text-shadow: none;
      }
    ` : '';

    if (st.wpEnabled && wpUrl && mainTheme.clearBackdrop) {
      syncPrebakedWallpaper(wpUrl, overlayRgb, overlayAlpha);
    } else {
      window.__AGY_LAST_WP_KEY__ = null;
      const curShell = document.querySelector('.agy-shell');
      if (curShell) curShell.style.removeProperty('--agy-wp-layers');
    }

    const useUnifiedGlass = Boolean(st.wpEnabled && wpUrl && mainTheme.unifiedGlass);
    if (useUnifiedGlass && typeof syncShellMetrics === 'function') {
      syncShellMetrics();
    }
    if (useUnifiedGlass) {
      const effectiveBlur = Number.isFinite(st.glassBlur) ? `${st.glassBlur}px` : (mainTheme.headerBlur || '3px');
      syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, mainTheme.headerBg || '', effectiveBlur);
    } else {
      syncPrebakedGlass(null);
    }

    const sidePanelCss = st.wpEnabled ? `
      /* Frosted pre-baked glass + dark/light reading scrim for right-side Artifact / Text / Diff split panels */
      ${useUnifiedGlass ? `
      .agy-shell[data-agy-side-glass="1"]::before {
        clip-path: polygon(
          evenodd,
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%,
          0 0,
          var(--agy-side-l, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-t, 75px)
        ) !important;
      }
      ` : ''}
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not([data-browser-hole="true"]) {
        background: ${mainTheme.aiCardBg || `rgba(${overlayRgb}, 0.72)`} !important;
        ${isLight ? `color: ${uiInk} !important;` : ''}
        backdrop-filter: none !important;
        border-left: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
      }
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not([data-browser-hole="true"]) pre {
        background: ${preCodeBg} !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        border-radius: 10px !important;
      }
      .agy-shell [data-side-panel-body="true"] :is(h1, h2, h3, h4) {
        ${isLight ? `color: ${uiInk} !important;` : ''}
        text-shadow: ${isLight ? 'none' : '0 1px 6px rgba(0, 0, 0, 0.85)'};
      }
    ` : '';

    const headerCss = mainTheme.headerBg ? `
      /* Frosted top titlebar & seamless L-shaped unified glass (zero live backdrop-filter) */
      ${useUnifiedGlass ? `
      .agy-shell {
        position: relative !important;
      }
      .agy-shell > div:first-of-type {
        position: relative !important;
        z-index: 3 !important;
      }
      .agy-shell > div:not(:first-of-type) {
        position: relative !important;
        z-index: 2 !important;
      }
      .agy-shell::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        background-color: ${mainTheme.headerBg};
        background-image: var(--agy-l-glass-bg, none);
        background-size: cover;
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        backdrop-filter: none !important;
        will-change: transform;
        clip-path: polygon(
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%
        );
      }
      .agy-shell [class*="@container/titlebar"] {
        background: transparent !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.10)'} !important;
      }
      ` : `
      .agy-shell [class*="@container/titlebar"] {
        background: ${mainTheme.headerBg} !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.15)'} !important;
      }
      `}
      .agy-shell [class*="@container/titlebar"] button,
      .agy-shell [class*="@container/titlebar"] svg,
      .agy-shell [class*="@container/titlebar"] [data-testid="breadcrumb-segment"],
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button,
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] span {
        color: ${uiInk} !important;
        text-shadow: ${uiShadow};
      }
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button.border {
        background: ${isLight ? 'rgba(255, 255, 255, 0.56)' : 'rgba(6, 11, 24, 0.36)'} !important;
        border-color: ${pillBorder} !important;
      }
    ` : '';

    const sidebarOuterCss = useUnifiedGlass ? `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: transparent !important;
        backdrop-filter: none !important;
      }
    ` : `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: ${sidebarBg} !important;
        backdrop-filter: none !important;
      }
    `;

    styleEl.textContent = `
      ${adaptiveTokenCss}
      ${wpCss}

      /* Translucent themed glass sidebar (unified via ::before when unifiedGlass is active) */
      ${sidebarOuterCss}
      .agy-shell .bg-sidebar:not(.surface-opaque) .bg-sidebar:not(.surface-opaque),
      .agy-shell [data-sidebar="true"] .bg-sidebar:not(.surface-opaque),
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/headerbtn"],
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/section-header"] {
        background: transparent !important;
        backdrop-filter: none !important;
      }
      /* Keep floating menubar dropdowns & opaque popovers readable (never inherit transparent sidebar bg) */
      .agy-shell .surface-opaque.bg-sidebar,
      .agy-shell .surface-opaque.border-menu-border {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, ${isLight ? '0.18' : '0.65'}) !important;
        backdrop-filter: none !important;
      }
      /* Preserve virtual list positioning; hide sticky headers only while scrolled */
      .agy-shell .bg-sidebar .agy-scrolled > .w-full.relative > .bg-sidebar[style*="position: sticky"] {
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 0.14s ease !important;
      }
      .agy-shell .bg-sidebar [class*="group/headerbtn"]:hover,
      .agy-shell .bg-sidebar a:hover {
        background: ${sidebarHoverBg} !important;
      }
      ${sidebarEnhanceCss}
      ${aiCardCss}
      ${sidePanelCss}
      ${avatarCss}
      ${headerCss}

      /* "+ New Conversation" button glow */
      .agy-button-custom.border.border-border {
        background: ${btnBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: none !important;
      }

      /* User Chat Bubble Double-Border Frame & Ornament */
      .agy-user-bubble-frame {
        background: ${bubbleTheme.frameBg} !important;
        border-radius: ${bubbleTheme.__radius}px !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.32) !important;
        position: relative !important;
        overflow: visible !important;
        padding: ${bubbleTheme.__borderWidth}px !important;
      }

      .agy-user-bubble-frame::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        height: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        opacity: ${bubbleTheme.__borderWidth === 0 ? '0' : (bubbleTheme.isOrnament ? '0.85' : '0.65')};
      }

      .agy-user-bubble {
        background: ${bubbleTheme.bg} !important;
        border-radius: ${Math.max(2, bubbleTheme.__radius - 1)}px !important;
        padding: 8px 16px !important;
        color: ${bubbleTheme.textColor} !important;
        border: ${bubbleTheme.__borderWidth === 0 ? 'none' : innerBubbleBorder} !important;
        overflow: visible !important;
        font-weight: 450 !important;
      }

      .agy-user-bubble * {
        color: ${bubbleTheme.textColor} !important;
      }

      /* Double-Border Input Composer */
      .surface-composer {
        background: ${inputOuterBorder} !important;
        border-radius: ${composerRadius}px !important;
        padding: ${composerPadding} !important;
        box-shadow: 0 3px 14px rgba(0, 0, 0, 0.36) !important;
        position: relative !important;
      }

      .surface-composer-card {
        background: ${inputCardBg} !important;
        color: ${uiInk} !important;
        backdrop-filter: none !important;
        border-radius: ${Math.max(6, composerRadius - 1.5)}px !important;
        border: ${bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.07)'} !important;
      }
      .surface-composer-card :is(textarea, input, [contenteditable="true"]) {
        color: ${uiInk} !important;
        caret-color: ${mainTheme.primary} !important;
        ${isLight ? 'font-weight: 460;' : ''}
      }
      .surface-composer-card :is(button, [role="button"]) {
        color: ${isLight ? '#102118' : uiMutedInk};
        ${isLight ? 'font-weight: 500;' : ''}
      }
      .surface-composer-card :is(button, [role="button"]) svg {
        color: ${isLight ? '#102118' : uiMutedInk};
        ${isLight ? 'stroke-width: 2;' : ''}
      }
      .surface-composer-card :is(button, [role="button"]):hover {
        color: ${uiInk};
      }

      /* High-contrast pill badges for top composer bar (adaptive light/dark theme) */
      .surface-composer [data-testid="project-selector-trigger"],
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border: 1px solid ${pillBorder} !important;
        border-radius: 9999px !important;
        font-weight: 500 !important;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25) !important;
        margin: 1px 2px !important;
        transition: background-color 0.15s ease, border-color 0.15s ease !important;
      }
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:not([data-testid="project-selector-trigger"]),
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:not([data-testid="project-selector-trigger"]) {
        padding-left: 8px !important;
        padding-right: 7px !important;
        gap: 4px !important;
      }
      .surface-composer [data-testid="project-selector-trigger"]:hover,
      .surface-composer [data-testid="branch-pill-trigger"]:hover,
      .surface-composer [aria-label="Select Environment"]:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:hover {
        background: ${pillHoverBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        color: ${pillText} !important;
      }
      .surface-composer [data-testid="project-selector-trigger"] *,
      .surface-composer [data-testid="branch-pill-trigger"] *,
      .surface-composer [aria-label="Select Environment"] *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] * {
        color: ${pillText} !important;
      }
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] .ml-auto > * {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border-radius: 9999px !important;
        padding: 2px 8px !important;
      }

      ${bubbleStickerCss}
      ${inputStickerCss}

      @media (max-width: 640px) {
        .agy-user-bubble-frame::before,
        .surface-composer::before {
          transform: scale(0.78);
          transform-origin: bottom right;
        }
      }

      .settings-modal-container {
        background: ${modalBg} !important;
        border: 1px solid ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 48px rgba(0, 0, 0, 0.75), 0 0 24px ${mainTheme.glow} !important;
        backdrop-filter: none !important;
      }

      #agy-custom-theme-modal-dialog {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px ${mainTheme.glow} !important;
      }
      #agy-custom-theme-modal-header {
        background: ${mainTheme.modalHeaderBg || 'rgba(22, 16, 14, 0.85)'} !important;
      }
      #agy-custom-theme-badge {
        color: ${mainTheme.primary} !important;
        border-color: ${mainTheme.borderColor} !important;
        background: ${mainTheme.glow} !important;
      }
      #agy-custom-theme-sidebar-btn svg {
        color: ${mainTheme.primary} !important;
      }

      /* Interactive Bottom-Right Chat Pet (GPU transform/opacity only, 60fps safe) */
      @keyframes agyPetBob {
        0%, 100% { transform: translate3d(0, 0, 0) scaleY(1); }
        50% { transform: translate3d(0, -3px, 0) scaleY(1.02); }
      }
      @keyframes agyPetWalk {
        0%, 100% { transform: translate3d(0, 0, 0) rotate(-3deg); }
        50% { transform: translate3d(0, -5px, 0) rotate(3deg); }
      }
      @keyframes agyPetBounce {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        40% { transform: translate3d(0, -11px, 0) scale(1.06, 0.96); }
        70% { transform: translate3d(0, -3px, 0) scale(0.97, 1.03); }
      }
      @keyframes agyPetTail {
        0%, 100% { transform: rotate(-7deg); }
        50% { transform: rotate(10deg); }
      }
      @keyframes agyPetSleep {
        0%, 100% { transform: translate3d(0, 2px, 0) scale(1.03, 0.94); }
        50% { transform: translate3d(0, 3px, 0) scale(1.06, 0.91); }
      }
      @keyframes agyPetTickle {
        0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
        20% { transform: translate3d(-4px, -5px, 0) rotate(-9deg); }
        40% { transform: translate3d(4px, -6px, 0) rotate(9deg); }
        60% { transform: translate3d(-3px, -4px, 0) rotate(-7deg); }
        80% { transform: translate3d(3px, -3px, 0) rotate(6deg); }
      }
      @keyframes agyPetEat {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        35% { transform: translate3d(0, 2px, 0) scale(1.07, 0.92); }
        70% { transform: translate3d(0, -3px, 0) scale(0.96, 1.05); }
      }
      @keyframes agyPxShow0 { 0%, 24.99% { opacity: 1; } 25%, 100% { opacity: 0; } }
      @keyframes agyPxShow1 { 0%, 24.99% { opacity: 0; } 25%, 49.99% { opacity: 1; } 50%, 100% { opacity: 0; } }
      @keyframes agyPxShow2 { 0%, 49.99% { opacity: 0; } 50%, 74.99% { opacity: 1; } 75%, 100% { opacity: 0; } }
      @keyframes agyPxShow3 { 0%, 74.99% { opacity: 0; } 75%, 100% { opacity: 1; } }
      @keyframes agyPxIdle0 { 0%, 69.99% { opacity: 1; } 70%, 100% { opacity: 0; } }
      @keyframes agyPxIdle1 { 0%, 69.99% { opacity: 0; } 70%, 100% { opacity: 1; } }
      @keyframes agySpriteStrip {
        from { transform: translate3d(0, 0, 0); }
        to { transform: translate3d(-100%, 0, 0); }
      }
      @keyframes agyPetFloatUp {
        0% { opacity: 0; transform: translate3d(0, 4px, 0) scale(0.75); }
        25% { opacity: 1; }
        100% { opacity: 0; transform: translate3d(0, -24px, 0) scale(1.1); }
      }
      @keyframes agyForsFloat {
        0%, 100% { transform: translate3d(0, -2px, 0) scale(1); }
        50% { transform: translate3d(0, -7px, 0) scale(1.03); }
      }
      @keyframes agyForsStepIn {
        0% { opacity: 1; transform: translate3d(0, -4px, 0) scale(1); }
        45% { opacity: 0.9; transform: translate3d(0, -8px, 0) scale(0.84); }
        100% { opacity: 0; transform: translate3d(0, -10px, 0) scale(0.46); }
      }
      @keyframes agyForsStepOut {
        0% { opacity: 0; transform: translate3d(0, -10px, 0) scale(0.46); }
        65% { opacity: 1; transform: translate3d(0, -5px, 0) scale(1.05); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }
      @keyframes agyDoorBloom {
        0% { opacity: 0; transform: scale(0.32, 0.72) translate3d(0, 8px, 0); }
        58% { opacity: 1; transform: scale(1.05, 1.02) translate3d(0, -2px, 0); }
        100% { opacity: 1; transform: scale(1, 1) translate3d(0, 0, 0); }
      }
      @keyframes agyDoorClose {
        0% { opacity: 1; transform: scale(1, 1); }
        100% { opacity: 0; transform: scale(0.18, 0.82) translate3d(0, 6px, 0); }
      }
      @keyframes agyDoorLeafOpen {
        0% { transform: scaleX(1); opacity: 0.92; }
        100% { transform: scaleX(0.14); opacity: 0.45; }
      }
      @keyframes agyDoorLeafClose {
        0% { transform: scaleX(0.14); opacity: 0.45; }
        100% { transform: scaleX(1); opacity: 0.95; }
      }
      @keyframes agyDoorStarTwinkle {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .agy-pet-fors-wrap {
        position: relative;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .agy-pet-fors-wrap .agy-fors-pose {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        transition: opacity 0.16s ease;
      }
      .agy-pet-fors-wrap .agy-fors-idle { opacity: 1; }
      #agy-chat-pet-sprite[data-pet-state="thinking"] .agy-fors-idle,
      #agy-chat-pet-sprite[data-pet-state="alert"] .agy-fors-idle,
      #agy-chat-pet-sprite[data-pet-state="teleport-cast"] .agy-fors-idle,
      #agy-chat-pet-sprite[data-pet-state="teleport-out"] .agy-fors-idle,
      #agy-chat-pet-sprite[data-pet-state="teleport-in"] .agy-fors-idle { opacity: 0; }
      #agy-chat-pet-sprite[data-pet-state="thinking"] .agy-fors-cast,
      #agy-chat-pet-sprite[data-pet-state="alert"] .agy-fors-cast,
      #agy-chat-pet-sprite[data-pet-state="teleport-cast"] .agy-fors-cast,
      #agy-chat-pet-sprite[data-pet-state="teleport-out"] .agy-fors-cast,
      #agy-chat-pet-sprite[data-pet-state="teleport-in"] .agy-fors-cast { opacity: 1; }
      #agy-chat-pet-sprite[data-pet-state="sleep"] .agy-fors-idle { opacity: 0; }
      #agy-chat-pet-sprite[data-pet-state="sleep"] .agy-fors-sleep { opacity: 1; }
      #agy-chat-pet-sprite[data-pet-state="teleport-cast"] {
        animation: agyForsFloat 0.65s ease-in-out infinite;
        filter: drop-shadow(0 0 8px rgba(230, 185, 122, 0.58));
      }
      #agy-chat-pet-sprite[data-pet-state="teleport-out"] {
        animation: agyForsStepIn 0.36s ease-in forwards;
        filter: drop-shadow(0 0 10px rgba(126, 184, 214, 0.72));
      }
      #agy-chat-pet-sprite[data-pet-state="teleport-hidden"] {
        animation: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #agy-chat-pet-sprite[data-pet-state="teleport-in"] {
        animation: agyForsStepOut 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        filter: drop-shadow(0 0 9px rgba(230, 185, 122, 0.62));
      }
      #agy-roof-pet-sprite[data-pet-state="teleport-out"] {
        animation: agyForsStepIn 0.28s ease-in forwards;
      }
      #agy-roof-pet-sprite[data-pet-state="teleport-hidden"] {
        animation: none !important;
        opacity: 0 !important;
      }
      #agy-roof-pet-sprite[data-pet-state="teleport-in"] {
        animation: agyForsStepOut 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .agy-door-portal {
        position: fixed;
        z-index: 9997;
        pointer-events: none;
        transform-origin: center bottom;
        will-change: transform, opacity;
        animation: agyDoorBloom 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .agy-door-portal .agy-door-leaf-l,
      .agy-door-portal .agy-door-leaf-r {
        animation: agyDoorLeafOpen 0.42s ease-out 0.14s forwards;
      }
      .agy-door-portal .agy-door-stars {
        animation: agyDoorStarTwinkle 1.1s ease-in-out infinite;
      }
      .agy-door-portal.agy-door-closing {
        animation: agyDoorClose 0.44s ease-in forwards;
      }
      .agy-door-portal.agy-door-closing .agy-door-leaf-l,
      .agy-door-portal.agy-door-closing .agy-door-leaf-r {
        animation: agyDoorLeafClose 0.28s ease-in forwards;
      }
      .agy-door-portal.agy-roof-door-portal {
        z-index: 9996;
      }
      #agy-chat-pet-root {
        position: fixed;
        right: 22px;
        bottom: 18px;
        z-index: 9998;
        pointer-events: none;
        contain: layout style;
        user-select: none;
        -webkit-user-select: none;
      }
      #agy-chat-pet-mover {
        position: relative;
        transition: transform 2.4s ease-in-out;
        will-change: transform;
        pointer-events: none;
      }
      #agy-chat-pet-mover.agy-pet-dragging {
        transition: none !important;
      }
      #agy-chat-pet-sprite {
        position: relative;
        pointer-events: auto;
        cursor: grab;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        transform-origin: bottom center;
        animation: agyPetBob 2.6s ease-in-out infinite;
      }
      #agy-chat-pet-sprite:active { cursor: grabbing; }
      #agy-chat-pet-sprite .agy-pet-face-wrap {
        width: 100%;
        height: 100%;
        transition: transform 0.18s ease;
      }
      #agy-chat-pet-sprite[data-facing="left"] .agy-pet-face-wrap {
        transform: scaleX(-1);
      }
      #agy-chat-pet-sprite .agy-pet-tail {
        animation: agyPetTail 1.9s ease-in-out infinite;
      }
      #agy-chat-pet-sprite .agy-pet-eyes-sleep { display: none; }
      #agy-chat-pet-sprite[data-pet-state="sleep"] {
        animation: agyPetSleep 3.2s ease-in-out infinite;
      }
      #agy-chat-pet-sprite[data-pet-state="sleep"] .agy-pet-eyes-open { display: none; }
      #agy-chat-pet-sprite[data-pet-state="sleep"] .agy-pet-eyes-sleep { display: inline; }
      #agy-chat-pet-sprite[data-pet-state="sleep"] .agy-pet-tail { animation-duration: 4.5s; }
      #agy-chat-pet-sprite[data-pet-state="walk"] {
        animation: agyPetWalk 0.42s ease-in-out infinite;
      }
      #agy-chat-pet-sprite[data-pet-state="typing"] {
        animation: agyPetBob 0.55s ease-in-out infinite;
      }
      #agy-chat-pet-sprite[data-pet-state="thinking"] {
        animation: agyPetBounce 0.8s ease-in-out infinite;
      }
      #agy-chat-pet-sprite[data-pet-state="happy"] {
        animation: agyPetBounce 0.48s ease-in-out 2;
      }
      #agy-chat-pet-sprite[data-pet-state="tickle"] {
        animation: agyPetTickle 0.46s ease-in-out 2;
      }
      #agy-chat-pet-sprite[data-pet-state="eat"] {
        animation: agyPetEat 0.44s ease-in-out 3;
      }
      #agy-chat-pet-sprite[data-pet-state="alert"] {
        animation: agyPetBounce 0.55s ease-in-out 3;
      }
      #agy-chat-pet-sprite .agy-pet-pupils {
        transition: transform 0.14s ease-out;
      }
      #agy-chat-pet-menu {
        position: absolute;
        bottom: calc(100% + 8px);
        right: 0;
        display: none;
        flex-direction: column;
        gap: 6px;
        padding: 8px 10px;
        border-radius: 12px;
        background: ${modalBg};
        border: 1px solid ${mainTheme.borderColor};
        color: ${isLight ? '#0f172a' : '#f8fafc'};
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 11.5px;
        white-space: nowrap;
        pointer-events: auto;
        z-index: 10;
      }
      #agy-chat-pet-menu.agy-pet-menu-open {
        display: flex;
      }
      #agy-chat-pet-menu .agy-pet-menu-row {
        display: flex;
        align-items: center;
        gap: 5px;
      }
      #agy-chat-pet-menu button {
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid ${mainTheme.borderColor};
        background: ${btnBg};
        color: ${isLight ? '#0f172a' : '#f8fafc'};
        font-size: 11.5px;
        cursor: pointer;
      }
      #agy-chat-pet-menu button:hover {
        border-color: ${mainTheme.primary};
      }
      #agy-chat-pet-bubble {
        position: absolute;
        bottom: calc(100% + 4px);
        right: 0;
        white-space: nowrap;
        padding: 4px 9px;
        border-radius: 10px;
        font-size: 11.5px;
        font-weight: 500;
        font-family: system-ui, -apple-system, sans-serif;
        background: ${modalBg};
        color: ${isLight ? '#0f172a' : '#f8fafc'};
        border: 1px solid ${mainTheme.borderColor};
        pointer-events: none;
        opacity: 0;
        transform: translate3d(0, 4px, 0);
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      #agy-chat-pet-bubble.agy-pet-bubble-show {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }
      .agy-pet-particle {
        position: absolute;
        bottom: 85%;
        left: 50%;
        font-size: 13px;
        color: ${mainTheme.primary};
        pointer-events: none;
        animation: agyPetFloatUp 1.15s ease-out forwards;
      }
      .agy-pet-custom-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        object-position: bottom center;
        pointer-events: none;
        display: block;
      }
      .agy-pet-pixelated,
      .agy-px-svg {
        image-rendering: pixelated;
        image-rendering: crisp-edges;
      }
      #agy-chat-pet-root,
      #agy-roof-pet-root {
        --agy-pet-accent: ${mainTheme.primary};
      }
      #agy-roof-pet-root {
        position: fixed;
        z-index: 9997;
        pointer-events: none;
        contain: layout style;
        user-select: none;
        -webkit-user-select: none;
      }
      #agy-roof-pet-mover {
        position: relative;
        will-change: transform;
        pointer-events: none;
      }
      #agy-roof-pet-sprite {
        position: relative;
        pointer-events: auto;
        cursor: pointer;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        transform-origin: bottom center;
        animation: agyPetBob 2.4s ease-in-out infinite;
      }
      #agy-roof-pet-sprite .agy-pet-face-wrap {
        width: 100%;
        height: 100%;
        transition: transform 0.14s ease;
      }
      #agy-roof-pet-sprite[data-facing="left"] .agy-pet-face-wrap {
        transform: scaleX(-1);
      }
      #agy-roof-pet-sprite[data-pet-state="walk"] {
        animation: agyPetWalk 0.44s ease-in-out infinite;
      }
      #agy-roof-pet-sprite[data-pet-state="thinking"] {
        animation: agyPetBounce 0.72s ease-in-out infinite;
      }
      #agy-roof-pet-sprite[data-pet-state="happy"] {
        animation: agyPetBounce 0.42s ease-in-out 2;
      }
      #agy-roof-pet-sprite[data-pet-state="sleep"] {
        animation: agyPetSleep 3.2s ease-in-out infinite;
      }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite) .agy-px-svg g { opacity: 0; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite) .agy-px-svg .agy-px-f0 { opacity: 1; animation: agyPxIdle0 1.8s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite) .agy-px-svg .agy-px-f1 { animation: agyPxIdle1 1.8s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="walk"] .agy-px-svg .agy-px-f0 { animation: agyPxShow0 0.56s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="walk"] .agy-px-svg .agy-px-f1 { animation: agyPxShow1 0.56s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="walk"] .agy-px-svg .agy-px-f2 { animation: agyPxShow2 0.56s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="walk"] .agy-px-svg .agy-px-f3 { animation: agyPxShow3 0.56s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="thinking"] .agy-px-svg .agy-px-f0,
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="happy"] .agy-px-svg .agy-px-f0 { animation: agyPxShow0 0.44s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="thinking"] .agy-px-svg .agy-px-f1,
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="happy"] .agy-px-svg .agy-px-f1 { animation: agyPxShow1 0.44s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="thinking"] .agy-px-svg .agy-px-f2,
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="happy"] .agy-px-svg .agy-px-f2 { animation: agyPxShow2 0.44s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="thinking"] .agy-px-svg .agy-px-f3,
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="happy"] .agy-px-svg .agy-px-f3 { animation: agyPxShow3 0.44s steps(1, end) infinite; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="sleep"] .agy-px-svg g { opacity: 0 !important; animation: none !important; }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="sleep"] .agy-px-svg .agy-px-sleep { opacity: 1 !important; }
      .agy-pet-sheet-viewport {
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
        pointer-events: none;
      }
      .agy-pet-sheet-strip {
        height: 100%;
        display: block;
        max-width: none !important;
        pointer-events: none;
        animation: agySpriteStrip var(--agy-sheet-dur, 0.72s) steps(var(--agy-sheet-frames, 4), end) infinite;
      }
      :is(#agy-chat-pet-sprite, #agy-roof-pet-sprite)[data-pet-state="sleep"] .agy-pet-sheet-strip {
        animation-play-state: paused;
      }
    `.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();

    syncTitleBarOverlay(st);
    scheduleTitleBarSync(st);
    syncChatPet(st);
    syncRoofPet(st);
  }

  function getPetPortalLayer() {
    let layer = document.getElementById('agy-pet-portal-layer');
    if (!layer && document.body) {
      layer = document.createElement('div');
      layer.id = 'agy-pet-portal-layer';
      layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;overflow:hidden;';
      document.body.appendChild(layer);
    }
    return layer;
  }

  function spawnDoorPortalAt(centerX, bottomY, widthPx, heightPx, extraCls) {
    const layer = getPetPortalLayer();
    if (!layer) return null;
    const el = document.createElement('div');
    el.className = 'agy-door-portal' + (extraCls ? ' ' + extraCls : '');
    el.style.width = `${Math.round(widthPx)}px`;
    el.style.height = `${Math.round(heightPx)}px`;
    el.style.left = `${Math.round(centerX - widthPx / 2)}px`;
    el.style.top = `${Math.round(bottomY - heightPx + Math.round(heightPx * 0.08))}px`;
    el.innerHTML = FORS_DOOR_PORTAL_SVG;
    layer.appendChild(el);
    return el;
  }

  function destroyRoofPet() {
    if (window.__AGY_ROOF_PET_INTERVAL__) {
      clearInterval(window.__AGY_ROOF_PET_INTERVAL__);
      window.__AGY_ROOF_PET_INTERVAL__ = 0;
    }
    if (window.__AGY_ROOF_PET_WALK_TIMER__) {
      clearTimeout(window.__AGY_ROOF_PET_WALK_TIMER__);
      window.__AGY_ROOF_PET_WALK_TIMER__ = 0;
    }
    if (window.__AGY_ROOF_PET_HAPPY_TIMER__) {
      clearTimeout(window.__AGY_ROOF_PET_HAPPY_TIMER__);
      window.__AGY_ROOF_PET_HAPPY_TIMER__ = 0;
    }
    if (Array.isArray(window.__AGY_ROOF_TP_TIMERS__)) {
      window.__AGY_ROOF_TP_TIMERS__.forEach(id => clearTimeout(id));
    }
    window.__AGY_ROOF_TP_TIMERS__ = [];
    document.querySelectorAll('.agy-roof-door-portal').forEach(p => p.remove());
    if (window.__AGY_ROOF_PET_RO__) {
      try { window.__AGY_ROOF_PET_RO__.disconnect(); } catch (e) {}
      window.__AGY_ROOF_PET_RO__ = null;
    }
    if (window.__AGY_ROOF_PET_AC__) {
      try { window.__AGY_ROOF_PET_AC__.abort(); } catch (e) {}
      window.__AGY_ROOF_PET_AC__ = null;
    }
    const el = document.getElementById('agy-roof-pet-root');
    if (el) el.remove();
  }

  function syncRoofPet(stOverride) {
    if (!document.body) return;
    const st = stOverride || getState();
    const rp = st.roofPetConfig || DEFAULT_ROOF_PET_CONFIG;
    if (!rp.enabled) {
      destroyRoofPet();
      return;
    }
    const petType = (ROOF_PET_KEYS.includes(rp.type) && PET_CATALOG[rp.type]) ? rp.type : 'pixel_cat';
    const petSize = Math.min(80, Math.max(28, parseFiniteInt(rp.size, 44)));
    const walkSpeedKey = ['slow', 'normal', 'fast'].includes(rp.walkSpeed) ? rp.walkSpeed : 'normal';
    const walkPxPerSec = walkSpeedKey === 'slow' ? 38 : (walkSpeedKey === 'fast' ? 115 : 68);
    const isPixelated = rp.pixelated !== false;
    const spriteFrames = [1, 2, 4, 6, 8].includes(Number(rp.spriteFrames)) ? Number(rp.spriteFrames) : 1;
    const customImgUrl = petType === 'custom' ? resolveAssetRef(rp.customImage || '') : '';
    const renderKey = `${petType}|${petSize}|${Boolean(rp.roam)}|${walkSpeedKey}|${isPixelated}|${spriteFrames}|${customImgUrl}`;

    let root = document.getElementById('agy-roof-pet-root');
    if (root && root.dataset.renderKey === renderKey) return;

    destroyRoofPet();
    root = document.createElement('div');
    root.id = 'agy-roof-pet-root';
    root.dataset.renderKey = renderKey;
    root.style.display = 'none';

    const pxCls = isPixelated ? ' agy-pet-pixelated' : '';
    let bodyMarkup;
    if (petType === 'custom' && customImgUrl) {
      if (spriteFrames > 1) {
        const sheetDur = (spriteFrames * 0.16).toFixed(2) + 's';
        bodyMarkup = `<div class="agy-pet-sheet-viewport"><img class="agy-pet-sheet-strip${pxCls}" src="${escapeHtml(customImgUrl)}" alt="Pixel Roof Pet" draggable="false" style="width:${spriteFrames * 100}%;--agy-sheet-frames:${spriteFrames};--agy-sheet-dur:${sheetDur};" /></div>`;
      } else {
        bodyMarkup = `<img class="agy-pet-custom-img${pxCls}" src="${escapeHtml(customImgUrl)}" alt="Pixel Roof Pet" draggable="false" />`;
      }
    } else {
      bodyMarkup = (PET_CATALOG[petType] && PET_CATALOG[petType].svg) || PIXEL_CAT_SVG;
    }

    root.innerHTML = `
      <div id="agy-roof-pet-mover">
        <div id="agy-roof-pet-sprite" data-pet-state="idle" data-facing="right" title="Mini Pixel Pet • Click để chọc vui!" style="width: ${petSize}px; height: ${petSize}px;">
          <div class="agy-pet-face-wrap">${bodyMarkup}</div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    const mover = root.querySelector('#agy-roof-pet-mover');
    const sprite = root.querySelector('#agy-roof-pet-sprite');
    const ac = new AbortController();
    window.__AGY_ROOF_PET_AC__ = ac;

    let observedComp = null;
    let maxWalkX = 0;
    let roamX = 0;
    let state = 'idle';
    let lastActivity = Date.now();
    let roofTeleporting = false;
    let lastRoofTpMs = Date.now() - 8000;
    const roofCanTeleport = Boolean(PET_CATALOG[petType] && PET_CATALOG[petType].canTeleport);

    function scheduleRoofTp(fn, ms) {
      window.__AGY_ROOF_TP_TIMERS__ = window.__AGY_ROOF_TP_TIMERS__ || [];
      const id = setTimeout(fn, ms);
      window.__AGY_ROOF_TP_TIMERS__.push(id);
      return id;
    }

    function roofDoorBlink(targetX) {
      if (roofTeleporting || !sprite) return;
      const clamped = Math.max(0, Math.min(maxWalkX, Math.round(targetX)));
      if (Math.abs(clamped - roamX) < 36) return;
      roofTeleporting = true;
      lastRoofTpMs = Date.now();
      if (window.__AGY_ROOF_PET_WALK_TIMER__) {
        clearTimeout(window.__AGY_ROOF_PET_WALK_TIMER__);
        window.__AGY_ROOF_PET_WALK_TIMER__ = 0;
      }
      const rootLeft = parseFloat(root.style.left) || 0;
      const rootTop = parseFloat(root.style.top) || 0;
      const pW = Math.round(petSize * 0.95);
      const pH = Math.round(petSize * 1.24);
      const origCx = rootLeft + roamX + petSize / 2;
      const destCx = rootLeft + clamped + petSize / 2;
      const botY = rootTop + petSize;
      sprite.setAttribute('data-facing', clamped < roamX ? 'left' : 'right');
      spawnRoofParticle('✦');
      const pOrig = spawnDoorPortalAt(origCx, botY, pW, pH, 'agy-roof-door-portal');
      scheduleRoofTp(() => {
        if (!document.getElementById('agy-roof-pet-root')) return;
        setState('teleport-out');
      }, 220);
      scheduleRoofTp(() => {
        if (!document.getElementById('agy-roof-pet-root')) return;
        setState('teleport-hidden');
        const pDest = spawnDoorPortalAt(destCx, botY, pW, pH, 'agy-roof-door-portal');
        roamX = clamped;
        mover.style.transition = 'none';
        mover.style.transform = `translate3d(${roamX}px, 0, 0)`;
        scheduleRoofTp(() => {
          if (!document.getElementById('agy-roof-pet-root')) return;
          setState('teleport-in');
          spawnRoofParticle('✦');
        }, 180);
        scheduleRoofTp(() => {
          if (pOrig) pOrig.classList.add('agy-door-closing');
          if (pDest) pDest.classList.add('agy-door-closing');
          if (state === 'teleport-in') setState('idle');
        }, 560);
        scheduleRoofTp(() => {
          if (pOrig) pOrig.remove();
          if (pDest) pDest.remove();
          roofTeleporting = false;
        }, 1020);
      }, 500);
    }

    function setState(next) {
      if (state === next) return;
      state = next;
      if (sprite) sprite.setAttribute('data-pet-state', next);
    }

    function spawnRoofParticle(sym) {
      const el = document.createElement('span');
      el.className = 'agy-pet-particle';
      el.textContent = sym;
      mover.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    }

    function syncAnchor(isFirst) {
      const comp = document.querySelector('.surface-composer');
      if (!comp) {
        root.style.display = 'none';
        return false;
      }
      if (observedComp !== comp) {
        if (window.__AGY_ROOF_PET_RO__) {
          try { window.__AGY_ROOF_PET_RO__.disconnect(); } catch (e) {}
        }
        if (typeof ResizeObserver !== 'undefined') {
          window.__AGY_ROOF_PET_RO__ = new ResizeObserver(() => syncAnchor(false));
          try { window.__AGY_ROOF_PET_RO__.observe(comp); } catch (e) {}
        }
        observedComp = comp;
      }
      const r = comp.getBoundingClientRect();
      if (r.width < petSize + 12 || r.height < 12) {
        root.style.display = 'none';
        return false;
      }
      const padX = 14;
      maxWalkX = Math.max(0, Math.round(r.width - petSize - padX * 2));
      root.style.display = 'block';
      root.style.left = `${Math.max(6, Math.round(r.left + padX))}px`;
      root.style.top = `${Math.max(6, Math.round(r.top - petSize + 5))}px`;
      if (isFirst) {
        roamX = Math.round(maxWalkX * 0.22);
        mover.style.transition = 'none';
        mover.style.transform = `translate3d(${roamX}px, 0, 0)`;
      } else if (roamX > maxWalkX) {
        roamX = maxWalkX;
        mover.style.transform = `translate3d(${roamX}px, 0, 0)`;
      }
      return true;
    }

    function walkTo(targetX, boost) {
      const clamped = Math.max(0, Math.min(maxWalkX, Math.round(targetX)));
      const dist = Math.abs(clamped - roamX);
      if (dist < 4) return;
      const dur = Math.max(0.45, Math.min(6.0, dist / (walkPxPerSec * (boost || 1))));
      sprite.setAttribute('data-facing', clamped < roamX ? 'left' : 'right');
      roamX = clamped;
      setState('walk');
      mover.style.transition = `transform ${dur.toFixed(2)}s linear`;
      mover.style.transform = `translate3d(${roamX}px, 0, 0)`;
      if (window.__AGY_ROOF_PET_WALK_TIMER__) clearTimeout(window.__AGY_ROOF_PET_WALK_TIMER__);
      window.__AGY_ROOF_PET_WALK_TIMER__ = setTimeout(() => {
        window.__AGY_ROOF_PET_WALK_TIMER__ = 0;
        if (state === 'walk') setState('idle');
      }, Math.round(dur * 1000) + 40);
    }

    syncAnchor(true);
    window.addEventListener('resize', () => syncAnchor(false), { passive: true, signal: ac.signal });

    document.addEventListener('keydown', (e) => {
      if (e.target && e.target.closest && e.target.closest('.surface-composer')) {
        lastActivity = Date.now();
        if (state === 'sleep') setState('idle');
      }
    }, { passive: true, signal: ac.signal });

    sprite.addEventListener('click', () => {
      lastActivity = Date.now();
      setState('happy');
      spawnRoofParticle('♥');
      if (window.__AGY_ROOF_PET_HAPPY_TIMER__) clearTimeout(window.__AGY_ROOF_PET_HAPPY_TIMER__);
      window.__AGY_ROOF_PET_HAPPY_TIMER__ = setTimeout(() => {
        if (state === 'happy') setState('idle');
      }, 950);
    }, { signal: ac.signal });

    window.__AGY_ROOF_PET_INTERVAL__ = setInterval(() => {
      if (document.hidden || state === 'happy' || roofTeleporting) return;
      if (!syncAnchor(false)) return;
      const now = Date.now();
      const aiStreaming = Boolean(document.querySelector('.shimmer-text-mask'));
      if (aiStreaming) {
        lastActivity = now;
        if (rp.roam && maxWalkX > 28 && state !== 'walk') {
          const next = roamX < maxWalkX * 0.5 ? Math.round(maxWalkX * 0.85) : Math.round(maxWalkX * 0.15);
          walkTo(next, 1.35);
        } else if (!rp.roam) {
          setState('thinking');
        }
        return;
      }
      if (state === 'thinking') setState('idle');
      if (now - lastActivity > 40000) {
        if (state !== 'sleep') {
          setState('sleep');
          spawnRoofParticle('z');
        }
        return;
      }
      if (rp.roam && state === 'idle' && maxWalkX > 24 && Math.random() < 0.42) {
        const next = Math.round(Math.random() * maxWalkX);
        if (roofCanTeleport && maxWalkX > 72 && now - lastRoofTpMs > 18000 && Math.abs(next - roamX) > 48 && Math.random() < 0.42) {
          roofDoorBlink(next);
        } else if (Math.abs(next - roamX) > 22) {
          walkTo(next, 1);
        }
      }
    }, 2400);
  }

  function destroyChatPet() {
    if (window.__AGY_PET_INTERVAL__) {
      clearInterval(window.__AGY_PET_INTERVAL__);
      window.__AGY_PET_INTERVAL__ = 0;
    }
    if (window.__AGY_PET_HAPPY_TIMER__) {
      clearTimeout(window.__AGY_PET_HAPPY_TIMER__);
      window.__AGY_PET_HAPPY_TIMER__ = 0;
    }
    if (window.__AGY_PET_BUBBLE_TIMER__) {
      clearTimeout(window.__AGY_PET_BUBBLE_TIMER__);
      window.__AGY_PET_BUBBLE_TIMER__ = 0;
    }
    if (Array.isArray(window.__AGY_PET_TP_TIMERS__)) {
      window.__AGY_PET_TP_TIMERS__.forEach(id => clearTimeout(id));
    }
    window.__AGY_PET_TP_TIMERS__ = [];
    document.querySelectorAll('.agy-door-portal:not(.agy-roof-door-portal)').forEach(p => p.remove());
    if (window.__AGY_PET_RO__) {
      try { window.__AGY_PET_RO__.disconnect(); } catch (e) {}
      window.__AGY_PET_RO__ = null;
    }
    if (window.__AGY_PET_AC__) {
      try { window.__AGY_PET_AC__.abort(); } catch (e) {}
      window.__AGY_PET_AC__ = null;
    }
    const existing = document.getElementById('agy-chat-pet-root');
    if (existing) existing.remove();
  }

  function syncChatPet(stOverride) {
    if (!document.body) return;
    const st = stOverride || getState();
    const pc = st.petConfig || DEFAULT_PET_CONFIG;
    if (!pc.enabled) {
      destroyChatPet();
      return;
    }
    const petType = PET_CATALOG[pc.type] ? pc.type : 'black_cat';
    const petSize = Math.min(200, Math.max(44, parseFiniteInt(pc.size, 68)));
    const customImgUrl = petType === 'custom' ? resolveAssetRef(pc.customImage || '') : '';
    const renderKey = `${petType}|${petSize}|${Boolean(pc.roam)}|${Boolean(pc.speech)}|${Boolean(pc.eyeTrack)}|${Boolean(pc.wellnessReminder)}|${pc.personality || 'gentle'}|${pc.name || ''}|${pc.customLines || ''}|${customImgUrl}|${pc.posRight}|${pc.posBottom}`;
    let root = document.getElementById('agy-chat-pet-root');
    if (root && root.dataset.renderKey === renderKey) return;

    destroyChatPet();
    root = document.createElement('div');
    root.id = 'agy-chat-pet-root';
    root.dataset.renderKey = renderKey;
    const initRight = Number.isFinite(Number(pc.posRight)) && pc.posRight !== null ? Number(pc.posRight) : 22;
    const initBottom = Number.isFinite(Number(pc.posBottom)) && pc.posBottom !== null ? Number(pc.posBottom) : 18;
    root.style.right = `${Math.max(6, Math.min(window.innerWidth - petSize - 6, initRight))}px`;
    root.style.bottom = `${Math.max(6, Math.min(window.innerHeight - petSize - 6, initBottom))}px`;

    const petMeta = PET_CATALOG[petType] || PET_CATALOG.black_cat;
    const canTeleport = Boolean(petMeta.canTeleport);
    let bodyMarkup;
    if (petType === 'custom' && customImgUrl) {
      bodyMarkup = `<img class="agy-pet-custom-img" src="${escapeHtml(customImgUrl)}" alt="Chat Pet" draggable="false" />`;
    } else if (petMeta.isForsChibi && PET_ASSETS && PET_ASSETS.fors_idle) {
      const uIdle = toFastAssetUrl(PET_ASSETS.fors_idle);
      const uCast = toFastAssetUrl(PET_ASSETS.fors_cast || PET_ASSETS.fors_idle);
      const uSleep = toFastAssetUrl(PET_ASSETS.fors_sleep || PET_ASSETS.fors_idle);
      bodyMarkup = `<div class="agy-pet-fors-wrap">
        <img class="agy-pet-custom-img agy-fors-pose agy-fors-idle" src="${escapeHtml(uIdle)}" alt="Fors Wall Chibi" draggable="false" />
        <img class="agy-pet-custom-img agy-fors-pose agy-fors-cast" src="${escapeHtml(uCast)}" alt="Fors Wall Door Opening" draggable="false" />
        <img class="agy-pet-custom-img agy-fors-pose agy-fors-sleep" src="${escapeHtml(uSleep)}" alt="Fors Wall Sleeping" draggable="false" />
      </div>`;
    } else {
      bodyMarkup = petMeta.svg || PET_CATALOG.black_cat.svg;
    }

    const initBond = getPetBondInfo(pc.bondExp);
    const displayName = escapeHtml(String(pc.name || '').trim() || petMeta.label);

    root.innerHTML = `
      <div id="agy-chat-pet-mover">
        <div id="agy-chat-pet-menu">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:600;">
            <span>${displayName}</span>
            <span id="agy-pet-menu-lvl" style="font-size:10.5px;opacity:0.85;">Lv.${initBond.level} • ${escapeHtml(initBond.title)}</span>
          </div>
          <div class="agy-pet-menu-row">
            ${canTeleport ? '<button type="button" data-pet-act="teleport">🚪 Mở cổng</button>' : ''}
            <button type="button" data-pet-act="feed">🍰 Cho ăn</button>
            <button type="button" data-pet-act="play">🎾 Chơi</button>
            <button type="button" data-pet-act="sleep">💤 Ngủ/Thức</button>
            <button type="button" data-pet-act="settings">⚙️</button>
          </div>
        </div>
        <div id="agy-chat-pet-bubble"></div>
        <div id="agy-chat-pet-sprite" data-pet-state="idle" data-facing="right" title="${canTeleport ? 'Fors Wall • Click: vuốt ve • Double-click: mở cổng / menu • Kéo: di chuyển' : 'Click: vuốt ve • Click nhanh: chọc ghẹo • Double-click: menu • Kéo: di chuyển'}" style="width: ${petSize}px; height: ${petSize}px;">
          <div class="agy-pet-face-wrap">${bodyMarkup}</div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    const mover = root.querySelector('#agy-chat-pet-mover');
    const sprite = root.querySelector('#agy-chat-pet-sprite');
    const bubble = root.querySelector('#agy-chat-pet-bubble');
    const menu = root.querySelector('#agy-chat-pet-menu');
    const menuLvl = root.querySelector('#agy-pet-menu-lvl');
    const pupils = root.querySelector('.agy-pet-pupils');
    const ac = new AbortController();
    window.__AGY_PET_AC__ = ac;

    let lastActivity = Date.now();
    let roamX = 0;
    let state = 'idle';
    let manualSleep = false;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0, startY = 0, origRight = initRight, origBottom = initBottom;
    let recentClicks = [];
    let recentKeys = [];
    let lastBurstMs = 0;
    let lastPointerMs = 0;
    let lastScrollMs = 0;
    let streamStartMs = 0;
    let longStreamNotified = false;
    let lastAlertSig = '';
    let activeWorkSec = 0;
    let curBondExp = parseFiniteInt(pc.bondExp, 0);
    let walkEndTimer = 0;
    let isTeleporting = false;
    let lastTeleportMs = Date.now() - 12000;

    function syncOverlayAlign() {
      const r = sprite.getBoundingClientRect();
      const alignLeft = (r.left + r.width / 2) < window.innerWidth * 0.45;
      if (bubble) {
        bubble.style.left = alignLeft ? '0px' : 'auto';
        bubble.style.right = alignLeft ? 'auto' : '0px';
      }
      if (menu) {
        menu.style.left = alignLeft ? '0px' : 'auto';
        menu.style.right = alignLeft ? 'auto' : '0px';
      }
    }
    syncOverlayAlign();

    function scheduleTp(fn, ms) {
      window.__AGY_PET_TP_TIMERS__ = window.__AGY_PET_TP_TIMERS__ || [];
      const id = setTimeout(fn, ms);
      window.__AGY_PET_TP_TIMERS__.push(id);
      return id;
    }

    function pickTeleportTarget() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const shell = document.querySelector('.agy-shell');
      const sidebarW = shell ? Math.max(0, parseFloat(shell.style.getPropertyValue('--agy-sidebar-w')) || 0) : 0;
      const hdrH = shell ? Math.max(54, parseFloat(shell.style.getPropertyValue('--agy-hdr-h')) || 56) : 56;
      const hasHole = document.body.getAttribute('data-has-browser-hole') === 'true';
      let maxRightEdge = vw - 18;
      if (hasHole) {
        const holeEl = window.__AGY_HOLE_EL__ || document.querySelector('[data-browser-hole]');
        if (holeEl) {
          const hr = holeEl.getBoundingClientRect();
          if (hr.left > sidebarW + petSize + 60) {
            maxRightEdge = Math.min(maxRightEdge, Math.round(hr.left - 18));
          }
        }
      }
      const minLeft = Math.min(vw - petSize - 24, Math.max(20, Math.round(sidebarW + 20)));
      const maxLeft = Math.max(minLeft + 24, Math.round(maxRightEdge - petSize));
      const minTop = Math.min(vh - petSize - 24, Math.round(hdrH + 18));
      const maxTop = Math.max(minTop + 24, Math.round(vh - petSize - 18));
      const spanW = Math.max(1, maxLeft - minLeft);
      const spanH = Math.max(1, maxTop - minTop);

      // Scenic perimeter & corner anchor zones so Fors never obscures center chat text
      const candidates = [
        { left: maxLeft, top: maxTop },
        { left: minLeft, top: maxTop },
        { left: maxLeft, top: Math.round(minTop + spanH * 0.56) },
        { left: minLeft, top: Math.round(minTop + spanH * 0.58) },
        { left: maxLeft, top: Math.round(minTop + spanH * 0.16) },
        { left: Math.round(minLeft + spanW * 0.18), top: maxTop },
        { left: Math.round(minLeft + spanW * 0.82), top: maxTop },
        { left: Math.round(minLeft + spanW * 0.50), top: maxTop }
      ];

      const cur = sprite.getBoundingClientRect();
      const minJump = Math.max(120, Math.min(280, spanW * 0.30));
      const far = candidates.filter(c => Math.hypot(c.left - cur.left, c.top - cur.top) >= minJump);
      const pool = far.length > 0 ? far : candidates;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const jitterX = Math.round((Math.random() - 0.5) * 24);
      const jitterY = Math.round((Math.random() - 0.5) * 18);
      const destLeft = Math.max(minLeft, Math.min(maxLeft, pick.left + jitterX));
      const destTop = Math.max(minTop, Math.min(maxTop, pick.top + jitterY));
      return {
        left: destLeft,
        top: destTop,
        right: Math.max(6, Math.round(vw - destLeft - petSize)),
        bottom: Math.max(6, Math.round(vh - destTop - petSize))
      };
    }

    function triggerDoorTeleport(manual) {
      if (!canTeleport || isTeleporting || isDragging || !document.getElementById('agy-chat-pet-root')) return;
      isTeleporting = true;
      manualSleep = false;
      lastTeleportMs = Date.now();
      if (walkEndTimer) {
        clearTimeout(walkEndTimer);
        walkEndTimer = 0;
      }

      const curRect = sprite.getBoundingClientRect();
      const target = pickTeleportTarget();
      const portalW = Math.round(petSize * 0.96);
      const portalH = Math.round(petSize * 1.24);
      const origCx = curRect.left + curRect.width / 2;
      const origBot = curRect.bottom;
      const destCx = target.left + petSize / 2;
      const destBot = target.top + petSize;

      sprite.setAttribute('data-facing', destCx < origCx ? 'left' : 'right');
      syncOverlayAlign();
      setPetState('teleport-cast');
      spawnParticle('✦', -8);
      setTimeout(() => spawnParticle('✧', 10), 110);
      if (pc.speech) showPetBubble(pickPetLine(pc, 'teleport'), 1550);

      let pOrig = null;
      let pDest = null;

      // Phase 1: Illusory Starry Door blooms behind Fors
      scheduleTp(() => {
        if (!document.getElementById('agy-chat-pet-root')) return;
        pOrig = spawnDoorPortalAt(origCx, origBot, portalW, portalH, '');
      }, 120);

      // Phase 2: Fors steps into the Door & dissolves into starlight
      scheduleTp(() => {
        if (!document.getElementById('agy-chat-pet-root')) return;
        setPetState('teleport-out');
        spawnParticle('✦', 0);
        spawnParticle('✧', -12);
      }, 540);

      // Phase 3: Cross Spirit World -> destination Door blooms & Fors relocates invisibly
      scheduleTp(() => {
        if (!document.getElementById('agy-chat-pet-root')) return;
        setPetState('teleport-hidden');
        pDest = spawnDoorPortalAt(destCx, destBot, portalW, portalH, '');
        roamX = 0;
        mover.style.transition = 'none';
        mover.style.transform = 'translate3d(0, 0, 0)';
        root.style.left = '';
        root.style.top = '';
        root.style.right = `${target.right}px`;
        root.style.bottom = `${target.bottom}px`;
        sprite.setAttribute('data-facing', destCx < window.innerWidth * 0.5 ? 'right' : 'left');
        syncOverlayAlign();
      }, 880);

      // Phase 4: Emerge smoothly out of destination Starry Door
      scheduleTp(() => {
        if (!document.getElementById('agy-chat-pet-root')) return;
        setPetState('teleport-in');
        spawnParticle('✦', -8);
        setTimeout(() => spawnParticle('✧', 9), 120);
        if (pc.speech && (manual || Math.random() < 0.72)) {
          showPetBubble(pickPetLine(pc, 'teleportArrive'), 2100);
        }
      }, 1060);

      // Phase 5: Close both Doors and settle back into idle stance
      scheduleTp(() => {
        if (pOrig) pOrig.classList.add('agy-door-closing');
        if (pDest) pDest.classList.add('agy-door-closing');
        if (state === 'teleport-in') setPetState(manualSleep ? 'sleep' : 'idle');
      }, 1500);

      scheduleTp(() => {
        if (pOrig) pOrig.remove();
        if (pDest) pDest.remove();
        isTeleporting = false;
      }, 1980);
    }

    function walkToX(targetX, speedBoost) {
      const clamped = Math.round(targetX);
      const dist = Math.abs(clamped - roamX);
      if (dist < 4) return;
      const durSec = Math.max(0.45, Math.min(4.0, dist / (65 * (speedBoost || 1))));
      sprite.setAttribute('data-facing', clamped < roamX ? 'left' : 'right');
      roamX = clamped;
      setPetState('walk');
      mover.style.transition = `transform ${durSec.toFixed(2)}s ease-in-out`;
      mover.style.transform = `translate3d(${roamX}px, 0, 0)`;
      if (walkEndTimer) clearTimeout(walkEndTimer);
      walkEndTimer = setTimeout(() => {
        walkEndTimer = 0;
        if (state === 'walk') setPetState(manualSleep ? 'sleep' : 'idle');
      }, Math.round(durSec * 1000) + 40);
    }

    function addBondExp(delta) {
      if (!delta) return;
      const before = getPetBondInfo(curBondExp);
      curBondExp += delta;
      const after = getPetBondInfo(curBondExp);
      if (menuLvl) menuLvl.textContent = `Lv.${after.level} • ${after.title}`;
      const curSt = getState();
      const nextPet = { ...curSt.petConfig, bondExp: curBondExp };
      try { localStorage.setItem(STORAGE_PET_CONFIG, JSON.stringify(nextPet)); } catch (e) {}
      scheduleSaveThemeConfig({ ...curSt, petConfig: nextPet }, false);
      if (after.level > before.level) {
        spawnParticle('★', 0);
        showPetBubble(`🎉 Lên cấp Lv.${after.level} (${after.title})!`, 2600);
      }
    }

    function setPetState(next) {
      if (state === next) return;
      state = next;
      if (sprite) sprite.setAttribute('data-pet-state', next);
      if (next === 'sleep' && pupils) pupils.style.transform = '';
    }

    function showPetBubble(text, ms) {
      if (!pc.speech || !bubble || !text) return;
      if (menu && menu.classList.contains('agy-pet-menu-open')) return;
      bubble.textContent = text;
      bubble.classList.add('agy-pet-bubble-show');
      if (window.__AGY_PET_BUBBLE_TIMER__) clearTimeout(window.__AGY_PET_BUBBLE_TIMER__);
      window.__AGY_PET_BUBBLE_TIMER__ = setTimeout(() => {
        bubble.classList.remove('agy-pet-bubble-show');
      }, ms || 1900);
    }

    function spawnParticle(sym, dx) {
      if (!mover) return;
      const el = document.createElement('span');
      el.className = 'agy-pet-particle';
      el.textContent = sym;
      el.style.marginLeft = `${dx || 0}px`;
      mover.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }

    function triggerTempState(nextState, durationMs) {
      setPetState(nextState);
      if (window.__AGY_PET_HAPPY_TIMER__) clearTimeout(window.__AGY_PET_HAPPY_TIMER__);
      window.__AGY_PET_HAPPY_TIMER__ = setTimeout(() => {
        if (state === nextState) setPetState(manualSleep ? 'sleep' : 'idle');
      }, durationMs || 1200);
    }

    // Time-of-day greeting once per session
    if (pc.speech && !window.__AGY_PET_GREETED__) {
      window.__AGY_PET_GREETED__ = true;
      setTimeout(() => {
        if (!document.getElementById('agy-chat-pet-root')) return;
        const h = new Date().getHours();
        const cat = (h >= 5 && h < 11) ? 'morning' : (h >= 11 && h < 14) ? 'noon' : (h >= 14 && h < 22) ? 'evening' : 'lateNight';
        showPetBubble(pickPetLine(pc, cat), 2600);
      }, 2200);
    }

    // Pause cursor tracking briefly during scroll for locked 60fps
    document.addEventListener('scroll', () => {
      lastScrollMs = Date.now();
    }, { capture: true, passive: true, signal: ac.signal });

    if (pc.eyeTrack) {
      document.addEventListener('pointermove', (e) => {
        const now = Date.now();
        if (isDragging || isTeleporting || state === 'sleep' || now - lastPointerMs < 120 || now - lastScrollMs < 400) return;
        lastPointerMs = now;
        const rect = sprite.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 220) {
          if (pupils) pupils.style.transform = '';
          return;
        }
        if (state === 'idle' || state === 'typing') {
          sprite.setAttribute('data-facing', dx < -12 ? 'left' : 'right');
        }
        if (pupils) {
          const facingSign = sprite.getAttribute('data-facing') === 'left' ? -1 : 1;
          const px = Math.max(-2.2, Math.min(2.2, (dx / 120) * 2.2)) * facingSign;
          const py = Math.max(-1.8, Math.min(1.8, (dy / 120) * 1.8));
          pupils.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
        }
      }, { passive: true, signal: ac.signal });
    }

    document.addEventListener('keydown', (e) => {
      if (e.target && e.target.closest && e.target.closest('.surface-composer')) {
        const now = Date.now();
        lastActivity = now;
        manualSleep = false;
        if (state === 'sleep') {
          showPetBubble(pickPetLine(pc, 'wake'), 1400);
        }
        if (state !== 'happy' && state !== 'tickle' && state !== 'eat' && !isDragging && !isTeleporting) {
          setPetState('typing');
        }
        recentKeys.push(now);
        recentKeys = recentKeys.filter(t => now - t < 1800);
        if (recentKeys.length >= 10 && now - lastBurstMs > 25000) {
          lastBurstMs = now;
          spawnParticle('⚡', 6);
          showPetBubble(pickPetLine(pc, 'burst'), 1800);
        }
      }
    }, { passive: true, signal: ac.signal });

    // Close quick menu when clicking outside
    document.addEventListener('pointerdown', (e) => {
      if (menu && menu.classList.contains('agy-pet-menu-open') && !root.contains(e.target)) {
        menu.classList.remove('agy-pet-menu-open');
      }
    }, { passive: true, signal: ac.signal });

    menu.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-pet-act]');
      if (!btn) return;
      const act = btn.dataset.petAct;
      menu.classList.remove('agy-pet-menu-open');
      lastActivity = Date.now();
      if (act === 'teleport') {
        triggerDoorTeleport(true);
        addBondExp(2);
      } else if (act === 'feed') {
        manualSleep = false;
        triggerTempState('eat', 1400);
        spawnParticle('🍰', -6);
        setTimeout(() => spawnParticle('♥', 8), 220);
        showPetBubble(pickPetLine(pc, 'eat'), 2100);
        addBondExp(5);
      } else if (act === 'play') {
        manualSleep = false;
        if (canTeleport && Math.random() < 0.55) {
          triggerDoorTeleport(true);
        } else {
          walkToX(roamX === 0 ? -85 : 0, 1.35);
          spawnParticle(canTeleport ? '✦' : '🎾', 4);
          showPetBubble(pickPetLine(pc, 'play'), 2000);
        }
        addBondExp(3);
      } else if (act === 'sleep') {
        if (state === 'sleep') {
          manualSleep = false;
          triggerTempState('happy', 900);
          showPetBubble(pickPetLine(pc, 'wake'), 1600);
        } else {
          manualSleep = true;
          setPetState('sleep');
          showPetBubble(pickPetLine(pc, 'sleep'), 1800);
        }
      } else if (act === 'settings') {
        window.__AGY_ACTIVE_STUDIO_TAB__ = 'pet';
        openCustomThemeModal();
      }
    }, { signal: ac.signal });

    sprite.addEventListener('dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isTeleporting) return;
      syncOverlayAlign();
      if (menu) menu.classList.toggle('agy-pet-menu-open');
      if (bubble) bubble.classList.remove('agy-pet-bubble-show');
    }, { signal: ac.signal });

    sprite.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || isTeleporting) return;
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      const curRect = sprite.getBoundingClientRect();
      origRight = Math.round(window.innerWidth - curRect.right);
      origBottom = Math.round(window.innerHeight - curRect.bottom);
      mover.classList.add('agy-pet-dragging');
      sprite.setPointerCapture(e.pointerId);
    }, { signal: ac.signal });

    sprite.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
      if (!dragMoved) return;
      roamX = 0;
      mover.style.transform = 'translate3d(0, 0, 0)';
      root.style.left = '';
      root.style.top = '';
      const nextRight = Math.max(6, Math.min(window.innerWidth - petSize - 6, origRight - dx));
      const nextBottom = Math.max(6, Math.min(window.innerHeight - petSize - 6, origBottom - dy));
      root.style.right = `${Math.round(nextRight)}px`;
      root.style.bottom = `${Math.round(nextBottom)}px`;
    }, { signal: ac.signal });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      mover.classList.remove('agy-pet-dragging');
      if (dragMoved) {
        const curSt = getState();
        const savedRight = Math.round(parseFloat(root.style.right) || 22);
        const savedBottom = Math.round(parseFloat(root.style.bottom) || 18);
        roamX = 0;
        mover.style.transform = 'translate3d(0, 0, 0)';
        syncOverlayAlign();
        applyTheme({ petConfig: { ...curSt.petConfig, posRight: savedRight, posBottom: savedBottom } });
      } else {
        const now = Date.now();
        lastActivity = now;
        manualSleep = false;
        recentClicks.push(now);
        recentClicks = recentClicks.filter(t => now - t < 1400);
        if (recentClicks.length >= 4) {
          recentClicks = [];
          triggerTempState('tickle', 1000);
          spawnParticle('💦', -10);
          setTimeout(() => spawnParticle('✦', 10), 120);
          showPetBubble(pickPetLine(pc, 'tickle'), 1900);
          addBondExp(2);
        } else {
          triggerTempState('happy', 1100);
          spawnParticle('♥', -8);
          setTimeout(() => spawnParticle('✦', 10), 140);
          showPetBubble(pickPetLine(pc, 'pet'), 1800);
          addBondExp(1);
        }
      }
    };
    sprite.addEventListener('pointerup', endDrag, { signal: ac.signal });
    sprite.addEventListener('pointercancel', endDrag, { signal: ac.signal });

    // Smart 2.5s context heartbeat (0% idle CPU)
    window.__AGY_PET_INTERVAL__ = setInterval(() => {
      if (document.hidden || isDragging || isTeleporting || state === 'happy' || state === 'tickle' || state === 'eat') return;
      const now = Date.now();

      // Track active work duration for 45-min wellness reminder
      if (pc.wellnessReminder) {
        if (now - lastActivity < 300000) {
          activeWorkSec += 2.5;
          if (activeWorkSec >= 45 * 60) {
            activeWorkSec = 0;
            triggerTempState('happy', 1200);
            spawnParticle('💧', 0);
            showPetBubble(pickPetLine(pc, 'wellness'), 4200);
          }
        } else {
          activeWorkSec = 0;
        }
      }

      // Detect AI streaming lifecycle (thinking -> long thinking -> completed celebration!)
      const aiStreaming = Boolean(document.querySelector('.shimmer-text-mask'));
      if (aiStreaming) {
        lastActivity = now;
        manualSleep = false;
        if (!streamStartMs) {
          streamStartMs = now;
          longStreamNotified = false;
        }
        if (state !== 'thinking') {
          setPetState('thinking');
          if (pc.speech && Math.random() < 0.45) showPetBubble(pickPetLine(pc, 'thinking'), 1600);
        } else if (!longStreamNotified && now - streamStartMs > 25000) {
          longStreamNotified = true;
          showPetBubble(pickPetLine(pc, 'thinkingLong'), 2400);
        }
        return;
      } else if (streamStartMs) {
        const dur = now - streamStartMs;
        streamStartMs = 0;
        longStreamNotified = false;
        if (dur >= 3000) {
          triggerTempState('happy', 1300);
          spawnParticle('✨', -6);
          setTimeout(() => spawnParticle('✦', 8), 160);
          showPetBubble(pickPetLine(pc, 'completed'), 2800);
          addBondExp(2);
          return;
        } else if (state === 'thinking') {
          setPetState('idle');
        }
      }

      // Detect pending user approval / question prompt inside chat
      const promptBtn = document.querySelector('[data-main-content-body="true"] button[data-testid*="approve"], [data-main-content-body="true"] button[data-testid*="proceed"]');
      if (promptBtn) {
        const sig = promptBtn.textContent + '|' + Math.round(promptBtn.getBoundingClientRect().top);
        if (sig !== lastAlertSig) {
          lastAlertSig = sig;
          triggerTempState('alert', 1600);
          spawnParticle('👀', 0);
          showPetBubble(pickPetLine(pc, 'attention'), 2800);
          return;
        }
      } else {
        lastAlertSig = '';
      }

      if (state === 'typing' && now - lastActivity > 1800) {
        setPetState('idle');
      }
      if (manualSleep || now - lastActivity > 35000) {
        if (state !== 'sleep') {
          setPetState('sleep');
          if (pc.speech) showPetBubble(pickPetLine(pc, 'sleep'), 2000);
        } else if (pc.speech && Math.random() < 0.25) {
          spawnParticle('z', 6);
        }
        return;
      }
      // Door Pathway occasional teleportation or gentle corner roaming (avoids split embedded browser pane)
      const hasHole = document.body.getAttribute('data-has-browser-hole') === 'true';
      if (canTeleport && pc.roam && state === 'idle' && !isTeleporting && now - lastTeleportMs > 22000 && Math.random() < 0.34) {
        triggerDoorTeleport(false);
        return;
      }
      if (pc.roam && !hasHole && state === 'idle' && Math.random() < 0.24) {
        const curRect = sprite.getBoundingClientRect();
        const dirSign = curRect.left < window.innerWidth * 0.35 ? 1 : -1;
        const nextX = roamX === 0 ? dirSign * (45 + Math.round(Math.random() * 85)) : 0;
        walkToX(nextX, 1);
      }
    }, 2500);
  }

  function syncTitleBarOverlay(stOverride) {
    const st = stOverride || getState();
    const allTh = getAllThemes(st);
    const baseTh = allTh[st.themeName] || allTh[DEFAULT_THEME_KEY] || {};
    const activeTh = (st.customPalette && st.customPalette.enabled) ? buildThemeFromPalette(baseTh, st.customPalette) : baseTh;
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({
          color: st.wpEnabled ? '#00000000' : '#111114',
          symbolColor: (st.wpEnabled && activeTh.isLight) ? '#0f172a' : '#f8fafc'
        });
      } catch (e) {}
    }
  }

  function clearTitleBarTimers() {
    if (Array.isArray(window.__AGY_TBO_TIMERS__)) {
      window.__AGY_TBO_TIMERS__.forEach(id => clearTimeout(id));
    }
    window.__AGY_TBO_TIMERS__ = [];
  }

  function scheduleTitleBarSync(stOverride) {
    clearTitleBarTimers();
    const st = stOverride || getState();
    syncTitleBarOverlay(st);
    [300, 900, 2000, 4000, 7000].forEach(ms => {
      window.__AGY_TBO_TIMERS__.push(setTimeout(() => syncTitleBarOverlay(), ms));
    });
  }

  function removeCustomTheme() {
    clearTitleBarTimers();
    destroyChatPet();
    destroyRoofPet();
    const portalLayer = document.getElementById('agy-pet-portal-layer');
    if (portalLayer) portalLayer.remove();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_MODAL_OBSERVER__) {
      try { window.__AGY_MODAL_OBSERVER__.disconnect(); } catch (e) {}
      window.__AGY_MODAL_OBSERVER__ = null;
    }
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
      window.__AGY_SCROLL_AC__ = null;
    }
    window.__AGY_LAST_GLASS__ = null;
    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    const styleEl = document.getElementById('antigravity-custom-theme-active');
    if (styleEl) styleEl.remove();
    const navBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (navBtn) navBtn.remove();
    const settingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (settingsBtn) settingsBtn.remove();
    const modal = document.getElementById('agy-custom-theme-modal-backdrop');
    if (modal) modal.remove();
    const pxModal = document.getElementById('agy-pixel-studio-backdrop');
    if (pxModal) pxModal.remove();
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => {
      delete el.dataset.agyScrollBound;
      el.classList.remove('agy-scrolled');
    });
    const shell = document.querySelector('.agy-shell');
    if (shell) {
      delete shell.dataset.agyHoleActive;
      delete shell.dataset.agySideGlass;
      delete shell.dataset.agyTboMounted;
      ['--agy-hole-clip', '--agy-l-glass-bg', '--agy-wp-layers', '--agy-sidebar-w', '--agy-hdr-h', '--agy-side-l', '--agy-side-t', '--agy-side-r', '--agy-side-b'].forEach(prop => {
        shell.style.removeProperty(prop);
      });
    }
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({ color: '#111114', symbolColor: '#f8fafc' });
      } catch (e) {}
    }
  }

  window.__ANTIGRAVITY_APPLY_CUSTOM_THEME__ = applyTheme;
  window.__ANTIGRAVITY_REMOVE_CUSTOM_THEME__ = removeCustomTheme;
  window.__ANTIGRAVITY_OPEN_THEME_MODAL__ = openCustomThemeModal;

  function openPixelStudioModal(options) {
    const opts = options || {};
    const oldModal = document.getElementById('agy-pixel-studio-backdrop');
    if (oldModal) oldModal.remove();

    const stInit = getState();
    const allThInit = getAllThemes(stInit);
    const baseInit = allThInit[stInit.themeName] || allThInit[DEFAULT_THEME_KEY] || {};
    const th = (stInit.customPalette && stInit.customPalette.enabled) ? buildThemeFromPalette(baseInit, stInit.customPalette) : baseInit;
    const isLight = Boolean(th.isLight);
    const pText = isLight ? '#0f172a' : '#f4f4f5';
    const pMuted = isLight ? '#475569' : '#a1a1aa';
    const pBorder = isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)';
    const pBtnBg = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.08)';
    const pInputBg = isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(0, 0, 0, 0.38)';
    const pModalBg = th.modalBg || (isLight ? 'rgba(248, 250, 252, 0.98)' : 'rgba(16, 12, 14, 0.98)');

    let gridSize = [16, 24, 32, 48].includes(Number(opts.initialGridSize)) ? Number(opts.initialGridSize) : 32;
    let removeBg = opts.initialRemoveBg !== undefined ? Boolean(opts.initialRemoveBg) : true;
    let aiAlreadyCut = Boolean(opts.initialAiCut);
    let sourceRawDataUrl = String(opts.initialDataUrl || '');
    let bgTol = 34;
    let maxColors = 16;
    let autoOutline = false;
    let genWalk2Frame = true;
    let showGrid = true;
    let tool = 'pencil';
    let brushColor = '#f6ad55';
    let sourceImg = null;
    let undoStack = [];
    let isDrawing = false;
    let lastCell = null;
    let previewAnimId = 0;
    let previewTick = 0;

    const pixelCanvas = document.createElement('canvas');
    pixelCanvas.width = gridSize;
    pixelCanvas.height = gridSize;
    const pctx = pixelCanvas.getContext('2d', { willReadFrequently: true });

    const backdrop = document.createElement('div');
    backdrop.id = 'agy-pixel-studio-backdrop';
    backdrop.style.cssText = 'position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(4,4,8,0.78);font-family:system-ui,-apple-system,sans-serif;';

    backdrop.innerHTML = `
      <div id="agy-pixel-studio-dialog" style="width:100%;max-width:780px;max-height:92vh;overflow-y:auto;background:${pModalBg};color:${pText};border:1.5px solid ${th.borderColor};border-radius:16px;box-shadow:0 24px 64px rgba(0,0,0,0.88);display:flex;flex-direction:column;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid ${pBorder};">
          <div>
            <div style="font-size:15.5px;font-weight:700;color:${pText};">🎨 Khung Pixel Studio (Custom ảnh Pixel Pet)</div>
            <div style="font-size:11.5px;color:${pMuted};">Chuyển ảnh/link sang pixel art sắc nét, xóa nền thừa và chấm sửa từng ô pixel trực tiếp.</div>
          </div>
          <button id="agy-px-close" type="button" style="width:28px;height:28px;border-radius:8px;background:${pBtnBg};border:1px solid ${pBorder};color:${pText};cursor:pointer;font-size:14px;">✕</button>
        </div>

        <div style="display:grid;grid-template-columns:368px 1fr;gap:16px;padding:16px 20px;align-items:start;">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="position:relative;width:352px;height:352px;border-radius:12px;overflow:hidden;border:1.5px solid ${th.borderColor};background:#18181b;align-self:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);">
              <canvas id="agy-px-display" width="352" height="352" style="width:352px;height:352px;display:block;cursor:crosshair;image-rendering:pixelated;touch-action:none;"></canvas>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="agy-px-tool" data-tool="pencil" title="Bút vẽ từng ô pixel" style="padding:5px 9px;border-radius:7px;font-size:11.5px;cursor:pointer;border:1px solid ${th.primary};background:${th.glow};color:${pText};">✏️ Bút</button>
              <button type="button" class="agy-px-tool" data-tool="eraser" title="Tẩy từng ô pixel" style="padding:5px 9px;border-radius:7px;font-size:11.5px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">🧽 Tẩy</button>
              <button type="button" class="agy-px-tool" data-tool="wand" title="Bấm vào mảng màu nền để xóa sạch cả mảng" style="padding:5px 9px;border-radius:7px;font-size:11.5px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">🪄 Xóa nền</button>
              <button type="button" class="agy-px-tool" data-tool="fill" title="Đổ màu vùng liền kề" style="padding:5px 9px;border-radius:7px;font-size:11.5px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">🪣 Đổ màu</button>
              <button type="button" class="agy-px-tool" data-tool="picker" title="Hút màu từ ảnh" style="padding:5px 9px;border-radius:7px;font-size:11.5px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">🧪 Hút màu</button>
              <input id="agy-px-color" type="color" value="${brushColor}" title="Chọn màu vẽ" style="width:30px;height:26px;border:1px solid ${pBorder};border-radius:6px;background:transparent;cursor:pointer;" />
            </div>

            <div id="agy-px-swatches" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;min-height:20px;"></div>

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;">
              <button id="agy-px-undo" type="button" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">↩️ Undo</button>
              <button id="agy-px-trim" type="button" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">✂️ Cắt sát</button>
              <button id="agy-px-flip" type="button" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">⇄ Lật ngang</button>
              <button id="agy-px-outline-btn" type="button" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${pBorder};background:${pBtnBg};color:${pText};">⬛ +Viền 1px</button>
              <button id="agy-px-ai-cutout" type="button" title="Dùng AI cục bộ (U2-NetP) tách người/vật thể khỏi ảnh nền phức tạp" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${th.primary};background:${th.glow};color:${pText};font-weight:600;">✨ Tách chủ thể AI</button>
              <button id="agy-px-clear" type="button" style="padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid rgba(239,68,68,0.35);background:rgba(239,68,68,0.12);color:${isLight ? '#b91c1c' : '#fca5a5'};">🗑️ Xóa</button>
              <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:${pMuted};cursor:pointer;">
                <input id="agy-px-grid-toggle" type="checkbox" checked style="accent-color:${th.primary};cursor:pointer;" />
                Lưới
              </label>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;min-width:0;">
            <div style="border:1px solid ${pBorder};border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;background:${pBtnBg};">
              <div style="font-size:12px;font-weight:600;color:${pText};">1. Nạp ảnh vào khung Pixel</div>
              <div style="display:flex;gap:6px;align-items:center;">
                <input id="agy-px-url" type="url" placeholder="Dán link ảnh https://..." style="flex:1;min-width:0;background:${pInputBg};color:${pText};border:1px solid ${pBorder};border-radius:6px;padding:5px 8px;font-size:11.5px;outline:none;" />
                <button id="agy-px-url-load" type="button" style="padding:5px 9px;border-radius:6px;background:${th.primary};color:#090d16;font-weight:600;border:none;font-size:11.5px;cursor:pointer;white-space:nowrap;">Nạp link</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <label style="padding:4px 9px;border-radius:6px;background:${pBtnBg};border:1px solid ${th.borderColor};color:${pText};font-size:11.5px;cursor:pointer;">
                  Upload file từ máy
                  <input id="agy-px-file" type="file" accept="image/png,image/webp,image/jpeg,image/gif,image/svg+xml" style="display:none;" />
                </label>
                <span id="agy-px-status" style="font-size:11px;color:${th.primary};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
              </div>
            </div>

            <div style="border:1px solid ${pBorder};border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:9px;background:${pBtnBg};">
              <div style="font-size:12px;font-weight:600;color:${pText};">2. Tự động chuyển thành Pixel Art</div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-size:11.5px;color:${pMuted};">Khung lưới:</span>
                ${[16, 24, 32, 48].map(sz => `<button type="button" class="agy-px-grid-btn" data-sz="${sz}" style="padding:3px 8px;border-radius:6px;font-size:11.5px;cursor:pointer;border:1px solid ${sz === gridSize ? th.primary : pBorder};background:${sz === gridSize ? th.glow : 'transparent'};color:${pText};">${sz}×${sz}</button>`).join('')}
              </div>

              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-size:11.5px;color:${pMuted};">Bảng màu:</span>
                ${[{ k: 0, l: 'Gốc' }, { k: 32, l: '32 màu' }, { k: 16, l: '16 màu' }, { k: 8, l: '8 màu' }].map(pal => `<button type="button" class="agy-px-pal-btn" data-pal="${pal.k}" style="padding:3px 8px;border-radius:6px;font-size:11.5px;cursor:pointer;border:1px solid ${pal.k === maxColors ? th.primary : pBorder};background:${pal.k === maxColors ? th.glow : 'transparent'};color:${pText};">${pal.l}</button>`).join('')}
              </div>

              <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:${pText};cursor:pointer;">
                <input id="agy-px-rmbg" type="checkbox" ${removeBg ? 'checked' : ''} style="accent-color:${th.primary};cursor:pointer;" />
                Tự tách chủ thể (AI / nền đơn sắc)
              </label>

              <label style="display:flex;align-items:center;gap:8px;font-size:11.5px;color:${pMuted};">
                Độ nhạy tách nền
                <input id="agy-px-tol" type="range" min="10" max="75" value="${bgTol}" style="flex:1;accent-color:${th.primary};cursor:pointer;" />
                <span id="agy-px-tol-val" style="min-width:26px;color:${pText};">${bgTol}</span>
              </label>

              <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                <label style="display:flex;align-items:center;gap:5px;font-size:11.5px;color:${pText};cursor:pointer;">
                  <input id="agy-px-auto-outline" type="checkbox" ${autoOutline ? 'checked' : ''} style="accent-color:${th.primary};cursor:pointer;" />
                  Tự thêm viền đen 1px
                </label>
                <label style="display:flex;align-items:center;gap:5px;font-size:11.5px;color:${pText};cursor:pointer;">
                  <input id="agy-px-walk2" type="checkbox" ${genWalk2Frame ? 'checked' : ''} style="accent-color:${th.primary};cursor:pointer;" />
                  Tạo dáng đi 2 frame
                </label>
              </div>
            </div>

            <div style="border:1px solid ${pBorder};border-radius:10px;padding:10px 12px;display:flex;align-items:center;gap:14px;background:${pBtnBg};">
              <div style="width:78px;height:66px;border-radius:9px;background:linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(15,23,42,0.75) 100%);border:1px solid ${th.borderColor};display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:6px;flex-shrink:0;position:relative;overflow:hidden;">
                <canvas id="agy-px-preview" width="48" height="48" style="width:48px;height:48px;image-rendering:pixelated;"></canvas>
                <div style="width:62px;height:4px;border-radius:999px;background:${th.primary};opacity:0.7;"></div>
              </div>
              <div style="font-size:11.5px;color:${pMuted};line-height:1.45;">
                <div style="font-weight:600;color:${pText};margin-bottom:2px;">Xem trước trên nóc khung chat</div>
                Dùng <b>🪄 Xóa nền</b> rồi bấm vào phần thừa để tẩy nhanh cả mảng, hoặc <b>✏️ Bút</b> để vẽ thêm chi tiết.
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;align-items:center;gap:10px;padding:12px 20px;border-top:1px solid ${pBorder};">
          <button id="agy-px-cancel" type="button" style="padding:7px 14px;border-radius:8px;background:${pBtnBg};border:1px solid ${pBorder};color:${pText};font-size:12.5px;cursor:pointer;">Hủy</button>
          <button id="agy-px-apply" type="button" style="padding:7px 16px;border-radius:8px;background:${th.primary};border:none;color:#090d16;font-weight:700;font-size:12.5px;cursor:pointer;">Áp dụng cho Pixel Pet</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const displayCanvas = backdrop.querySelector('#agy-px-display');
    const dctx = displayCanvas.getContext('2d');
    const previewCanvas = backdrop.querySelector('#agy-px-preview');
    const prctx = previewCanvas.getContext('2d');
    const swatchesEl = backdrop.querySelector('#agy-px-swatches');
    const colorInput = backdrop.querySelector('#agy-px-color');
    const statusEl = backdrop.querySelector('#agy-px-status');
    const urlInput = backdrop.querySelector('#agy-px-url');
    const urlLoadBtn = backdrop.querySelector('#agy-px-url-load');
    const fileInput = backdrop.querySelector('#agy-px-file');
    const rmbgEl = backdrop.querySelector('#agy-px-rmbg');
    const tolEl = backdrop.querySelector('#agy-px-tol');
    const tolValEl = backdrop.querySelector('#agy-px-tol-val');
    const autoOutlineEl = backdrop.querySelector('#agy-px-auto-outline');
    const walk2El = backdrop.querySelector('#agy-px-walk2');
    const gridToggleEl = backdrop.querySelector('#agy-px-grid-toggle');

    function setPxStatus(msg, isErr) {
      if (!statusEl) return;
      statusEl.textContent = msg || '';
      statusEl.style.color = isErr ? (isLight ? '#b91c1c' : '#fca5a5') : th.primary;
    }

    function pushUndo() {
      try {
        undoStack.push(pctx.getImageData(0, 0, gridSize, gridSize));
        if (undoStack.length > 20) undoStack.shift();
      } catch (e) {}
    }

    function rebuildSwatches() {
      if (!swatchesEl) return;
      const imgData = pctx.getImageData(0, 0, gridSize, gridSize);
      const d = imgData.data;
      const counts = new Map();
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        const hex = rgbToHex(d[i], d[i + 1], d[i + 2]);
        counts.set(hex, (counts.get(hex) || 0) + 1);
      }
      const top = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10).map(e => e[0]);
      if (top.length === 0) {
        top.push('#18181b', '#ffffff', '#f6ad55', '#f472b6', '#60a5fa', '#4ade80', '#ef4444', '#facc15');
      }
      swatchesEl.innerHTML = top.map(hex => `<button type="button" class="agy-px-sw" data-hex="${hex}" title="${hex}" style="width:18px;height:18px;border-radius:4px;border:1.5px solid ${hex === brushColor ? th.primary : pBorder};background:${hex};cursor:pointer;padding:0;"></button>`).join('');
      swatchesEl.querySelectorAll('.agy-px-sw').forEach(btn => {
        btn.addEventListener('click', () => {
          brushColor = btn.dataset.hex || brushColor;
          if (colorInput) colorInput.value = brushColor;
          setActiveTool('pencil');
          rebuildSwatches();
        });
      });
    }

    function renderDisplay() {
      const W = displayCanvas.width;
      const H = displayCanvas.height;
      const cell = W / gridSize;
      dctx.clearRect(0, 0, W, H);
      const chk = Math.max(8, Math.round(cell / 2));
      for (let y = 0; y < H; y += chk) {
        for (let x = 0; x < W; x += chk) {
          dctx.fillStyle = (((x / chk) + (y / chk)) % 2 === 0) ? '#25252b' : '#1b1b20';
          dctx.fillRect(x, y, chk, chk);
        }
      }
      dctx.imageSmoothingEnabled = false;
      dctx.drawImage(pixelCanvas, 0, 0, W, H);
      if (showGrid && cell >= 6) {
        dctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
        dctx.lineWidth = 1;
        dctx.beginPath();
        for (let i = 1; i < gridSize; i++) {
          const p = Math.round(i * cell) + 0.5;
          dctx.moveTo(p, 0);
          dctx.lineTo(p, H);
          dctx.moveTo(0, p);
          dctx.lineTo(W, p);
        }
        dctx.stroke();
      }
      renderPreviewFrame(previewTick % 2 === 1 && genWalk2Frame);
    }

    function renderPreviewFrame(lifted) {
      const pw = previewCanvas.width;
      const ph = previewCanvas.height;
      prctx.clearRect(0, 0, pw, ph);
      prctx.imageSmoothingEnabled = false;
      const dy = lifted ? -2 : 0;
      prctx.drawImage(pixelCanvas, 0, dy, pw, ph);
    }

    function pixelateFromSource() {
      if (!sourceImg) {
        renderDisplay();
        rebuildSwatches();
        return;
      }
      pixelCanvas.width = gridSize;
      pixelCanvas.height = gridSize;
      pctx.clearRect(0, 0, gridSize, gridSize);

      const natW = sourceImg.naturalWidth || 128;
      const natH = sourceImg.naturalHeight || 128;
      const maxW = 384;
      const wScale = Math.max(natW, natH) > maxW ? (maxW / Math.max(natW, natH)) : 1;
      const wW = Math.max(1, Math.round(natW * wScale));
      const wH = Math.max(1, Math.round(natH * wScale));
      const work = document.createElement('canvas');
      work.width = wW;
      work.height = wH;
      const wctx = work.getContext('2d', { willReadFrequently: true });
      wctx.clearRect(0, 0, wW, wH);
      wctx.drawImage(sourceImg, 0, 0, wW, wH);
      const wData = wctx.getImageData(0, 0, wW, wH);

      if (removeBg && !aiAlreadyCut) {
        removeSolidBorderBg(wData, bgTol);
        wctx.putImageData(wData, 0, 0);
      }

      const bounds = findOpaqueBounds(wData, 14) || { minX: 0, minY: 0, width: wW, height: wH };
      const margin = autoOutline ? 1 : 0;
      const avail = Math.max(4, gridSize - margin * 2);
      const scale = Math.min(avail / bounds.width, avail / bounds.height);
      const dw = Math.max(1, Math.round(bounds.width * scale));
      const dh = Math.max(1, Math.round(bounds.height * scale));
      const dx = Math.floor((gridSize - dw) / 2);
      const dy = gridSize - margin - dh;

      pctx.imageSmoothingEnabled = true;
      pctx.imageSmoothingQuality = 'medium';
      pctx.drawImage(work, bounds.minX, bounds.minY, bounds.width, bounds.height, dx, dy, dw, dh);

      const pxData = pctx.getImageData(0, 0, gridSize, gridSize);
      const pd = pxData.data;
      for (let i = 0; i < pd.length; i += 4) {
        if (pd[i + 3] < 110) {
          pd[i + 3] = 0;
        } else {
          pd[i + 3] = 255;
        }
      }
      if (maxColors > 0) quantizePixelBuffer(pxData, maxColors);
      if (autoOutline) addPixelOutline(pxData, [18, 14, 22]);
      pctx.putImageData(pxData, 0, 0);
      undoStack = [];
      pushUndo();
      renderDisplay();
      rebuildSwatches();
    }

    function loadSourceDataUrl(dataUrl, label, isAiCut) {
      if (!dataUrl) return;
      sourceRawDataUrl = dataUrl;
      aiAlreadyCut = Boolean(isAiCut);
      const img = new Image();
      img.onload = () => {
        sourceImg = img;
        pixelateFromSource();
        setPxStatus(label || `Đã nạp ảnh (${img.naturalWidth}×${img.naturalHeight})`, false);
      };
      img.onerror = () => setPxStatus('Không đọc được ảnh này.', true);
      img.src = dataUrl;
    }

    async function runAiCutoutInsideStudio(rawDataUrl, rawUrl) {
      if (!hasDaemonAiRemoveBg()) {
        setPxStatus('Chưa kết nối AI tách chủ thể — hãy khởi động lại Antigravity để bật.', true);
        return false;
      }
      setPxStatus('✨ Đang tách chủ thể bằng AI...', false);
      const res = await removeSubjectBackgroundRemote({
        dataUrl: rawDataUrl || '',
        url: rawUrl || '',
        maxDim: 384,
        preferPng: true,
        force: true,
        pad: 2
      });
      if (res && res.ok && res.dataUrl) {
        loadSourceDataUrl(res.dataUrl, `✨ Đã tách chủ thể AI (${res.width}×${res.height})!`, true);
        return true;
      }
      setPxStatus((res && res.error) ? res.error : 'Tách chủ thể AI thất bại.', true);
      return false;
    }

    function setActiveTool(nextTool) {
      tool = nextTool;
      backdrop.querySelectorAll('.agy-px-tool').forEach(btn => {
        const act = btn.dataset.tool === tool;
        btn.style.borderColor = act ? th.primary : pBorder;
        btn.style.background = act ? th.glow : pBtnBg;
      });
    }

    function getCellFromEvent(e) {
      const rect = displayCanvas.getBoundingClientRect();
      const x = Math.floor(((e.clientX - rect.left) / rect.width) * gridSize);
      const y = Math.floor(((e.clientY - rect.top) / rect.height) * gridSize);
      if (x < 0 || y < 0 || x >= gridSize || y >= gridSize) return null;
      return { x, y };
    }

    function paintCell(x, y) {
      if (tool === 'pencil') {
        pctx.fillStyle = brushColor;
        pctx.fillRect(x, y, 1, 1);
      } else if (tool === 'eraser') {
        pctx.clearRect(x, y, 1, 1);
      }
    }

    function paintLine(a, b) {
      let x0 = a.x, y0 = a.y, x1 = b.x, y1 = b.y;
      const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1;
      const sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      while (true) {
        paintCell(x0, y0);
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
      }
    }

    function floodAction(startX, startY, mode) {
      const imgData = pctx.getImageData(0, 0, gridSize, gridSize);
      const d = imgData.data;
      const startIdx = (startY * gridSize + startX) * 4;
      const sr = d[startIdx], sg = d[startIdx + 1], sb = d[startIdx + 2], sa = d[startIdx + 3];
      if (mode === 'wand' && sa === 0) return;
      const [fr, fg, fb] = parseHexRgb(brushColor, [246, 173, 85]);
      if (mode === 'fill' && sa >= 128 && sr === fr && sg === fg && sb === fb) return;
      const tol = mode === 'wand' ? bgTol : 10;
      const visited = new Uint8Array(gridSize * gridSize);
      const queue = [startY * gridSize + startX];
      visited[queue[0]] = 1;
      let head = 0;
      while (head < queue.length) {
        const p = queue[head++];
        const x = p % gridSize;
        const y = (p - x) / gridSize;
        const idx = p * 4;
        if (mode === 'wand') {
          d[idx + 3] = 0;
        } else {
          d[idx] = fr; d[idx + 1] = fg; d[idx + 2] = fb; d[idx + 3] = 255;
        }
        const neigh = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
        for (let i = 0; i < 4; i++) {
          const nx = neigh[i][0], ny = neigh[i][1];
          if (nx < 0 || ny < 0 || nx >= gridSize || ny >= gridSize) continue;
          const np = ny * gridSize + nx;
          if (visited[np]) continue;
          const ni = np * 4;
          const na = d[ni + 3];
          const same = sa < 64
            ? (na < 64)
            : (na >= 64 && Math.max(Math.abs(d[ni] - sr), Math.abs(d[ni + 1] - sg), Math.abs(d[ni + 2] - sb)) <= tol);
          if (same) {
            visited[np] = 1;
            queue.push(np);
          }
        }
      }
      pctx.putImageData(imgData, 0, 0);
      pushUndo();
      renderDisplay();
      rebuildSwatches();
    }

    displayCanvas.addEventListener('pointerdown', (e) => {
      const cell = getCellFromEvent(e);
      if (!cell) return;
      if (tool === 'picker') {
        const px = pctx.getImageData(cell.x, cell.y, 1, 1).data;
        if (px[3] >= 64) {
          brushColor = rgbToHex(px[0], px[1], px[2]);
          if (colorInput) colorInput.value = brushColor;
          setActiveTool('pencil');
          rebuildSwatches();
        }
        return;
      }
      if (tool === 'wand' || tool === 'fill') {
        floodAction(cell.x, cell.y, tool);
        return;
      }
      isDrawing = true;
      lastCell = cell;
      try { displayCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      paintCell(cell.x, cell.y);
      renderDisplay();
    });

    displayCanvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      const cell = getCellFromEvent(e);
      if (!cell) return;
      if (lastCell) paintLine(lastCell, cell);
      else paintCell(cell.x, cell.y);
      lastCell = cell;
      renderDisplay();
    });

    const endDraw = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastCell = null;
      pushUndo();
      rebuildSwatches();
    };
    displayCanvas.addEventListener('pointerup', endDraw);
    displayCanvas.addEventListener('pointercancel', endDraw);

    backdrop.querySelectorAll('.agy-px-tool').forEach(btn => {
      btn.addEventListener('click', () => setActiveTool(btn.dataset.tool || 'pencil'));
    });
    if (colorInput) {
      colorInput.addEventListener('input', () => {
        brushColor = colorInput.value;
        if (tool === 'eraser' || tool === 'wand') setActiveTool('pencil');
      });
    }

    backdrop.querySelectorAll('.agy-px-grid-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextSz = parseInt(btn.dataset.sz, 10) || 32;
        if (nextSz === gridSize) return;
        const prevSnapshot = document.createElement('canvas');
        prevSnapshot.width = gridSize;
        prevSnapshot.height = gridSize;
        prevSnapshot.getContext('2d').drawImage(pixelCanvas, 0, 0);
        gridSize = nextSz;
        backdrop.querySelectorAll('.agy-px-grid-btn').forEach(b => {
          const act = parseInt(b.dataset.sz, 10) === gridSize;
          b.style.borderColor = act ? th.primary : pBorder;
          b.style.background = act ? th.glow : 'transparent';
        });
        if (sourceImg) {
          pixelateFromSource();
        } else {
          pixelCanvas.width = gridSize;
          pixelCanvas.height = gridSize;
          pctx.imageSmoothingEnabled = false;
          pctx.drawImage(prevSnapshot, 0, 0, gridSize, gridSize);
          pushUndo();
          renderDisplay();
        }
      });
    });

    backdrop.querySelectorAll('.agy-px-pal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        maxColors = parseInt(btn.dataset.pal, 10) || 0;
        backdrop.querySelectorAll('.agy-px-pal-btn').forEach(b => {
          const act = (parseInt(b.dataset.pal, 10) || 0) === maxColors;
          b.style.borderColor = act ? th.primary : pBorder;
          b.style.background = act ? th.glow : 'transparent';
        });
        if (sourceImg) {
          pixelateFromSource();
        } else if (maxColors > 0) {
          const id = pctx.getImageData(0, 0, gridSize, gridSize);
          quantizePixelBuffer(id, maxColors);
          pctx.putImageData(id, 0, 0);
          pushUndo();
          renderDisplay();
          rebuildSwatches();
        }
      });
    });

    if (rmbgEl) {
      rmbgEl.addEventListener('change', () => {
        removeBg = rmbgEl.checked;
        if (sourceImg) pixelateFromSource();
      });
    }
    if (tolEl) {
      tolEl.addEventListener('input', () => {
        bgTol = parseInt(tolEl.value, 10) || 34;
        if (tolValEl) tolValEl.textContent = String(bgTol);
        if (sourceImg && removeBg) pixelateFromSource();
      });
    }
    if (autoOutlineEl) {
      autoOutlineEl.addEventListener('change', () => {
        autoOutline = autoOutlineEl.checked;
        if (sourceImg) pixelateFromSource();
      });
    }
    if (walk2El) {
      walk2El.addEventListener('change', () => {
        genWalk2Frame = walk2El.checked;
        renderDisplay();
      });
    }
    if (gridToggleEl) {
      gridToggleEl.addEventListener('change', () => {
        showGrid = gridToggleEl.checked;
        renderDisplay();
      });
    }

    backdrop.querySelector('#agy-px-undo').addEventListener('click', () => {
      if (undoStack.length <= 1) return;
      undoStack.pop();
      const prev = undoStack[undoStack.length - 1];
      if (prev && prev.width === gridSize && prev.height === gridSize) {
        pctx.putImageData(prev, 0, 0);
        renderDisplay();
        rebuildSwatches();
      }
    });

    backdrop.querySelector('#agy-px-trim').addEventListener('click', () => {
      const id = pctx.getImageData(0, 0, gridSize, gridSize);
      const b = findOpaqueBounds(id, 14);
      if (!b) return;
      const tmp = document.createElement('canvas');
      tmp.width = b.width;
      tmp.height = b.height;
      tmp.getContext('2d').drawImage(pixelCanvas, b.minX, b.minY, b.width, b.height, 0, 0, b.width, b.height);
      const scale = Math.min(gridSize / b.width, gridSize / b.height);
      const dw = Math.max(1, Math.round(b.width * scale));
      const dh = Math.max(1, Math.round(b.height * scale));
      const dx = Math.floor((gridSize - dw) / 2);
      const dy = gridSize - dh;
      pctx.clearRect(0, 0, gridSize, gridSize);
      pctx.imageSmoothingEnabled = false;
      pctx.drawImage(tmp, 0, 0, b.width, b.height, dx, dy, dw, dh);
      pushUndo();
      renderDisplay();
      setPxStatus('Đã cắt sát & căn chân xuống đáy!', false);
    });

    backdrop.querySelector('#agy-px-flip').addEventListener('click', () => {
      const tmp = document.createElement('canvas');
      tmp.width = gridSize;
      tmp.height = gridSize;
      const tctx = tmp.getContext('2d');
      tctx.translate(gridSize, 0);
      tctx.scale(-1, 1);
      tctx.drawImage(pixelCanvas, 0, 0);
      pctx.clearRect(0, 0, gridSize, gridSize);
      pctx.drawImage(tmp, 0, 0);
      pushUndo();
      renderDisplay();
    });

    backdrop.querySelector('#agy-px-outline-btn').addEventListener('click', () => {
      const id = pctx.getImageData(0, 0, gridSize, gridSize);
      addPixelOutline(id, [18, 14, 22]);
      pctx.putImageData(id, 0, 0);
      pushUndo();
      renderDisplay();
      rebuildSwatches();
    });

    backdrop.querySelector('#agy-px-ai-cutout').addEventListener('click', async () => {
      if (!sourceRawDataUrl) {
        setPxStatus('Hãy nạp 1 ảnh hoặc link trước khi tách chủ thể AI.', true);
        return;
      }
      await runAiCutoutInsideStudio(sourceRawDataUrl, '');
    });

    backdrop.querySelector('#agy-px-clear').addEventListener('click', () => {
      sourceImg = null;
      sourceRawDataUrl = '';
      aiAlreadyCut = false;
      pctx.clearRect(0, 0, gridSize, gridSize);
      pushUndo();
      renderDisplay();
      rebuildSwatches();
      setPxStatus('Đã xóa trống khung pixel.', false);
    });

    async function loadFromUrlInsideStudio() {
      const u = urlInput ? urlInput.value.trim() : '';
      if (!isValidImageUrl(u)) {
        setPxStatus('Link phải bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      if (removeBg && hasDaemonAiRemoveBg()) {
        const ok = await runAiCutoutInsideStudio('', u);
        if (ok) return;
      }
      setPxStatus('Đang tải ảnh từ link...', false);
      const res = await fetchRemoteImageAsDataUrl(u);
      if (!res.ok || !res.dataUrl) {
        setPxStatus(res.corsBlocked ? 'Host chặn CORS — hãy lưu ảnh rồi Upload.' : (res.error || 'Không tải được ảnh.'), true);
        return;
      }
      if (removeBg && hasDaemonAiRemoveBg()) {
        const ok2 = await runAiCutoutInsideStudio(res.dataUrl, '');
        if (ok2) return;
      }
      loadSourceDataUrl(res.dataUrl, 'Đã chuyển ảnh sang lưới Pixel!', false);
    }
    if (urlLoadBtn) urlLoadBtn.addEventListener('click', loadFromUrlInsideStudio);
    if (urlInput) {
      urlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          loadFromUrlInsideStudio();
        }
      });
    }
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = async () => {
          const dUrl = String(r.result || '');
          if (removeBg && hasDaemonAiRemoveBg()) {
            const ok = await runAiCutoutInsideStudio(dUrl, '');
            if (ok) return;
          }
          loadSourceDataUrl(dUrl, 'Đã nạp file vào khung Pixel!', false);
        };
        r.readAsDataURL(f);
        e.target.value = '';
      });
    }

    function closeStudio() {
      if (previewAnimId) clearInterval(previewAnimId);
      backdrop.remove();
    }

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeStudio();
    });
    backdrop.querySelector('#agy-px-close').addEventListener('click', closeStudio);
    backdrop.querySelector('#agy-px-cancel').addEventListener('click', closeStudio);

    backdrop.querySelector('#agy-px-apply').addEventListener('click', () => {
      const id = pctx.getImageData(0, 0, gridSize, gridSize);
      const b = findOpaqueBounds(id, 14);
      if (!b) {
        setPxStatus('Khung pixel đang trống — hãy nạp ảnh hoặc vẽ trước.', true);
        return;
      }
      const frameW = b.width;
      const frameH = b.height + (genWalk2Frame ? 1 : 0);
      const out = document.createElement('canvas');
      out.width = genWalk2Frame ? (frameW * 2) : frameW;
      out.height = frameH;
      const octx = out.getContext('2d');
      octx.imageSmoothingEnabled = false;
      octx.clearRect(0, 0, out.width, out.height);
      const baseTop = genWalk2Frame ? 1 : 0;
      octx.drawImage(pixelCanvas, b.minX, b.minY, b.width, b.height, 0, baseTop, b.width, b.height);
      if (genWalk2Frame) {
        // Frame 2: classic 1px cozy step bounce
        octx.drawImage(pixelCanvas, b.minX, b.minY, b.width, b.height, frameW, 0, b.width, b.height);
      }
      const pngUrl = out.toDataURL('image/png');
      if (typeof opts.onApply === 'function') {
        opts.onApply({
          dataUrl: pngUrl,
          spriteFrames: genWalk2Frame ? 2 : 1,
          width: out.width,
          height: out.height
        });
      }
      closeStudio();
    });

    previewAnimId = setInterval(() => {
      previewTick++;
      renderPreviewFrame(previewTick % 2 === 1 && genWalk2Frame);
    }, 380);

    if (opts.initialDataUrl) {
      loadSourceDataUrl(opts.initialDataUrl, aiAlreadyCut ? '✨ Đã tách chủ thể AI & chuyển sang lưới Pixel!' : 'Đã chuyển sang lưới Pixel!', aiAlreadyCut);
    } else {
      pushUndo();
      renderDisplay();
      rebuildSwatches();
    }
  }
  window.__ANTIGRAVITY_OPEN_PIXEL_STUDIO__ = openPixelStudioModal;

  function openCustomThemeModal() {
    const stInit = getState();
    const allThInit = getAllThemes(stInit);
    const baseInit = allThInit[stInit.themeName] || allThInit[DEFAULT_THEME_KEY] || {};
    const initTheme = (stInit.customPalette && stInit.customPalette.enabled) ? buildThemeFromPalette(baseInit, stInit.customPalette) : baseInit;
    const modalLight = Boolean(initTheme.isLight);
    // Lazy-load user_assets thumbnails for saved custom presets only when modal opens
    if (stInit.customPresets && typeof stInit.customPresets === 'object') {
      const refs = [];
      for (const p of Object.values(stInit.customPresets)) {
        if (p && typeof p === 'object') {
          if (p.wallpaper) refs.push(p.wallpaper);
          if (p.userAvatar) refs.push(p.userAvatar);
          if (p.agentAvatar) refs.push(p.agentAvatar);
          if (p.sticker) refs.push(p.sticker);
        }
      }
      if (refs.length) requestUserAssets(refs);
    }
    let backdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'agy-custom-theme-modal-backdrop';
      backdrop.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px;
        background: rgba(8, 6, 12, 0.72);
      `;

      backdrop.innerHTML = `
        <div id="agy-custom-theme-modal-dialog" style="background: rgba(16, 12, 11, 0.97); border: 1.2px solid rgba(212, 148, 106, 0.35); border-radius: 16px; width: 100%; max-width: 820px; height: 82vh; max-height: 760px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px rgba(224, 142, 85, 0.25); font-family: system-ui, -apple-system, sans-serif;">
          <div id="agy-custom-theme-modal-header" style="display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 20px; border-bottom: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)'}; background: rgba(22, 16, 14, 0.85);">
            <div style="display: flex; align-items: center; gap: 9px; min-width: 0;">
              <span id="agy-theme-modal-title" style="font-size: 16px; font-weight: 700; color: ${modalLight ? '#0f172a' : '#f4f4f5'}; letter-spacing: -0.2px; white-space: nowrap;">Custom Theme Studio</span>
              <span id="agy-custom-theme-badge" style="font-size: 11px; padding: 2px 8px; border-radius: 9999px; background: rgba(224, 142, 85, 0.2); color: #e08e55; font-weight: 500; border: 1px solid rgba(224, 142, 85, 0.3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${THEME_KEYS.length} Preset${THEME_KEYS.length > 1 ? 's' : ''}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
              <button id="agy-export-btn" type="button" title="Sao chép cấu hình JSON" style="padding: 4px 9px; border-radius: 7px; background: ${modalLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.12)'}; color: ${modalLight ? '#334155' : '#d4d4d8'}; font-size: 11.5px; cursor: pointer; white-space: nowrap;">Export</button>
              <button id="agy-import-toggle" type="button" title="Nhập cấu hình JSON" style="padding: 4px 9px; border-radius: 7px; background: ${modalLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.12)'}; color: ${modalLight ? '#334155' : '#d4d4d8'}; font-size: 11.5px; cursor: pointer; white-space: nowrap;">Import</button>
              <button id="agy-reset-btn" type="button" title="Khôi phục mặc định" style="padding: 4px 9px; border-radius: 7px; background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(239, 68, 68, 0.35); color: ${modalLight ? '#b91c1c' : '#fca5a5'}; font-size: 11.5px; cursor: pointer; white-space: nowrap;">Reset</button>
              <button id="agy-theme-modal-close-btn" type="button" style="background: ${modalLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.1)'}; color: ${modalLight ? '#334155' : '#d4d4d8'}; cursor: pointer; width: 28px; height: 28px; border-radius: 7px; font-size: 14px; display: flex; align-items: center; justify-content: center; margin-left: 2px;">✕</button>
            </div>
          </div>
          <div id="agy-theme-modal-tabs" style="display: flex; align-items: center; gap: 6px; padding: 9px 20px; border-bottom: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)'}; overflow-x: auto; flex-shrink: 0;"></div>
          <div id="agy-import-box" style="display: none; flex-direction: column; gap: 8px; padding: 10px 20px; border-bottom: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)'}; flex-shrink: 0;">
            <textarea id="agy-import-text" rows="3" placeholder='Dán cấu hình JSON vào đây (vd: {"themeName":"WLOP Cosmic","dimming":65,...})' style="width: 100%; box-sizing: border-box; background: rgba(0,0,0,0.32); color: #f4f4f5; border: 1px solid rgba(255,255,255,0.16); border-radius: 8px; padding: 8px 10px; font-family: monospace; font-size: 12px; resize: vertical;"></textarea>
            <div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px;">
              <span id="agy-import-msg" style="font-size: 11.5px; color: #fca5a5;"></span>
              <button id="agy-import-apply" type="button" style="padding: 5px 12px; border-radius: 7px; background: #f6ad55; color: #090d16; font-weight: 600; font-size: 12px; border: none; cursor: pointer;">Apply JSON</button>
            </div>
          </div>
          <div id="agy-theme-modal-body" style="flex: 1; min-height: 0; overflow-y: auto;"></div>
        </div>
      `;

      document.body.appendChild(backdrop);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.style.display = 'none';
      });
      backdrop.querySelector('#agy-theme-modal-close-btn').addEventListener('click', () => {
        backdrop.style.display = 'none';
      });
      const keyOpts = window.__AGY_SCROLL_AC__ ? { signal: window.__AGY_SCROLL_AC__.signal } : undefined;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.style.display !== 'none') {
          backdrop.style.display = 'none';
        }
      }, keyOpts);
    }

    backdrop.style.display = 'flex';
    const body = backdrop.querySelector('#agy-theme-modal-body');
    renderThemePanels(body);
  }

  function renderThemePanels(container) {
    const prevInner = container.querySelector('#agy-theme-scroll-container');
    const savedScrollTop = Math.max(container.scrollTop || 0, prevInner ? (prevInner.scrollTop || 0) : 0);
    const st = getState();
    const allThemes = getAllThemes(st);
    const allThemeKeys = Object.keys(allThemes);
    const baseMainTheme = allThemes[st.themeName] || allThemes[DEFAULT_THEME_KEY];
    const mainTheme = (st.customPalette && st.customPalette.enabled)
      ? buildThemeFromPalette(baseMainTheme, st.customPalette)
      : baseMainTheme;
    const effUserAv = st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || '');
    const effAgentAv = st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || '');
    const effWpRaw = st.customWp || mainTheme.wallpaper || '';
    const effWpUrl = resolveAssetRef(effWpRaw);
    const activeWpPos = st.wpPosition || mainTheme.bgPosition || 'center center';
    const wpSourceBadge = st.customWp
      ? (/^https?:\/\//i.test(st.customWp) ? 'Link URL tùy chỉnh' : (st.customWp.startsWith('user-asset://') ? 'Đã lưu trên ổ đĩa' : 'Ảnh tải lên tùy chỉnh'))
      : (mainTheme.wallpaper ? 'Ảnh theo preset' : 'Nền CSS Gradient');
    const wpPreviewBg = effWpUrl
      ? `url('${safeCssUrl(effWpUrl)}') ${activeWpPos} / cover no-repeat`
      : (mainTheme.pureBg || mainTheme.bg);
    const keepWpChecked = Boolean(window.__AGY_KEEP_WP_ON_PRESET__);
    const WP_POSITIONS = [
      { val: 'center center', label: 'Giữa' },
      { val: 'center top', label: 'Trên' },
      { val: 'center bottom', label: 'Dưới' },
      { val: 'left center', label: 'Trái' },
      { val: 'right center', label: 'Phải' }
    ];
    const cb = st.customBubble || {};
    const cbEnabled = Boolean(cb.enabled);
    const cbBg1 = cb.bgColor || cssColorToHex(mainTheme.bg, '#241822');
    const cbBg2 = cb.bgColor2 || '';
    const cbBorder = cb.borderColor || mainTheme.primary || '#f6ad55';
    const cbText = cb.textColor || mainTheme.textColor || '#fffaf5';
    const cbOpacity = parseFiniteInt(cb.opacity, 90);
    const cbRadius = parseFiniteInt(cb.radius, 14);
    const cbBorderW = Number.isFinite(Number(cb.borderWidth)) ? Number(cb.borderWidth) : 1.2;

    const cc = st.customComposer || {};
    const ccEnabled = Boolean(cc.enabled);
    const ccBg = cc.bgColor || cssColorToHex(mainTheme.aiCardBg, '#16101a');
    const ccBorder = cc.borderColor || mainTheme.primary || '#f6ad55';
    const ccSyncBorder = cc.syncBorder !== false;
    const ccOpacity = parseFiniteInt(cc.opacity, 88);
    const ccRadius = parseFiniteInt(cc.radius, 16);
    const ccDoubleBorder = cc.doubleBorder !== false;
    const ccShowSticker = cc.showSticker !== false;
    const ccPillTone = cc.pillTone || 'auto';

    const pal = st.customPalette || {};
    const palPrimary = pal.primary || mainTheme.primary || '#f6ad55';
    const palSecondary = pal.secondary || mainTheme.secondary || '#a5b4fc';
    const palGlass = pal.glassColor || cssColorToHex(mainTheme.sidebarBg || mainTheme.overlayRgb, mainTheme.isLight ? '#f4f7fb' : '#140e16');
    const palAiCard = pal.aiCardColor || cssColorToHex(mainTheme.aiCardBg || mainTheme.overlayRgb, mainTheme.isLight ? '#ffffff' : '#140e16');
    const palIsLight = pal.enabled ? Boolean(pal.isLight) : Boolean(mainTheme.isLight);
    const isEditingCustomPreset = Boolean(st.customPresets && st.customPresets[st.themeName]);
    const petCfg = st.petConfig || DEFAULT_PET_CONFIG;
    const petCustomUrl = resolveAssetRef(petCfg.customImage || '');
    const petBond = getPetBondInfo(petCfg.bondExp);
    const petPersKey = PET_PERSONALITIES[petCfg.personality] ? petCfg.personality : 'gentle';
    const roofCfg = st.roofPetConfig || DEFAULT_ROOF_PET_CONFIG;
    const roofCustomUrl = resolveAssetRef(roofCfg.customImage || '');
    const roofSpeedKey = ['slow', 'normal', 'fast'].includes(roofCfg.walkSpeed) ? roofCfg.walkSpeed : 'normal';
    const roofSpriteFrames = [1, 2, 4, 6, 8].includes(Number(roofCfg.spriteFrames)) ? Number(roofCfg.spriteFrames) : 1;
    const storageModeText = hasDaemonAssetStorage()
      ? ((window.__AGY_DAEMON_CAPS__ && window.__AGY_DAEMON_CAPS__.transport === 'pipe') ? 'Zero-Port Pipe • Ổ đĩa user_assets/' : 'Ổ đĩa user_assets/')
      : 'Bộ nhớ trình duyệt';

    const badgeEl = document.getElementById('agy-custom-theme-badge');
    if (badgeEl) badgeEl.textContent = `${allThemeKeys.length} Presets • ${storageModeText}`;
    const isLightModal = Boolean(mainTheme.isLight);
    const mText = isLightModal ? '#0f172a' : '#f4f4f5';
    const mHeading = isLightModal ? '#0f172a' : '#ffffff';
    const mLabel = isLightModal ? '#334155' : '#d4d4d8';
    const mMuted = isLightModal ? '#475569' : '#a1a1aa';
    const mDivider = isLightModal ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)';
    const mBorder = isLightModal ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.12)';
    const mBtnBg = isLightModal ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.08)';
    const mCardBg = mainTheme.cardBg || (isLightModal ? 'rgba(255, 255, 255, 0.84)' : 'rgba(14, 12, 12, 0.78)');
    const mCardSelBg = mainTheme.cardSelectedBg || (isLightModal ? 'rgba(226, 232, 240, 0.90)' : 'rgba(42, 34, 30, 0.68)');
    const mCardSelBorder = isLightModal ? `1.5px solid ${mainTheme.primary}` : '1.5px solid #f4f4f5';
    const mInputBg = isLightModal ? 'rgba(15, 23, 42, 0.05)' : 'rgba(0, 0, 0, 0.35)';
    const modalTitleEl = document.getElementById('agy-theme-modal-title');
    if (modalTitleEl) modalTitleEl.style.color = mText;
    const modalHeaderEl = document.getElementById('agy-custom-theme-modal-header');
    if (modalHeaderEl) modalHeaderEl.style.borderBottomColor = mDivider;
    const modalCloseEl = document.getElementById('agy-theme-modal-close-btn');
    if (modalCloseEl) {
      modalCloseEl.style.background = mBtnBg;
      modalCloseEl.style.borderColor = mBorder;
      modalCloseEl.style.color = mLabel;
    }
    const hdrExportEl = document.getElementById('agy-export-btn');
    const hdrImportEl = document.getElementById('agy-import-toggle');
    const hdrResetEl = document.getElementById('agy-reset-btn');
    [hdrExportEl, hdrImportEl].forEach(el => {
      if (!el) return;
      el.style.background = mBtnBg;
      el.style.borderColor = mBorder;
      el.style.color = mText;
    });
    if (hdrResetEl) hdrResetEl.style.color = isLightModal ? '#b91c1c' : '#fca5a5';
    const importTextStyleEl = document.getElementById('agy-import-text');
    if (importTextStyleEl) {
      importTextStyleEl.style.background = mInputBg;
      importTextStyleEl.style.color = mText;
      importTextStyleEl.style.borderColor = mainTheme.borderColor;
    }
    const importApplyStyleEl = document.getElementById('agy-import-apply');
    if (importApplyStyleEl) importApplyStyleEl.style.background = mainTheme.primary;

    const STUDIO_TABS = [
      { id: 'themes', label: 'Giao diện', icon: '🎨', badge: String(allThemeKeys.length) },
      { id: 'media', label: 'Nền & Avatar', icon: '🖼️', badge: '' },
      { id: 'chat', label: 'Chat & Ô nhập', icon: '💬', badge: '' },
      { id: 'pet', label: 'Pet chính', icon: '🐾', dot: Boolean(petCfg.enabled) },
      { id: 'pixel', label: 'Pixel Pet', icon: '👾', dot: Boolean(roofCfg.enabled) }
    ];
    const activeTab = STUDIO_TABS.some(t => t.id === window.__AGY_ACTIVE_STUDIO_TAB__)
      ? window.__AGY_ACTIVE_STUDIO_TAB__
      : 'themes';
    window.__AGY_ACTIVE_STUDIO_TAB__ = activeTab;

    window.__AGY_STUDIO_DRAWERS__ = window.__AGY_STUDIO_DRAWERS__ || {};
    const drawers = window.__AGY_STUDIO_DRAWERS__;
    const openPaletteDrawer = drawers.palette !== undefined ? Boolean(drawers.palette) : Boolean(pal.enabled);
    const openBubbleDrawer = drawers.bubble !== undefined ? Boolean(drawers.bubble) : Boolean(cbEnabled);
    const openComposerDrawer = drawers.composer !== undefined ? Boolean(drawers.composer) : Boolean(ccEnabled);
    const openPetPersonaDrawer = Boolean(drawers.petPersona);

    const tabsBarEl = document.getElementById('agy-theme-modal-tabs');
    if (tabsBarEl) {
      tabsBarEl.style.borderBottomColor = mDivider;
      tabsBarEl.style.background = isLightModal ? 'rgba(241, 245, 249, 0.72)' : 'rgba(12, 10, 12, 0.52)';
      tabsBarEl.innerHTML = STUDIO_TABS.map(tab => {
        const isAct = tab.id === activeTab;
        const dotHtml = tab.dot ? `<span style="width: 6px; height: 6px; border-radius: 999px; background: ${mainTheme.primary}; display: inline-block;"></span>` : '';
        const badgeHtml = tab.badge ? `<span style="font-size: 10.5px; opacity: 0.78;">(${tab.badge})</span>` : '';
        return `<button type="button" class="agy-studio-tab-btn" data-tab="${tab.id}" style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 9px; font-size: 12.5px; font-weight: ${isAct ? '600' : '500'}; cursor: pointer; white-space: nowrap; transition: background-color 0.15s ease, border-color 0.15s ease; border: 1px solid ${isAct ? mainTheme.primary : 'transparent'}; background: ${isAct ? mainTheme.glow : 'transparent'}; color: ${isAct ? mHeading : mMuted};"><span>${tab.icon}</span><span>${tab.label}</span>${badgeHtml}${dotHtml}</button>`;
      }).join('');
      tabsBarEl.querySelectorAll('.agy-studio-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextTab = btn.dataset.tab || 'themes';
          if (nextTab === window.__AGY_ACTIVE_STUDIO_TAB__) return;
          window.__AGY_ACTIVE_STUDIO_TAB__ = nextTab;
          container.scrollTop = 0;
          renderThemePanels(container);
        });
      });
    }

    let tabBodyHtml = '';

    if (activeTab === 'themes') {
      tabBodyHtml = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
            <div>
              <div style="font-size: 15px; font-weight: 600; color: ${mHeading};">Chọn giao diện có sẵn (${allThemeKeys.length})</div>
              <div style="font-size: 12px; color: ${mMuted};">Bấm chọn để áp dụng ngay — ảnh tùy chỉnh được lưu gọn trong <code>user_assets/</code>.</div>
            </div>
            <span id="agy-preset-status" style="font-size: 11.5px; color: ${mainTheme.primary};"></span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${allThemeKeys.map(name => {
              const th = allThemes[name];
              const safeName = escapeHtml(name);
              const isSelected = name === st.themeName;
              const isCustom = Boolean(th.isCustomPreset);
              const thumbWpUrl = resolveAssetRef(th.wallpaper || '');
              const thumbBg = thumbWpUrl
                ? `linear-gradient(180deg, rgba(0,0,0,0.12), rgba(14,12,12,0.84)), url('${safeCssUrl(thumbWpUrl)}')`
                : (th.pureBg || th.bg);
              const thumbStickerUrl = resolveAssetRef(th.sticker || '');
              const thumbOrnamentStyle = th.isOrnament
                ? 'right: 10px; bottom: 8px; width: 72px; height: 22px; background-position: center;'
                : 'right: 12px; bottom: 4px; width: 38px; height: 34px; background-position: bottom center;';
              return `
                <div class="agy-preset-card" data-name="${safeName}" style="border-radius: 12px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${mCardBg}; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; transition: border-color 0.15s ease;">
                  <div style="height: 76px; width: 100%; background-image: ${thumbBg}; background-size: cover; background-position: ${th.bgPosition || 'center'}; position: relative; display: flex; align-items: flex-end; justify-content: space-between; padding: 8px 13px;">
                    ${thumbStickerUrl ? `<div style="position: absolute; ${thumbOrnamentStyle} background-image: url('${safeCssUrl(thumbStickerUrl)}'); background-size: contain; background-repeat: no-repeat; pointer-events: none;"></div>` : ''}
                    <span style="font-size: 13.5px; font-weight: 600; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.75); z-index: 2;">${safeName}</span>
                    ${isCustom ? `<span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 9999px; background: rgba(0,0,0,0.62); color: ${th.primary}; border: 1px solid rgba(255,255,255,0.2); z-index: 2;">Custom</span>` : ''}
                  </div>
                  <div style="padding: 9px 13px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span style="font-size: 11.5px; color: ${mMuted}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(th.concept || '')}</span>
                    <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                      ${isCustom ? `<button type="button" class="agy-preset-del-btn" data-del="${safeName}" title="Xóa preset này" style="padding: 2px 7px; border-radius: 5px; background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(239, 68, 68, 0.35); color: ${isLightModal ? '#b91c1c' : '#fca5a5'}; font-size: 11px; cursor: pointer;">Xóa</button>` : ''}
                      <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="border: 1px solid ${pal.enabled ? mainTheme.primary : mBorder}; background: ${mCardBg}; border-radius: 12px; overflow: hidden;">
            <button type="button" class="agy-drawer-toggle" data-drawer="palette" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 11px 14px; background: transparent; border: none; color: ${mText}; cursor: pointer; font-size: 13px; font-weight: 600;">
              <span>🎛️ Tùy chỉnh bảng màu & Lưu Preset riêng ${pal.enabled ? '<span style="font-size:11px;font-weight:500;opacity:0.8;">(Đang bật)</span>' : ''}</span>
              <span style="font-size: 12px; color: ${mMuted};">${openPaletteDrawer ? '▾ Thu gọn' : '▸ Mở rộng'}</span>
            </button>
            ${openPaletteDrawer ? `
              <div style="padding: 12px 14px 14px 14px; border-top: 1px solid ${mDivider}; display: flex; flex-direction: column; gap: 11px;">
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                  <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                      Chủ đạo <input id="agy-pal-primary" type="color" value="${escapeHtml(palPrimary)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" />
                    </label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                      Màu phụ <input id="agy-pal-secondary" type="color" value="${escapeHtml(palSecondary)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" />
                    </label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                      Sidebar <input id="agy-pal-glass" type="color" value="${escapeHtml(palGlass)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" />
                    </label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                      Khung AI <input id="agy-pal-ai" type="color" value="${escapeHtml(palAiCard)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" />
                    </label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                      <input id="agy-pal-light" type="checkbox" ${palIsLight ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                      Light
                    </label>
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <button id="agy-pal-auto" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 11.5px; border: none; cursor: pointer; white-space: nowrap;">✨ Rút màu từ ảnh</button>
                    <button id="agy-pal-reset" type="button" style="padding: 5px 9px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Màu gốc</button>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
                  <input id="agy-preset-name-input" type="text" placeholder="Tên Preset mới (vd: Neon Kyoto)" style="flex: 1; min-width: 150px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 9px; font-size: 12px; outline: none;" />
                  <input id="agy-preset-concept-input" type="text" placeholder="Mô tả ngắn (tùy chọn)" style="flex: 1; min-width: 140px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 9px; font-size: 12px; outline: none;" />
                  <button id="agy-preset-save-btn" type="button" style="padding: 6px 11px; border-radius: 7px; background: ${mainTheme.secondary || mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 12px; border: none; cursor: pointer; white-space: nowrap;">+ Lưu Preset</button>
                  ${isEditingCustomPreset ? `<button id="agy-preset-update-btn" type="button" style="padding: 6px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.primary}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">Cập nhật</button>` : ''}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (activeTab === 'media') {
      tabBodyHtml = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div style="font-size: 14px; font-weight: 600; color: ${mHeading};">Ảnh nền & Lớp phủ</div>
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                  <input id="agy-wp-toggle" type="checkbox" ${st.wpEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Hiện nền
                </label>
                <label style="display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;">
                  <input id="agy-keep-wp-on-preset" type="checkbox" ${keepWpChecked ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Giữ ảnh khi đổi preset
                </label>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 184px 1fr; gap: 14px; align-items: stretch;">
              <div id="agy-wp-dropzone" title="Kéo thả ảnh nền vào đây hoặc bấm chọn" style="position: relative; min-height: 110px; border-radius: 10px; border: 1.5px dashed ${mainTheme.borderColor}; background: ${wpPreviewBg}; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 7px; cursor: pointer;">
                <span id="agy-wp-source-badge" style="align-self: flex-start; font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 9999px; background: rgba(0, 0, 0, 0.65); color: #f8fafc;">${escapeHtml(wpSourceBadge)}</span>
                <div style="font-size: 10.5px; color: #f8fafc; background: rgba(0, 0, 0, 0.56); padding: 3px 6px; border-radius: 6px; text-align: center;">Kéo thả hoặc bấm chọn</div>
              </div>

              <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px; min-width: 0;">
                <div style="display: flex; align-items: center; gap: 7px; flex-wrap: wrap;">
                  <label style="padding: 5px 11px; border-radius: 7px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 12px; cursor: pointer; white-space: nowrap;">
                    Upload ảnh nền
                    <input id="agy-wp-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml" style="display: none;" />
                  </label>
                  <button id="agy-wp-default-btn" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer;">Về ảnh preset</button>
                  <span id="agy-wp-status" style="font-size: 11.5px; color: ${mainTheme.primary};"></span>
                </div>

                <div style="display: flex; align-items: center; gap: 6px;">
                  <input id="agy-wp-url-input" type="url" value="${/^https?:\/\//i.test(st.customWp) ? escapeHtml(st.customWp) : ''}" placeholder="Hoặc dán link ảnh nền (https://...)" style="flex: 1; min-width: 0; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 5px 9px; font-size: 12px; outline: none;" />
                  <button id="agy-wp-url-apply" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">Áp dụng</button>
                </div>

                <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                  <span style="font-size: 11.5px; color: ${mMuted}; margin-right: 2px;">Vị trí:</span>
                  ${WP_POSITIONS.map(p => {
                    const active = activeWpPos === p.val;
                    return `<button type="button" class="agy-wp-pos-btn" data-pos="${p.val}" style="padding: 3px 8px; border-radius: 6px; font-size: 11.5px; cursor: pointer; border: 1px solid ${active ? mainTheme.primary : mBorder}; background: ${active ? mainTheme.glow : mBtnBg}; color: ${active ? mHeading : mLabel};">${p.label}</button>`;
                  }).join('')}
                </div>
              </div>
            </div>

            <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
                Độ tối
                <input id="agy-dim-slider" type="range" min="15" max="92" value="${st.dimming}" style="width: 120px; cursor: pointer; accent-color: ${isLightModal ? mainTheme.primary : '#ffffff'}; height: 5px;" />
                <span id="agy-dim-val" style="min-width: 34px; color: ${mText};">${st.dimming}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
                Kính mờ
                <input id="agy-blur-slider" type="range" min="0" max="16" value="${st.glassBlur}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-blur-val" style="min-width: 30px; color: ${mText};">${st.glassBlur}px</span>
              </label>
            </div>
          </div>

          <div style="border: 1px solid ${mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 11px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <div style="font-size: 14px; font-weight: 600; color: ${mHeading};">Avatar hội thoại (User & AI)</div>
              <span id="agy-av-status" style="font-size: 11.5px; color: ${mainTheme.primary};"></span>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
              <div style="border: 1px solid ${mBorder}; border-radius: 10px; padding: 10px; background: ${mInputBg}; display: flex; flex-direction: column; gap: 8px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div id="agy-user-av-preview" title="Kéo thả ảnh User Avatar vào đây" style="width: 48px; height: 48px; flex-shrink: 0; border-radius: ${st.avatarRadius}%; border: 2px solid ${mainTheme.primary}; background: ${mBtnBg} ${effUserAv ? `url('${safeCssUrl(resolveAssetRef(effUserAv))}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: ${mMuted}; cursor: pointer;">${effUserAv ? '' : 'U'}</div>
                  <div style="display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1;">
                    <div style="font-size: 12.5px; font-weight: 600; color: ${mText};">User (Bạn hỏi)</div>
                    <div style="display: flex; align-items: center; gap: 5px; flex-wrap: wrap;">
                      <label style="padding: 3px 9px; border-radius: 6px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 11px; cursor: pointer;">
                        Upload
                        <input id="agy-user-av-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml" style="display: none;" />
                      </label>
                      <button id="agy-user-av-default" type="button" style="padding: 3px 7px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mLabel}; font-size: 11px; cursor: pointer;">Mặc định</button>
                      <button id="agy-user-av-clear" type="button" style="padding: 3px 7px; border-radius: 6px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11px; cursor: pointer;">Ẩn</button>
                    </div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 5px;">
                  <input id="agy-user-av-url" type="url" value="${/^https?:\/\//i.test(st.userAvatar) ? escapeHtml(st.userAvatar) : ''}" placeholder="Dán link ảnh User..." style="flex: 1; min-width: 0; background: ${mCardBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 6px; padding: 4px 8px; font-size: 11.5px; outline: none;" />
                  <button id="agy-user-av-url-apply" type="button" style="padding: 4px 8px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 11px; cursor: pointer;">OK</button>
                </div>
              </div>

              <div style="border: 1px solid ${mBorder}; border-radius: 10px; padding: 10px; background: ${mInputBg}; display: flex; flex-direction: column; gap: 8px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div id="agy-agent-av-preview" title="Kéo thả ảnh AI Agent Avatar vào đây" style="width: 48px; height: 48px; flex-shrink: 0; border-radius: ${st.avatarRadius}%; border: 2px solid ${mainTheme.secondary || mainTheme.primary}; background: ${mBtnBg} ${effAgentAv ? `url('${safeCssUrl(resolveAssetRef(effAgentAv))}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: ${mMuted}; cursor: pointer;">${effAgentAv ? '' : 'AI'}</div>
                  <div style="display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1;">
                    <div style="font-size: 12.5px; font-weight: 600; color: ${mText};">AI Agent (Trả lời)</div>
                    <div style="display: flex; align-items: center; gap: 5px; flex-wrap: wrap;">
                      <label style="padding: 3px 9px; border-radius: 6px; background: ${mainTheme.secondary || mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 11px; cursor: pointer;">
                        Upload
                        <input id="agy-agent-av-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml" style="display: none;" />
                      </label>
                      <button id="agy-agent-av-default" type="button" style="padding: 3px 7px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mLabel}; font-size: 11px; cursor: pointer;">Mặc định</button>
                      <button id="agy-agent-av-clear" type="button" style="padding: 3px 7px; border-radius: 6px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11px; cursor: pointer;">Ẩn</button>
                    </div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 5px;">
                  <input id="agy-agent-av-url" type="url" value="${/^https?:\/\//i.test(st.agentAvatar) ? escapeHtml(st.agentAvatar) : ''}" placeholder="Dán link ảnh Agent..." style="flex: 1; min-width: 0; background: ${mCardBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 6px; padding: 4px 8px; font-size: 11.5px; outline: none;" />
                  <button id="agy-agent-av-url-apply" type="button" style="padding: 4px 8px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 11px; cursor: pointer;">OK</button>
                </div>
              </div>
            </div>

            <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 6px; border-top: 1px solid ${mDivider};">
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
                Cỡ Avatar
                <input id="agy-av-size" type="range" min="22" max="52" value="${st.avatarSize}" style="width: 110px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-av-size-val" style="min-width: 34px; color: ${mText};">${st.avatarSize}px</span>
              </label>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
                Bo góc
                <input id="agy-av-rad" type="range" min="0" max="50" value="${st.avatarRadius}" style="width: 110px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-av-rad-val" style="min-width: 34px; color: ${mText};">${st.avatarRadius}%</span>
              </label>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'chat') {
      tabBodyHtml = `
        <div style="display: flex; flex-direction: column; gap: 18px;">
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div style="font-size: 14.5px; font-weight: 600; color: ${mHeading};">Khung tin nhắn của bạn (User Chat Bubble)</div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                  <input id="agy-cb-enabled" type="checkbox" ${cbEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Tùy chỉnh riêng
                </label>
                <button id="agy-cb-reset" type="button" style="padding: 3px 8px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Mặc định</button>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
              ${allThemeKeys.map(name => {
                const th = allThemes[name];
                const safeName = escapeHtml(name);
                const isSelected = !cbEnabled && name === st.bubbleName;
                const stickerTop = th.isOrnament ? Math.round((th.stickerTop || 0) * 0.85) : Math.round((th.stickerTop || 0) * 0.74);
                const stickerW = Math.round((th.stickerW || 0) * 0.78);
                const stickerH = th.isOrnament ? Math.round((th.stickerH || 0) * 0.8) : Math.round((th.stickerH || 0) * 0.78);
                const thStickerUrl = resolveAssetRef(th.sticker || '');
                return `
                  <div class="agy-bubble-card" data-name="${safeName}" style="position: relative; border-radius: 11px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${isSelected ? mCardSelBg : mCardBg}; padding: 16px 14px 10px 14px; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; min-height: 92px; transition: border-color 0.15s ease;">
                    <div style="display: flex; justify-content: center; align-items: center; width: 100%; margin-bottom: 7px;">
                      <div style="position: relative; width: 184px; height: 40px; padding: 1.2px; border-radius: ${th.isScroll ? '6px' : '11px'}; background: ${th.frameBg}; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
                        <div style="position: relative; width: 100%; height: 100%; background: ${th.bg}; border: ${th.innerBorder || '1px solid ' + th.borderColor}; border-radius: ${th.isScroll ? '4px' : '10px'}; display: flex; align-items: center; padding: 0 14px;">
                          ${thStickerUrl ? `<div style="position: absolute; top: ${stickerTop}px; right: 8px; width: ${stickerW}px; height: ${stickerH}px; background-image: url('${safeCssUrl(thStickerUrl)}'); background-size: contain; background-position: ${th.isOrnament ? 'center' : 'bottom center'}; background-repeat: no-repeat; pointer-events: none;"></div>` : ''}
                          <span style="font-size: 12.5px; font-weight: 500; color: ${th.textColor};">Hello ✨</span>
                        </div>
                      </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <span style="font-size: 12.5px; font-weight: 500; color: ${mText};">${safeName}</span>
                      <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="border: 1px solid ${cbEnabled ? mainTheme.primary : mBorder}; background: ${mCardBg}; border-radius: 11px; overflow: hidden;">
              <button type="button" class="agy-drawer-toggle" data-drawer="bubble" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; background: transparent; border: none; color: ${mText}; cursor: pointer; font-size: 12.5px; font-weight: 600;">
                <span>🎛️ Tự phối màu, viền & sticker bong bóng</span>
                <span style="font-size: 11.5px; color: ${mMuted};">${openBubbleDrawer ? '▾ Thu gọn' : '▸ Mở rộng'}</span>
              </button>
              ${openBubbleDrawer ? `
                <div style="padding: 12px 14px; border-top: 1px solid ${mDivider}; display: flex; flex-direction: column; gap: 10px;">
                  <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                    <div style="display: flex; align-items: center; gap: 11px; flex-wrap: wrap;">
                      <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">Nền 1 <input id="agy-cb-bg" type="color" value="${escapeHtml(cbBg1)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                      <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};"><input id="agy-cb-grad-toggle" type="checkbox" ${cbBg2 ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Gradient <input id="agy-cb-bg2" type="color" value="${escapeHtml(cbBg2 || '#16101a')}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                      <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">Viền <input id="agy-cb-border" type="color" value="${escapeHtml(cbBorder)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                      <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">Chữ <input id="agy-cb-text" type="color" value="${escapeHtml(cbText)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                    </div>
                    <div id="agy-cb-preview-frame" style="padding: ${cbBorderW}px; border-radius: ${cbRadius}px; background: linear-gradient(135deg, ${rgbaHex(cbBorder, 0.85)} 0%, ${rgbaHex(cbBorder, 0.45)} 100%);">
                      <div id="agy-cb-preview-inner" style="padding: 5px 12px; border-radius: ${Math.max(2, cbRadius - 1)}px; background: ${cbBg2 ? `linear-gradient(145deg, ${rgbaHex(cbBg1, cbOpacity / 100)} 0%, ${rgbaHex(cbBg2, Math.min(1, (cbOpacity + 6) / 100))} 100%)` : rgbaHex(cbBg1, cbOpacity / 100)}; color: ${cbText}; font-size: 12px; font-weight: 500;">Hello ✨</div>
                    </div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid ${mDivider};">
                    <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: ${mMuted};">Opacity <input id="agy-cb-opacity" type="range" min="40" max="100" value="${cbOpacity}" style="width: 78px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-cb-opacity-val" style="min-width: 32px; color: ${mText};">${cbOpacity}%</span></label>
                    <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: ${mMuted};">Bo góc <input id="agy-cb-radius" type="range" min="4" max="24" value="${cbRadius}" style="width: 72px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-cb-radius-val" style="min-width: 28px; color: ${mText};">${cbRadius}px</span></label>
                    <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: ${mMuted};">Viền <input id="agy-cb-bw" type="range" min="0" max="3" step="0.5" value="${cbBorderW}" style="width: 64px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-cb-bw-val" style="min-width: 28px; color: ${mText};">${cbBorderW}px</span></label>
                    <label style="padding: 4px 8px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 11px; cursor: pointer;">Upload Sticker<input id="agy-cb-sticker-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" style="display: none;" /></label>
                    <button id="agy-cb-sticker-off" type="button" style="padding: 4px 8px; border-radius: 6px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11px; cursor: pointer;">Tắt Sticker</button>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div style="font-size: 14.5px; font-weight: 600; color: ${mHeading};">Khung nhập chat (Composer Style)</div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                  <input id="agy-cc-enabled" type="checkbox" ${ccEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Tùy chỉnh riêng
                </label>
                <button id="agy-cc-reset" type="button" style="padding: 3px 8px; border-radius: 6px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Mặc định</button>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
              ${Object.entries(INPUT_STYLES).map(([key, item]) => {
                const isSelected = !ccEnabled && key === st.inputStyle;
                const activeBubbleTh = allThemes[st.bubbleName] || mainTheme;
                const previewStickerStyle = activeBubbleTh.isOrnament
                  ? 'top: -12px; right: 10px; width: 72px; height: 22px; background-position: center;'
                  : 'top: -22px; right: 10px; width: 32px; height: 28px; background-position: bottom center;';
                const previewInnerBg = key === 'glass'
                  ? (activeBubbleTh.inputGlassBg || 'rgba(20, 15, 13, 0.45)')
                  : (activeBubbleTh.inputCardBg || 'rgba(26, 18, 15, 0.92)');
                const activeStickerUrl = resolveAssetRef(activeBubbleTh.sticker || '');
                return `
                  <div class="agy-input-card" data-style="${key}" style="border-radius: 11px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${isSelected ? mCardSelBg : mCardBg}; padding: 12px 14px; cursor: pointer; display: flex; flex-direction: column; gap: 8px;">
                    <div class="agy-input-preview-outer" style="position: relative; margin-top: 4px; padding: 1.5px; border-radius: 9px; background: ${key === 'double_gold' ? 'linear-gradient(135deg, #f59e0b, #fbbf24)' : activeBubbleTh.frameBg};">
                      <div class="agy-input-preview-sticker" style="position: absolute; ${previewStickerStyle} background-image: url('${safeCssUrl(activeStickerUrl)}'); background-size: contain; background-repeat: no-repeat; display: ${key !== 'minimal' && activeStickerUrl ? 'block' : 'none'}; pointer-events: none;"></div>
                      <div class="agy-input-preview-inner" style="background: ${previewInnerBg}; border-radius: 8px; padding: 6px 10px; font-size: 11.5px; color: #a1a1aa; display: flex; justify-content: space-between; align-items: center;">
                        <span>Ask anything...</span>
                        <span class="agy-input-preview-turbo" style="color: ${activeBubbleTh.primary}; font-size: 10.5px;">Send →</span>
                      </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12.5px; font-weight: 500; color: ${mText};">${escapeHtml(item.label)}</div>
                        <div style="font-size: 11px; color: ${mMuted};">${escapeHtml(item.desc)}</div>
                      </div>
                      <div class="agy-card-check-slot">${isSelected ? CHECK_SVG : ''}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="border: 1px solid ${ccEnabled ? mainTheme.primary : mBorder}; background: ${mCardBg}; border-radius: 11px; overflow: hidden;">
              <button type="button" class="agy-drawer-toggle" data-drawer="composer" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; background: transparent; border: none; color: ${mText}; cursor: pointer; font-size: 12.5px; font-weight: 600;">
                <span>🎛️ Tùy chỉnh màu, độ mờ & nút thanh công cụ</span>
                <span style="font-size: 11.5px; color: ${mMuted};">${openComposerDrawer ? '▾ Thu gọn' : '▸ Mở rộng'}</span>
              </button>
              ${openComposerDrawer ? `
                <div style="padding: 12px 14px; border-top: 1px solid ${mDivider}; display: flex; flex-direction: column; gap: 10px;">
                  <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">Nền <input id="agy-cc-bg" type="color" value="${escapeHtml(ccBg)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">Viền <input id="agy-cc-border" type="color" value="${escapeHtml(ccBorder)}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer;" /></label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;"><input id="agy-cc-sync-border" type="checkbox" ${ccSyncBorder ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Đồng bộ viền</label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;"><input id="agy-cc-double-border" type="checkbox" ${ccDoubleBorder ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Viền kép</label>
                    <label style="display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;"><input id="agy-cc-show-sticker" type="checkbox" ${ccShowSticker ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Sticker</label>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-top: 8px; border-top: 1px solid ${mDivider};">
                    <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap;">
                      <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: ${mMuted};">Opacity <input id="agy-cc-opacity" type="range" min="35" max="100" value="${ccOpacity}" style="width: 82px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-cc-opacity-val" style="min-width: 32px; color: ${mText};">${ccOpacity}%</span></label>
                      <label style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: ${mMuted};">Bo góc <input id="agy-cc-radius" type="range" min="8" max="24" value="${ccRadius}" style="width: 74px; accent-color: ${mainTheme.primary}; cursor: pointer;" /><span id="agy-cc-radius-val" style="min-width: 28px; color: ${mText};">${ccRadius}px</span></label>
                    </div>
                    <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                      <span style="font-size: 11.5px; color: ${mMuted};">Pill:</span>
                      ${[{ v: 'auto', l: 'Tự động' }, { v: 'dark', l: 'Tối' }, { v: 'light', l: 'Sáng' }, { v: 'accent', l: 'Accent' }].map(pt => {
                        const act = ccPillTone === pt.v;
                        return `<button type="button" class="agy-cc-pill-btn" data-tone="${pt.v}" style="padding: 3px 7px; border-radius: 6px; font-size: 11px; cursor: pointer; border: 1px solid ${act ? mainTheme.primary : mBorder}; background: ${act ? mainTheme.glow : mBtnBg}; color: ${act ? mHeading : mLabel};">${pt.l}</button>`;
                      }).join('')}
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'pet') {
      tabBodyHtml = `
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="border: 1px solid ${petCfg.enabled ? mainTheme.borderColor : mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-size: 14.5px; font-weight: 600; color: ${mHeading};">Interactive Chat Pet v2</span>
                  <span id="agy-pet-bond-badge" style="font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 9999px; background: ${mainTheme.glow}; color: ${mainTheme.primary}; border: 1px solid ${mainTheme.borderColor};">Lv.${petBond.level} • ${escapeHtml(petBond.title)} (${petBond.exp} EXP)</span>
                </div>
                <div style="font-size: 11.5px; color: ${mMuted}; margin-top: 2px;">Click: vuốt ve • 4 click nhanh: chọc ghẹo • Double-click: menu • Kéo thả đổi chỗ.</div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; color: ${mText}; cursor: pointer;">
                  <input id="agy-pet-enabled" type="checkbox" ${petCfg.enabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Bật Pet
                </label>
                <button id="agy-pet-pos-reset" type="button" style="padding: 4px 9px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mLabel}; font-size: 11.5px; cursor: pointer;">Về góc phải</button>
              </div>
            </div>

            <div style="display: flex; align-items: center; gap: 7px; flex-wrap: wrap;">
              ${MAIN_PET_KEYS.map(pKey => {
                const pInfo = PET_CATALOG[pKey];
                const act = petCfg.type === pKey;
                return `<button type="button" class="agy-pet-type-btn" data-pet-type="${pKey}" style="padding: 5px 10px; border-radius: 8px; font-size: 12px; font-weight: ${act ? '600' : '500'}; cursor: pointer; border: 1px solid ${act ? mainTheme.primary : mBorder}; background: ${act ? mainTheme.glow : mBtnBg}; color: ${act ? mHeading : mLabel};">${escapeHtml(pInfo.label)}</button>`;
              }).join('')}
              <label style="padding: 5px 11px; border-radius: 8px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 12px; cursor: pointer; white-space: nowrap; margin-left: auto;">
                Upload Pet (GIF/PNG)
                <input id="agy-pet-upload" type="file" accept="image/gif,image/png,image/webp,image/svg+xml,image/jpeg" style="display: none;" />
              </label>
            </div>

            <div style="display: flex; flex-direction: column; gap: 6px; padding-top: 9px; border-top: 1px solid ${mDivider};">
              <div style="display: flex; align-items: center; gap: 6px;">
                <input id="agy-pet-url-input" type="url" value="${/^https?:\/\//i.test(petCfg.customImage || '') ? escapeHtml(petCfg.customImage) : ''}" placeholder="Hoặc dán link GIF/PNG Pet (https://...)" style="flex: 1; min-width: 0; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 5px 9px; font-size: 12px; outline: none;" />
                <button id="agy-pet-url-apply" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">Áp dụng</button>
              </div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                  <label style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;" title="Tự cắt khoảng trống trong suốt thừa xung quanh nhân vật">
                    <input id="agy-pet-auto-trim" type="checkbox" ${window.__AGY_PET_TRIM__ !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                    Tự cắt phần thừa
                  </label>
                  <label style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;" title="Tự tách người/nhân vật khỏi nền ảnh chụp bằng AI cục bộ (U2-NetP)">
                    <input id="agy-pet-rmbg" type="checkbox" ${window.__AGY_PET_RMBG__ !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                    Tự tách chủ thể (AI)
                  </label>
                </div>
                <span id="agy-pet-status" style="font-size: 11.5px; color: ${mainTheme.primary};">${petCfg.type === 'custom' && petCustomUrl ? 'Đang dùng ảnh Pet riêng' : ''}</span>
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <span style="font-size: 12px; color: ${mMuted};">Tính cách:</span>
                ${Object.entries(PET_PERSONALITIES).map(([k, p]) => {
                  const act = petPersKey === k;
                  return `<button type="button" class="agy-pet-pers-btn" data-pers="${k}" style="padding: 4px 9px; border-radius: 7px; font-size: 11.5px; font-weight: ${act ? '600' : '500'}; cursor: pointer; border: 1px solid ${act ? mainTheme.secondary || mainTheme.primary : mBorder}; background: ${act ? mainTheme.secondaryGlow || mainTheme.glow : mBtnBg}; color: ${act ? mHeading : mLabel};">${escapeHtml(p.label)}</button>`;
                }).join('')}
              </div>
              <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
                Cỡ
                <input id="agy-pet-size" type="range" min="44" max="200" value="${petCfg.size || 68}" style="width: 115px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-pet-size-val" style="min-width: 38px; color: ${mText};">${petCfg.size || 68}px</span>
              </label>
            </div>

            <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;"><input id="agy-pet-roam" type="checkbox" ${petCfg.roam ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Đi dạo</label>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;"><input id="agy-pet-speech" type="checkbox" ${petCfg.speech ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Thoại & báo AI xong</label>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;"><input id="agy-pet-eyetrack" type="checkbox" ${petCfg.eyeTrack !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Liếc chuột</label>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;"><input id="agy-pet-wellness" type="checkbox" ${petCfg.wellnessReminder !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Nhắc nghỉ 45p</label>
            </div>
          </div>

          <div style="border: 1px solid ${mBorder}; background: ${mCardBg}; border-radius: 12px; overflow: hidden;">
            <button type="button" class="agy-drawer-toggle" data-drawer="petPersona" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: transparent; border: none; color: ${mText}; cursor: pointer; font-size: 12.5px; font-weight: 600;">
              <span>💬 Tên nhân vật & câu thoại riêng</span>
              <span style="font-size: 11.5px; color: ${mMuted};">${openPetPersonaDrawer ? '▾ Thu gọn' : '▸ Mở rộng'}</span>
            </button>
            ${openPetPersonaDrawer ? `
              <div style="padding: 12px 14px; border-top: 1px solid ${mDivider}; display: flex; flex-direction: column; gap: 8px;">
                <input id="agy-pet-name" type="text" value="${escapeHtml(petCfg.name || '')}" placeholder="Tên Pet / Nhân vật (vd: Mèo Đen, Shiba, Fox)" style="width: 100%; box-sizing: border-box; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 9px; font-size: 12px; outline: none;" />
                <textarea id="agy-pet-custom-lines" rows="3" placeholder="Câu thoại riêng cho nhân vật (mỗi dòng 1 câu, tùy chọn)..." style="width: 100%; box-sizing: border-box; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 9px; font-size: 12px; resize: vertical; outline: none;">${escapeHtml(petCfg.customLines || '')}</textarea>
                <div style="display: flex; justify-content: flex-end;">
                  <button id="agy-pet-persona-save" type="button" style="padding: 5px 12px; border-radius: 7px; background: ${mainTheme.primary}; border: none; color: #090d16; font-weight: 600; font-size: 12px; cursor: pointer;">Lưu tên & thoại</button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (activeTab === 'pixel') {
      tabBodyHtml = `
        <div style="border: 1px solid ${roofCfg.enabled ? mainTheme.borderColor : mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14.5px; font-weight: 600; color: ${mHeading};">Mini Pixel Pet (Đi trên nóc khung chat)</div>
              <div style="font-size: 11.5px; color: ${mMuted}; margin-top: 2px;">Hoạt động hoàn toàn độc lập với Pet chính — tự đi tuần dọc cạnh trên ô nhập chat.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; color: ${mText}; cursor: pointer;">
                <input id="agy-roof-pet-enabled" type="checkbox" ${roofCfg.enabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                Bật Pixel Pet
              </label>
              <button id="agy-roof-px-studio-btn" type="button" style="padding: 5px 11px; border-radius: 8px; background: ${mainTheme.primary}; border: none; color: #090d16; font-weight: 700; font-size: 12px; cursor: pointer; white-space: nowrap;">🎨 Khung Pixel Studio</button>
            </div>
          </div>

          <div style="display: flex; align-items: center; gap: 7px; flex-wrap: wrap;">
            ${ROOF_PET_KEYS.map(pKey => {
              const pInfo = PET_CATALOG[pKey];
              const act = roofCfg.type === pKey;
              return `<button type="button" class="agy-roof-pet-type-btn" data-roof-type="${pKey}" style="padding: 5px 10px; border-radius: 8px; font-size: 12px; font-weight: ${act ? '600' : '500'}; cursor: pointer; border: 1px solid ${act ? mainTheme.primary : mBorder}; background: ${act ? mainTheme.glow : mBtnBg}; color: ${act ? mHeading : mLabel};">${escapeHtml(pInfo.label)}</button>`;
            }).join('')}
            <label style="padding: 5px 11px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-weight: 600; font-size: 12px; cursor: pointer; white-space: nowrap; margin-left: auto;">
              Upload ảnh/GIF
              <input id="agy-roof-pet-upload" type="file" accept="image/gif,image/png,image/webp,image/svg+xml,image/jpeg" style="display: none;" />
            </label>
          </div>

          <div style="display: flex; flex-direction: column; gap: 6px; padding-top: 9px; border-top: 1px solid ${mDivider};">
            <div style="display: flex; align-items: center; gap: 6px;">
              <input id="agy-roof-pet-url" type="url" value="${/^https?:\/\//i.test(roofCfg.customImage || '') ? escapeHtml(roofCfg.customImage) : ''}" placeholder="Hoặc dán link ảnh/GIF/Spritesheet Pixel Pet (https://...)" style="flex: 1; min-width: 0; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 5px 9px; font-size: 12px; outline: none;" />
              <button id="agy-roof-pet-url-apply" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">Áp dụng</button>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                <label style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;" title="Tự cắt khoảng trống trong suốt thừa xung quanh ảnh">
                  <input id="agy-roof-auto-trim" type="checkbox" ${window.__AGY_ROOF_TRIM__ !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Tự cắt phần thừa
                </label>
                <label style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: ${mMuted}; cursor: pointer;" title="Tự tách người/nhân vật khỏi nền ảnh chụp bằng AI cục bộ (U2-NetP)">
                  <input id="agy-roof-rmbg" type="checkbox" ${window.__AGY_ROOF_RMBG__ !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Tự tách chủ thể (AI)
                </label>
                <label style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: ${mLabel}; cursor: pointer;" title="Tự mở Khung Pixel Studio để chuyển sang lưới pixel & chấm sửa sau khi dán link hoặc upload">
                  <input id="agy-roof-open-studio" type="checkbox" ${window.__AGY_ROOF_OPEN_STUDIO__ ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Mở Khung Pixel khi tải ảnh
                </label>
              </div>
              <span id="agy-roof-pet-status" style="font-size: 11.5px; color: ${mainTheme.primary};">${roofCfg.type === 'custom' && roofCustomUrl ? 'Ảnh Pixel riêng' : ''}</span>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 7px; font-size: 12px; color: ${mMuted};">
              Cỡ Pixel
              <input id="agy-roof-pet-size" type="range" min="28" max="80" value="${roofCfg.size || 44}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-roof-pet-size-val" style="min-width: 34px; color: ${mText};">${roofCfg.size || 44}px</span>
            </label>
            <div style="display: flex; align-items: center; gap: 5px;">
              <span style="font-size: 12px; color: ${mMuted};">Tốc độ:</span>
              ${[{ k: 'slow', l: 'Chậm' }, { k: 'normal', l: 'Vừa' }, { k: 'fast', l: 'Nhanh' }].map(sp => {
                const act = roofSpeedKey === sp.k;
                return `<button type="button" class="agy-roof-pet-speed-btn" data-speed="${sp.k}" style="padding: 3px 8px; border-radius: 6px; font-size: 11.5px; cursor: pointer; border: 1px solid ${act ? mainTheme.primary : mBorder}; background: ${act ? mainTheme.glow : mBtnBg}; color: ${act ? mHeading : mLabel};">${sp.l}</button>`;
              }).join('')}
            </div>
            <label style="display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: ${mMuted};">
              Frames:
              <select id="agy-roof-pet-frames" style="background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 6px; padding: 2px 6px; font-size: 11.5px; cursor: pointer;">
                ${[1, 2, 4, 6, 8].map(n => `<option value="${n}" ${roofSpriteFrames === n ? 'selected' : ''}>${n === 1 ? '1 (Ảnh/GIF)' : `${n} frame`}</option>`).join('')}
              </select>
            </label>
          </div>

          <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding-top: 9px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;"><input id="agy-roof-pet-roam" type="checkbox" ${roofCfg.roam !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Tự đi tuần</label>
            <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;" title="Giữ cạnh vuông sắc nét cho ảnh/GIF pixel"><input id="agy-roof-pet-pixelated" type="checkbox" ${roofCfg.pixelated !== false ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />Giữ nét Pixel</label>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div id="agy-theme-scroll-container" style="padding: 16px 20px 26px 20px; max-width: 800px; margin: 0 auto; color: ${mText};">
        ${tabBodyHtml}
      </div>
    `;

    container.querySelectorAll('.agy-drawer-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.drawer;
        if (!key) return;
        const curOpen = key === 'palette' ? openPaletteDrawer
          : (key === 'bubble' ? openBubbleDrawer
            : (key === 'composer' ? openComposerDrawer : openPetPersonaDrawer));
        drawers[key] = !curOpen;
        renderThemePanels(container);
      });
    });

    function updateInputPreviews(bName) {
      const activeTh = allThemes[bName] || allThemes[DEFAULT_THEME_KEY];
      container.querySelectorAll('.agy-input-card').forEach(card => {
        const key = card.dataset.style;
        const outer = card.querySelector('.agy-input-preview-outer');
        if (outer) {
          outer.style.background = key === 'double_gold'
            ? 'linear-gradient(135deg, #f59e0b, #fbbf24)'
            : activeTh.frameBg;
        }
        const inner = card.querySelector('.agy-input-preview-inner');
        if (inner) {
          inner.style.background = key === 'glass'
            ? (activeTh.inputGlassBg || 'rgba(20, 15, 13, 0.45)')
            : (activeTh.inputCardBg || 'rgba(26, 18, 15, 0.92)');
        }
        const sticker = card.querySelector('.agy-input-preview-sticker');
        if (sticker) {
          if (key !== 'minimal' && activeTh.sticker) {
            sticker.style.display = 'block';
            sticker.style.backgroundImage = `url('${activeTh.sticker}')`;
            if (activeTh.isOrnament) {
              sticker.style.top = '-12px';
              sticker.style.width = '72px';
              sticker.style.height = '22px';
              sticker.style.backgroundPosition = 'center';
            } else {
              sticker.style.top = '-22px';
              sticker.style.width = '32px';
              sticker.style.height = '28px';
              sticker.style.backgroundPosition = 'bottom center';
            }
          } else {
            sticker.style.display = 'none';
          }
        }
        const turbo = card.querySelector('.agy-input-preview-turbo');
        if (turbo) {
          turbo.style.color = activeTh.primary;
        }
      });
    }

    const slider = container.querySelector('#agy-dim-slider');
    const valLabel = container.querySelector('#agy-dim-val');
    if (slider) {
      slider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (valLabel) valLabel.textContent = v + '%';
        applyTheme({ dimming: v });
      });
    }

    const wpToggle = container.querySelector('#agy-wp-toggle');
    if (wpToggle) {
      wpToggle.addEventListener('change', (e) => {
        applyTheme({ wpEnabled: e.target.checked });
      });
    }

    const wpStatus = container.querySelector('#agy-wp-status');
    const avStatus = container.querySelector('#agy-av-status');
    function showStatus(el, msg, isErr) {
      if (!el) return;
      el.textContent = msg;
      el.style.color = isErr ? (isLightModal ? '#b91c1c' : '#fca5a5') : mainTheme.primary;
    }

    const wpDropzone = container.querySelector('#agy-wp-dropzone');
    const wpSourceBadgeEl = container.querySelector('#agy-wp-source-badge');
    const wpUpload = container.querySelector('#agy-wp-upload');
    const wpDefaultBtn = container.querySelector('#agy-wp-default-btn');
    const wpUrlInput = container.querySelector('#agy-wp-url-input');
    const wpUrlApply = container.querySelector('#agy-wp-url-apply');
    const keepWpCheckbox = container.querySelector('#agy-keep-wp-on-preset');

    function syncWpPreview(url, pos, badgeText) {
      if (!wpDropzone) return;
      const effPos = pos || getState().wpPosition || mainTheme.bgPosition || 'center center';
      const resolved = resolveAssetRef(url);
      if (resolved) {
        wpDropzone.style.background = `url('${safeCssUrl(resolved)}') ${effPos} / cover no-repeat`;
      } else {
        wpDropzone.style.background = mainTheme.pureBg || mainTheme.bg;
      }
      if (wpSourceBadgeEl && badgeText) wpSourceBadgeEl.textContent = badgeText;
    }

    function handleWallpaperFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showStatus(wpStatus, 'Vui lòng chọn file ảnh hợp lệ.', true);
        return;
      }
      showStatus(wpStatus, 'Đang nén ảnh nền...', false);
      compressWallpaperFile(file, (dataUrl) => {
        const storedRef = persistUploadedAsset(dataUrl, 'wp');
        applyTheme({ customWp: storedRef, wpEnabled: true });
        const toggle = container.querySelector('#agy-wp-toggle');
        if (toggle) toggle.checked = true;
        if (wpUrlInput) wpUrlInput.value = '';
        syncWpPreview(storedRef, null, storedRef.startsWith('user-asset://') ? 'Đã lưu trên ổ đĩa' : 'Ảnh tải lên tùy chỉnh');
        const kb = Math.round((dataUrl.length * 0.75) / 1024);
        showStatus(wpStatus, `Đã áp dụng ảnh nền (~${kb} KB)`, false);
      });
    }

    function bindDropZone(zoneEl, onFile, clickInputEl) {
      if (!zoneEl) return;
      if (clickInputEl) {
        zoneEl.addEventListener('click', () => clickInputEl.click());
      }
      zoneEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        zoneEl.style.borderColor = mainTheme.primary;
        zoneEl.style.opacity = '0.88';
      });
      zoneEl.addEventListener('dragleave', () => {
        zoneEl.style.borderColor = mainTheme.borderColor;
        zoneEl.style.opacity = '1';
      });
      zoneEl.addEventListener('drop', (e) => {
        e.preventDefault();
        zoneEl.style.borderColor = mainTheme.borderColor;
        zoneEl.style.opacity = '1';
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) onFile(file);
      });
    }

    bindDropZone(wpDropzone, handleWallpaperFile, wpUpload);

    if (wpUpload) {
      wpUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) handleWallpaperFile(file);
        e.target.value = '';
      });
    }

    function applyWpUrl() {
      if (!wpUrlInput) return;
      const url = wpUrlInput.value.trim();
      if (!isValidImageUrl(url)) {
        showStatus(wpStatus, 'URL phải bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      applyTheme({ customWp: url, wpEnabled: true });
      const toggle = container.querySelector('#agy-wp-toggle');
      if (toggle) toggle.checked = true;
      syncWpPreview(url, null, 'Link URL tùy chỉnh');
      showStatus(wpStatus, 'Đã áp dụng link ảnh nền!', false);
    }
    if (wpUrlApply) wpUrlApply.addEventListener('click', applyWpUrl);
    if (wpUrlInput) {
      wpUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyWpUrl();
        }
      });
    }

    if (wpDefaultBtn) {
      wpDefaultBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_CUSTOM_WP);
        localStorage.removeItem(STORAGE_WP_POS);
        applyTheme({ customWp: '', wpPosition: '', wpEnabled: true });
        if (wpUrlInput) wpUrlInput.value = '';
        const toggle = container.querySelector('#agy-wp-toggle');
        if (toggle) toggle.checked = true;
        renderThemePanels(container);
      });
    }

    if (keepWpCheckbox) {
      keepWpCheckbox.addEventListener('change', (e) => {
        window.__AGY_KEEP_WP_ON_PRESET__ = e.target.checked;
      });
    }

    container.querySelectorAll('.agy-wp-pos-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pos = btn.dataset.pos || 'center center';
        applyTheme({ wpPosition: pos });
        const curSt = getState();
        syncWpPreview(curSt.customWp || mainTheme.wallpaper || '', pos, null);
        container.querySelectorAll('.agy-wp-pos-btn').forEach(b => {
          const isAct = b.dataset.pos === pos;
          b.style.borderColor = isAct ? mainTheme.primary : mBorder;
          b.style.background = isAct ? mainTheme.glow : mBtnBg;
          b.style.color = isAct ? mHeading : mLabel;
        });
        showStatus(wpStatus, `Đã căn vị trí: ${btn.textContent}`, false);
      });
    });

    const userAvUpload = container.querySelector('#agy-user-av-upload');
    const userAvPreview = container.querySelector('#agy-user-av-preview');
    const userAvDefault = container.querySelector('#agy-user-av-default');
    const userAvClear = container.querySelector('#agy-user-av-clear');
    const userAvUrlInput = container.querySelector('#agy-user-av-url');
    const userAvUrlApply = container.querySelector('#agy-user-av-url-apply');

    const agentAvUpload = container.querySelector('#agy-agent-av-upload');
    const agentAvPreview = container.querySelector('#agy-agent-av-preview');
    const agentAvDefault = container.querySelector('#agy-agent-av-default');
    const agentAvClear = container.querySelector('#agy-agent-av-clear');
    const agentAvUrlInput = container.querySelector('#agy-agent-av-url');
    const agentAvUrlApply = container.querySelector('#agy-agent-av-url-apply');

    function syncAvPreview(el, url, fallbackText) {
      if (!el) return;
      const resolved = resolveAssetRef(url);
      if (resolved) {
        el.style.backgroundImage = `url("${safeCssUrl(resolved)}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
      } else {
        el.style.backgroundImage = 'none';
        el.textContent = fallbackText;
      }
    }

    function handleAvatarFile(role, file) {
      if (!file || !file.type.startsWith('image/')) {
        showStatus(avStatus, 'Vui lòng chọn file ảnh hợp lệ.', true);
        return;
      }
      showStatus(avStatus, 'Đang cắt vuông & nén avatar...', false);
      compressAvatarFile(file, (dataUrl) => {
        const storedRef = persistUploadedAsset(dataUrl, role === 'user' ? 'av_user' : 'av_agent');
        if (role === 'user') {
          applyTheme({ userAvatar: storedRef });
          syncAvPreview(userAvPreview, storedRef, 'U');
          if (userAvUrlInput) userAvUrlInput.value = '';
          showStatus(avStatus, 'Đã cập nhật Avatar User!', false);
        } else {
          applyTheme({ agentAvatar: storedRef });
          syncAvPreview(agentAvPreview, storedRef, 'AI');
          if (agentAvUrlInput) agentAvUrlInput.value = '';
          showStatus(avStatus, 'Đã cập nhật Avatar AI Agent!', false);
        }
      });
    }

    bindDropZone(userAvPreview, (f) => handleAvatarFile('user', f), userAvUpload);
    bindDropZone(agentAvPreview, (f) => handleAvatarFile('agent', f), agentAvUpload);

    if (userAvUpload) {
      userAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) handleAvatarFile('user', file);
        e.target.value = '';
      });
    }
    if (userAvDefault) {
      userAvDefault.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_USER_AVATAR);
        applyTheme({ userAvatar: '' });
        syncAvPreview(userAvPreview, mainTheme.userAvatar || '', 'U');
        if (userAvUrlInput) userAvUrlInput.value = '';
        showStatus(avStatus, 'Đã trả Avatar User về mặc định preset.', false);
      });
    }
    if (userAvClear) {
      userAvClear.addEventListener('click', () => {
        applyTheme({ userAvatar: 'none' });
        syncAvPreview(userAvPreview, '', 'U');
        if (userAvUrlInput) userAvUrlInput.value = '';
        showStatus(avStatus, 'Đã ẩn Avatar User.', false);
      });
    }
    function applyUserAvUrl() {
      if (!userAvUrlInput) return;
      const url = userAvUrlInput.value.trim();
      if (!isValidImageUrl(url)) {
        showStatus(avStatus, 'Link ảnh User cần bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      applyTheme({ userAvatar: url });
      syncAvPreview(userAvPreview, url, 'U');
      showStatus(avStatus, 'Đã áp dụng link Avatar User!', false);
    }
    if (userAvUrlApply) userAvUrlApply.addEventListener('click', applyUserAvUrl);
    if (userAvUrlInput) {
      userAvUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyUserAvUrl();
        }
      });
    }

    if (agentAvUpload) {
      agentAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) handleAvatarFile('agent', file);
        e.target.value = '';
      });
    }
    if (agentAvDefault) {
      agentAvDefault.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_AGENT_AVATAR);
        applyTheme({ agentAvatar: '' });
        syncAvPreview(agentAvPreview, mainTheme.agentAvatar || '', 'AI');
        if (agentAvUrlInput) agentAvUrlInput.value = '';
        showStatus(avStatus, 'Đã trả Avatar AI Agent về mặc định preset.', false);
      });
    }
    if (agentAvClear) {
      agentAvClear.addEventListener('click', () => {
        applyTheme({ agentAvatar: 'none' });
        syncAvPreview(agentAvPreview, '', 'AI');
        if (agentAvUrlInput) agentAvUrlInput.value = '';
        showStatus(avStatus, 'Đã ẩn Avatar AI Agent.', false);
      });
    }
    function applyAgentAvUrl() {
      if (!agentAvUrlInput) return;
      const url = agentAvUrlInput.value.trim();
      if (!isValidImageUrl(url)) {
        showStatus(avStatus, 'Link ảnh Agent cần bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      applyTheme({ agentAvatar: url });
      syncAvPreview(agentAvPreview, url, 'AI');
      showStatus(avStatus, 'Đã áp dụng link Avatar AI Agent!', false);
    }
    if (agentAvUrlApply) agentAvUrlApply.addEventListener('click', applyAgentAvUrl);
    if (agentAvUrlInput) {
      agentAvUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyAgentAvUrl();
        }
      });
    }

    const blurSlider = container.querySelector('#agy-blur-slider');
    const blurLabel = container.querySelector('#agy-blur-val');
    if (blurSlider) {
      blurSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (blurLabel) blurLabel.textContent = v + 'px';
        applyTheme({ glassBlur: v });
      });
    }

    const avSizeSlider = container.querySelector('#agy-av-size');
    const avSizeVal = container.querySelector('#agy-av-size-val');
    if (avSizeSlider) {
      avSizeSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avSizeVal) avSizeVal.textContent = v + 'px';
        applyTheme({ avatarSize: v });
      });
    }

    const avRadSlider = container.querySelector('#agy-av-rad');
    const avRadVal = container.querySelector('#agy-av-rad-val');
    if (avRadSlider) {
      avRadSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avRadVal) avRadVal.textContent = v + '%';
        if (userAvPreview) userAvPreview.style.borderRadius = v + '%';
        if (agentAvPreview) agentAvPreview.style.borderRadius = v + '%';
        applyTheme({ avatarRadius: v });
      });
    }

    const exportBtn = document.getElementById('agy-export-btn');
    const importToggle = document.getElementById('agy-import-toggle');
    const importBox = document.getElementById('agy-import-box');
    const importText = document.getElementById('agy-import-text');
    const importApply = document.getElementById('agy-import-apply');
    const importMsg = document.getElementById('agy-import-msg');

    if (exportBtn) {
      exportBtn.onclick = () => {
        const json = JSON.stringify(getState(), null, 2);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(json).then(() => {
            exportBtn.textContent = 'Copied ✓';
            setTimeout(() => { exportBtn.textContent = 'Export'; }, 1500);
          }).catch(() => {
            if (importBox && importText) {
              importBox.style.display = 'flex';
              importText.value = json;
              importText.select();
            }
          });
        } else if (importBox && importText) {
          importBox.style.display = 'flex';
          importText.value = json;
          importText.select();
        }
      };
    }
    if (importToggle && importBox) {
      importToggle.onclick = () => {
        importBox.style.display = importBox.style.display === 'none' ? 'flex' : 'none';
        if (importMsg) importMsg.textContent = '';
      };
    }
    if (importApply && importText) {
      importApply.onclick = () => {
        try {
          const parsed = JSON.parse(importText.value.trim());
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            throw new Error('Config must be a JSON object');
          }
          const allowed = {};
          const keys = ['themeName', 'bubbleName', 'inputStyle', 'dimming', 'wpEnabled', 'customWp', 'wpPosition', 'userAvatar', 'agentAvatar', 'glassBlur', 'avatarSize', 'avatarRadius', 'customBubble', 'customComposer', 'customPalette', 'customPresets', 'petConfig', 'roofPetConfig'];
          keys.forEach((k) => {
            if (parsed[k] !== undefined) allowed[k] = parsed[k];
          });
          applyTheme(allowed);
          if (importBox) importBox.style.display = 'none';
          renderThemePanels(container);
        } catch (err) {
          if (importMsg) importMsg.textContent = 'Invalid JSON: ' + err.message;
        }
      };
    }

    const resetBtn = document.getElementById('agy-reset-btn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        localStorage.removeItem(STORAGE_CUSTOM_WP);
        localStorage.removeItem(STORAGE_WP_POS);
        localStorage.removeItem(STORAGE_USER_AVATAR);
        localStorage.removeItem(STORAGE_AGENT_AVATAR);
        localStorage.removeItem(STORAGE_GLASS_BLUR);
        localStorage.removeItem(STORAGE_AVATAR_SIZE);
        localStorage.removeItem(STORAGE_AVATAR_RADIUS);
        localStorage.removeItem(STORAGE_THEME);
        localStorage.removeItem(STORAGE_BUBBLE);
        localStorage.removeItem(STORAGE_INPUT);
        localStorage.removeItem(STORAGE_DIMMING);
        localStorage.removeItem(STORAGE_WP_ENABLED);
        localStorage.removeItem(STORAGE_CUSTOM_BUBBLE);
        localStorage.removeItem(STORAGE_CUSTOM_COMPOSER);
        localStorage.removeItem(STORAGE_CUSTOM_PALETTE);
        applyTheme({
          themeName: DEFAULT_THEME_KEY,
          bubbleName: DEFAULT_THEME_KEY,
          inputStyle: 'sync',
          dimming: 69,
          wpEnabled: true,
          customWp: '',
          wpPosition: '',
          userAvatar: '',
          agentAvatar: '',
          glassBlur: 3,
          avatarSize: 32,
          avatarRadius: 50,
          customBubble: {},
          customComposer: {},
          customPalette: {}
        });
        renderThemePanels(container);
      };
    }

    // --- Interactive Chat Pet Controls ---
    const petEnEl = container.querySelector('#agy-pet-enabled');
    const petRoamEl = container.querySelector('#agy-pet-roam');
    const petSpeechEl = container.querySelector('#agy-pet-speech');
    const petEyeEl = container.querySelector('#agy-pet-eyetrack');
    const petWellEl = container.querySelector('#agy-pet-wellness');
    const petSizeEl = container.querySelector('#agy-pet-size');
    const petSizeVal = container.querySelector('#agy-pet-size-val');
    const petPosReset = container.querySelector('#agy-pet-pos-reset');
    const petUploadEl = container.querySelector('#agy-pet-upload');
    const petUrlInput = container.querySelector('#agy-pet-url-input');
    const petUrlApply = container.querySelector('#agy-pet-url-apply');
    const petNameInput = container.querySelector('#agy-pet-name');
    const petCustomLinesEl = container.querySelector('#agy-pet-custom-lines');
    const petPersonaSave = container.querySelector('#agy-pet-persona-save');
    const petStatus = container.querySelector('#agy-pet-status');

    function updatePet(patch, rerender) {
      const next = { ...getState().petConfig, ...patch };
      applyTheme({ petConfig: next });
      if (rerender) renderThemePanels(container);
    }

    if (petEnEl) petEnEl.addEventListener('change', () => updatePet({ enabled: petEnEl.checked }, false));
    if (petRoamEl) petRoamEl.addEventListener('change', () => updatePet({ roam: petRoamEl.checked }, false));
    if (petSpeechEl) petSpeechEl.addEventListener('change', () => updatePet({ speech: petSpeechEl.checked }, false));
    if (petEyeEl) petEyeEl.addEventListener('change', () => updatePet({ eyeTrack: petEyeEl.checked }, false));
    if (petWellEl) petWellEl.addEventListener('change', () => updatePet({ wellnessReminder: petWellEl.checked }, false));
    if (petSizeEl) {
      petSizeEl.addEventListener('input', () => {
        const v = parseInt(petSizeEl.value, 10);
        if (petSizeVal) petSizeVal.textContent = v + 'px';
        updatePet({ size: v }, false);
      });
    }
    if (petPosReset) {
      petPosReset.addEventListener('click', () => {
        updatePet({ posRight: null, posBottom: null }, false);
        showStatus(petStatus, 'Đã đưa Pet chính về góc phải dưới!', false);
      });
    }

    // --- Separate Mini Pixel Roof Pet Controls ---
    const roofEnEl = container.querySelector('#agy-roof-pet-enabled');
    const roofRoamEl = container.querySelector('#agy-roof-pet-roam');
    const roofPxEl = container.querySelector('#agy-roof-pet-pixelated');
    const roofSizeEl = container.querySelector('#agy-roof-pet-size');
    const roofSizeVal = container.querySelector('#agy-roof-pet-size-val');
    const roofFramesEl = container.querySelector('#agy-roof-pet-frames');
    const roofUploadEl = container.querySelector('#agy-roof-pet-upload');
    const roofUrlInput = container.querySelector('#agy-roof-pet-url');
    const roofUrlApply = container.querySelector('#agy-roof-pet-url-apply');
    const roofStatus = container.querySelector('#agy-roof-pet-status');
    const roofStudioBtn = container.querySelector('#agy-roof-px-studio-btn');
    const roofAutoTrimEl = container.querySelector('#agy-roof-auto-trim');
    const roofRmbgEl = container.querySelector('#agy-roof-rmbg');
    const roofOpenStudioEl = container.querySelector('#agy-roof-open-studio');
    const petAutoTrimEl = container.querySelector('#agy-pet-auto-trim');
    const petRmbgEl = container.querySelector('#agy-pet-rmbg');

    if (petAutoTrimEl) petAutoTrimEl.addEventListener('change', () => { window.__AGY_PET_TRIM__ = petAutoTrimEl.checked; });
    if (petRmbgEl) petRmbgEl.addEventListener('change', () => { window.__AGY_PET_RMBG__ = petRmbgEl.checked; });
    if (roofAutoTrimEl) roofAutoTrimEl.addEventListener('change', () => { window.__AGY_ROOF_TRIM__ = roofAutoTrimEl.checked; });
    if (roofRmbgEl) roofRmbgEl.addEventListener('change', () => { window.__AGY_ROOF_RMBG__ = roofRmbgEl.checked; });
    if (roofOpenStudioEl) roofOpenStudioEl.addEventListener('change', () => { window.__AGY_ROOF_OPEN_STUDIO__ = roofOpenStudioEl.checked; });

    function updateRoofPet(patch, rerender) {
      const next = { ...getState().roofPetConfig, ...patch };
      applyTheme({ roofPetConfig: next });
      if (rerender) renderThemePanels(container);
    }

    function openRoofPixelEditor(initialDataUrl, isAiCut) {
      const wantRmbg = roofRmbgEl ? roofRmbgEl.checked : (window.__AGY_ROOF_RMBG__ !== false);
      openPixelStudioModal({
        initialDataUrl: initialDataUrl || '',
        initialRemoveBg: wantRmbg,
        initialAiCut: Boolean(isAiCut),
        initialGridSize: 32,
        onApply: (res) => {
          const ref = persistUploadedAsset(res.dataUrl, 'roof_px');
          updateRoofPet({
            type: 'custom',
            customImage: ref,
            pixelated: true,
            spriteFrames: res.spriteFrames || 1,
            enabled: true
          }, true);
          const stEl = container.querySelector('#agy-roof-pet-status');
          showStatus(stEl, `Đã áp dụng Pixel Pet (${res.width}×${res.height}px, ${res.spriteFrames} frame)!`, false);
        }
      });
    }

    if (roofStudioBtn) {
      roofStudioBtn.addEventListener('click', async () => {
        const curRoof = getState().roofPetConfig || {};
        const rawImg = curRoof.type === 'custom' ? (curRoof.customImage || '') : '';
        if (!rawImg) {
          openRoofPixelEditor('');
          return;
        }
        showStatus(roofStatus, 'Đang mở Khung Pixel...', false);
        const fetched = await fetchRemoteImageAsDataUrl(rawImg);
        openRoofPixelEditor(fetched.ok ? fetched.dataUrl : '');
      });
    }

    if (roofEnEl) roofEnEl.addEventListener('change', () => updateRoofPet({ enabled: roofEnEl.checked }, false));
    if (roofRoamEl) roofRoamEl.addEventListener('change', () => updateRoofPet({ roam: roofRoamEl.checked }, false));
    if (roofPxEl) roofPxEl.addEventListener('change', () => updateRoofPet({ pixelated: roofPxEl.checked }, false));
    if (roofFramesEl) roofFramesEl.addEventListener('change', () => updateRoofPet({ spriteFrames: parseInt(roofFramesEl.value, 10) || 1 }, false));
    if (roofSizeEl) {
      roofSizeEl.addEventListener('input', () => {
        const v = parseInt(roofSizeEl.value, 10);
        if (roofSizeVal) roofSizeVal.textContent = v + 'px';
        updateRoofPet({ size: v }, false);
      });
    }
    container.querySelectorAll('.agy-roof-pet-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        updateRoofPet({ type: btn.dataset.roofType || 'pixel_cat', enabled: true }, true);
      });
    });
    container.querySelectorAll('.agy-roof-pet-speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        updateRoofPet({ walkSpeed: btn.dataset.speed || 'normal' }, true);
      });
    });

    async function processRoofPetDataUrl(rawDataUrl, preAiCut) {
      const wantStudio = roofOpenStudioEl ? roofOpenStudioEl.checked : Boolean(window.__AGY_ROOF_OPEN_STUDIO__);
      const wantTrim = roofAutoTrimEl ? roofAutoTrimEl.checked : (window.__AGY_ROOF_TRIM__ !== false);
      const wantRmbg = roofRmbgEl ? roofRmbgEl.checked : (window.__AGY_ROOF_RMBG__ !== false);
      const isAnim = rawDataUrl.startsWith('data:image/gif') || rawDataUrl.startsWith('data:image/svg+xml');
      let workingUrl = rawDataUrl;
      let usedAi = Boolean(preAiCut);

      if (!isAnim && wantRmbg && !usedAi && hasDaemonAiRemoveBg()) {
        showStatus(roofStatus, '✨ Đang tách chủ thể bằng AI...', false);
        const aiRes = await removeSubjectBackgroundRemote({
          dataUrl: workingUrl,
          maxDim: wantStudio ? 384 : 256,
          preferPng: true,
          force: true,
          pad: 1
        });
        if (aiRes && aiRes.ok && aiRes.dataUrl) {
          workingUrl = aiRes.dataUrl;
          usedAi = true;
        }
      }

      if (wantStudio && !isAnim) {
        openRoofPixelEditor(workingUrl, usedAi);
        return;
      }
      if (!isAnim && usedAi) {
        const ref = persistUploadedAsset(workingUrl, 'roof_pet');
        updateRoofPet({ type: 'custom', customImage: ref, enabled: true }, true);
        const stEl = container.querySelector('#agy-roof-pet-status');
        showStatus(stEl, '✨ Đã tách chủ thể bằng AI & áp dụng!', false);
        return;
      }
      if (!isAnim && (wantTrim || wantRmbg)) {
        showStatus(roofStatus, 'Đang cắt phần thừa Pixel Pet...', false);
        const out = await autoTrimAndCutoutDataUrl(workingUrl, {
          autoTrim: wantTrim,
          removeBg: wantRmbg,
          maxDim: 256,
          pad: 1,
          preferPng: true
        });
        const ref = persistUploadedAsset(out.dataUrl || workingUrl, 'roof_pet');
        updateRoofPet({ type: 'custom', customImage: ref, enabled: true }, true);
        const stEl = container.querySelector('#agy-roof-pet-status');
        if (wantRmbg && !hasDaemonAiRemoveBg()) {
          showStatus(stEl, 'Cần khởi động lại Antigravity để bật AI tách chủ thể ảnh chụp.', true);
        } else {
          showStatus(stEl, out.trimmed ? `Đã cắt gọn (${out.width}×${out.height}px)!` : 'Đã áp dụng Pixel Pet!', false);
        }
      } else {
        const ref = persistUploadedAsset(workingUrl, 'roof_pet');
        updateRoofPet({ type: 'custom', customImage: ref, enabled: true }, true);
      }
    }

    if (roofUploadEl) {
      roofUploadEl.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        showStatus(roofStatus, 'Đang nạp Pixel Pet...', false);
        const reader = new FileReader();
        reader.onload = () => processRoofPetDataUrl(String(reader.result || ''), false);
        reader.readAsDataURL(file);
        e.target.value = '';
      });
    }
    async function applyRoofPetUrl() {
      if (!roofUrlInput) return;
      const url = roofUrlInput.value.trim();
      if (!isValidImageUrl(url)) {
        showStatus(roofStatus, 'Link cần bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      const wantTrim = roofAutoTrimEl ? roofAutoTrimEl.checked : (window.__AGY_ROOF_TRIM__ !== false);
      const wantRmbg = roofRmbgEl ? roofRmbgEl.checked : (window.__AGY_ROOF_RMBG__ !== false);
      const wantStudio = roofOpenStudioEl ? roofOpenStudioEl.checked : Boolean(window.__AGY_ROOF_OPEN_STUDIO__);
      if (!wantTrim && !wantRmbg && !wantStudio) {
        updateRoofPet({ type: 'custom', customImage: url, enabled: true }, true);
        return;
      }
      if (wantRmbg && hasDaemonAiRemoveBg()) {
        showStatus(roofStatus, '✨ Đang tải link & tách chủ thể bằng AI...', false);
        const aiRes = await removeSubjectBackgroundRemote({
          url,
          maxDim: wantStudio ? 384 : 256,
          preferPng: true,
          force: true,
          pad: 1
        });
        if (aiRes && aiRes.ok && aiRes.dataUrl) {
          await processRoofPetDataUrl(aiRes.dataUrl, true);
          return;
        }
      }
      showStatus(roofStatus, 'Đang tải & xử lý ảnh từ link...', false);
      const fetched = await fetchRemoteImageAsDataUrl(url);
      if (!fetched.ok || !fetched.dataUrl) {
        updateRoofPet({ type: 'custom', customImage: url, enabled: true }, true);
        const stEl = container.querySelector('#agy-roof-pet-status');
        showStatus(stEl, fetched.corsBlocked ? 'Đã hiện ảnh gốc (khởi động lại app để bật tách AI & vượt CORS).' : (fetched.error || 'Đã hiện ảnh gốc.'), true);
        return;
      }
      await processRoofPetDataUrl(fetched.dataUrl, false);
    }
    if (roofUrlApply) roofUrlApply.addEventListener('click', applyRoofPetUrl);
    if (roofUrlInput) {
      roofUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyRoofPetUrl();
        }
      });
    }
    container.querySelectorAll('.agy-pet-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pType = btn.dataset.petType || 'black_cat';
        updatePet({ type: pType, enabled: true }, true);
      });
    });
    container.querySelectorAll('.agy-pet-pers-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pers = btn.dataset.pers || 'gentle';
        updatePet({ personality: pers }, true);
      });
    });
    if (petPersonaSave) {
      petPersonaSave.addEventListener('click', () => {
        updatePet({
          name: petNameInput ? petNameInput.value.trim() : '',
          customLines: petCustomLinesEl ? petCustomLinesEl.value.trim() : ''
        }, false);
        showStatus(petStatus, 'Đã lưu tên & câu thoại nhân vật!', false);
      });
    }
    async function processMainPetDataUrl(rawDataUrl, preAiCut) {
      const wantTrim = petAutoTrimEl ? petAutoTrimEl.checked : (window.__AGY_PET_TRIM__ !== false);
      const wantRmbg = petRmbgEl ? petRmbgEl.checked : (window.__AGY_PET_RMBG__ !== false);
      const isAnim = rawDataUrl.startsWith('data:image/gif') || rawDataUrl.startsWith('data:image/svg+xml');
      if (!isAnim && wantRmbg && !preAiCut && hasDaemonAiRemoveBg()) {
        showStatus(petStatus, '✨ Đang tách chủ thể bằng AI...', false);
        const aiRes = await removeSubjectBackgroundRemote({
          dataUrl: rawDataUrl,
          maxDim: 512,
          preferPng: false,
          force: true,
          pad: 2
        });
        if (aiRes && aiRes.ok && aiRes.dataUrl) {
          const ref = persistUploadedAsset(aiRes.dataUrl, 'pet');
          updatePet({ type: 'custom', customImage: ref, enabled: true }, true);
          const stEl = container.querySelector('#agy-pet-status');
          const kb = Math.round((aiRes.dataUrl.length * 0.75) / 1024);
          showStatus(stEl, `✨ Đã tách chủ thể AI (${aiRes.width}×${aiRes.height}px, ~${kb} KB)!`, false);
          return;
        }
      }
      if (!isAnim && preAiCut) {
        const ref = persistUploadedAsset(rawDataUrl, 'pet');
        updatePet({ type: 'custom', customImage: ref, enabled: true }, true);
        const stEl = container.querySelector('#agy-pet-status');
        const kb = Math.round((rawDataUrl.length * 0.75) / 1024);
        showStatus(stEl, `✨ Đã tách chủ thể AI (~${kb} KB)!`, false);
        return;
      }
      if (!isAnim && (wantTrim || wantRmbg)) {
        showStatus(petStatus, 'Đang tự cắt phần thừa...', false);
        const out = await autoTrimAndCutoutDataUrl(rawDataUrl, {
          autoTrim: wantTrim,
          removeBg: wantRmbg,
          maxDim: 512,
          pad: 2,
          preferPng: false
        });
        const finalUrl = out.dataUrl || rawDataUrl;
        const ref = persistUploadedAsset(finalUrl, 'pet');
        updatePet({ type: 'custom', customImage: ref, enabled: true }, true);
        const stEl = container.querySelector('#agy-pet-status');
        const kb = Math.round((finalUrl.length * 0.75) / 1024);
        if (wantRmbg && !hasDaemonAiRemoveBg()) {
          showStatus(stEl, 'Cần khởi động lại Antigravity để bật AI tách chủ thể ảnh chụp.', true);
        } else {
          showStatus(stEl, out.trimmed ? `Đã cắt phần thừa (${out.width}×${out.height}px, ~${kb} KB)!` : `Đã lưu Pet (~${kb} KB)!`, false);
        }
      } else {
        const ref = persistUploadedAsset(rawDataUrl, 'pet');
        updatePet({ type: 'custom', customImage: ref, enabled: true }, true);
      }
    }
    if (petUploadEl) {
      petUploadEl.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        showStatus(petStatus, 'Đang tải Pet riêng...', false);
        const reader = new FileReader();
        reader.onload = () => processMainPetDataUrl(String(reader.result || ''), false);
        reader.readAsDataURL(file);
        e.target.value = '';
      });
    }
    async function applyPetUrl() {
      if (!petUrlInput) return;
      const url = petUrlInput.value.trim();
      if (!isValidImageUrl(url)) {
        showStatus(petStatus, 'Link Pet cần bắt đầu bằng https:// hoặc http://', true);
        return;
      }
      const wantTrim = petAutoTrimEl ? petAutoTrimEl.checked : (window.__AGY_PET_TRIM__ !== false);
      const wantRmbg = petRmbgEl ? petRmbgEl.checked : (window.__AGY_PET_RMBG__ !== false);
      if (!wantTrim && !wantRmbg) {
        updatePet({ type: 'custom', customImage: url, enabled: true }, true);
        return;
      }
      if (wantRmbg && hasDaemonAiRemoveBg()) {
        showStatus(petStatus, '✨ Đang tải link & tách chủ thể bằng AI...', false);
        const aiRes = await removeSubjectBackgroundRemote({
          url,
          maxDim: 512,
          preferPng: false,
          force: true,
          pad: 2
        });
        if (aiRes && aiRes.ok && aiRes.dataUrl) {
          await processMainPetDataUrl(aiRes.dataUrl, true);
          return;
        }
      }
      showStatus(petStatus, 'Đang tải & cắt phần thừa từ link...', false);
      const fetched = await fetchRemoteImageAsDataUrl(url);
      if (!fetched.ok || !fetched.dataUrl) {
        updatePet({ type: 'custom', customImage: url, enabled: true }, true);
        const stEl = container.querySelector('#agy-pet-status');
        showStatus(stEl, fetched.corsBlocked ? 'Đã hiện ảnh gốc (khởi động lại app để bật tách AI & vượt CORS).' : (fetched.error || 'Đã hiện ảnh gốc.'), true);
        return;
      }
      await processMainPetDataUrl(fetched.dataUrl, false);
    }
    if (petUrlApply) petUrlApply.addEventListener('click', applyPetUrl);
    if (petUrlInput) {
      petUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyPetUrl();
        }
      });
    }

    // --- Custom Bubble Live Editor ---
    const cbEnabledEl = container.querySelector('#agy-cb-enabled');
    const cbResetBtn = container.querySelector('#agy-cb-reset');
    const cbBgEl = container.querySelector('#agy-cb-bg');
    const cbGradToggle = container.querySelector('#agy-cb-grad-toggle');
    const cbBg2El = container.querySelector('#agy-cb-bg2');
    const cbBorderEl = container.querySelector('#agy-cb-border');
    const cbTextEl = container.querySelector('#agy-cb-text');
    const cbOpEl = container.querySelector('#agy-cb-opacity');
    const cbOpVal = container.querySelector('#agy-cb-opacity-val');
    const cbRadEl = container.querySelector('#agy-cb-radius');
    const cbRadVal = container.querySelector('#agy-cb-radius-val');
    const cbBwEl = container.querySelector('#agy-cb-bw');
    const cbBwVal = container.querySelector('#agy-cb-bw-val');
    const cbPrevFrame = container.querySelector('#agy-cb-preview-frame');
    const cbPrevInner = container.querySelector('#agy-cb-preview-inner');
    const cbStickerUpload = container.querySelector('#agy-cb-sticker-upload');
    const cbStickerOff = container.querySelector('#agy-cb-sticker-off');

    function pushCustomBubble(extra) {
      const cur = getState().customBubble || {};
      const next = {
        ...cur,
        enabled: true,
        bgColor: cbBgEl ? cbBgEl.value : cbBg1,
        bgColor2: cbGradToggle && cbGradToggle.checked && cbBg2El ? cbBg2El.value : '',
        borderColor: cbBorderEl ? cbBorderEl.value : cbBorder,
        textColor: cbTextEl ? cbTextEl.value : cbText,
        opacity: cbOpEl ? parseInt(cbOpEl.value, 10) : cbOpacity,
        radius: cbRadEl ? parseInt(cbRadEl.value, 10) : cbRadius,
        borderWidth: cbBwEl ? parseFloat(cbBwEl.value) : cbBorderW,
        ...(extra || {})
      };
      if (cbEnabledEl) cbEnabledEl.checked = Boolean(next.enabled);
      if (cbOpVal) cbOpVal.textContent = next.opacity + '%';
      if (cbRadVal) cbRadVal.textContent = next.radius + 'px';
      if (cbBwVal) cbBwVal.textContent = next.borderWidth + 'px';
      if (cbPrevFrame && cbPrevInner) {
        cbPrevFrame.style.padding = next.borderWidth + 'px';
        cbPrevFrame.style.borderRadius = next.radius + 'px';
        cbPrevFrame.style.background = `linear-gradient(135deg, ${rgbaHex(next.borderColor, 0.85)} 0%, ${rgbaHex(next.borderColor, 0.45)} 100%)`;
        cbPrevInner.style.borderRadius = Math.max(2, next.radius - 1) + 'px';
        cbPrevInner.style.background = next.bgColor2
          ? `linear-gradient(145deg, ${rgbaHex(next.bgColor, next.opacity / 100)} 0%, ${rgbaHex(next.bgColor2, Math.min(1, (next.opacity + 6) / 100))} 100%)`
          : rgbaHex(next.bgColor, next.opacity / 100);
        cbPrevInner.style.color = next.textColor;
      }
      applyTheme({ customBubble: next });
    }

    if (cbEnabledEl) cbEnabledEl.addEventListener('change', () => pushCustomBubble({ enabled: cbEnabledEl.checked }));
    [cbBgEl, cbGradToggle, cbBg2El, cbBorderEl, cbTextEl, cbOpEl, cbRadEl, cbBwEl].forEach(el => {
      if (el) el.addEventListener('input', () => pushCustomBubble());
    });
    if (cbResetBtn) {
      cbResetBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_CUSTOM_BUBBLE);
        applyTheme({ customBubble: {} });
        renderThemePanels(container);
      });
    }
    if (cbStickerUpload) {
      cbStickerUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAvatarFile(file, (dataUrl) => {
          const ref = persistUploadedAsset(dataUrl, 'sticker');
          pushCustomBubble({ sticker: ref });
        });
        e.target.value = '';
      });
    }
    if (cbStickerOff) {
      cbStickerOff.addEventListener('click', () => pushCustomBubble({ sticker: 'none' }));
    }

    // --- Custom Composer Live Editor ---
    const ccEnabledEl = container.querySelector('#agy-cc-enabled');
    const ccResetBtn = container.querySelector('#agy-cc-reset');
    const ccBgEl = container.querySelector('#agy-cc-bg');
    const ccBorderEl = container.querySelector('#agy-cc-border');
    const ccSyncEl = container.querySelector('#agy-cc-sync-border');
    const ccDoubleEl = container.querySelector('#agy-cc-double-border');
    const ccStickerEl = container.querySelector('#agy-cc-show-sticker');
    const ccOpEl = container.querySelector('#agy-cc-opacity');
    const ccOpVal = container.querySelector('#agy-cc-opacity-val');
    const ccRadEl = container.querySelector('#agy-cc-radius');
    const ccRadVal = container.querySelector('#agy-cc-radius-val');

    function pushCustomComposer(extra) {
      const cur = getState().customComposer || {};
      const next = {
        ...cur,
        enabled: true,
        bgColor: ccBgEl ? ccBgEl.value : ccBg,
        borderColor: ccBorderEl ? ccBorderEl.value : ccBorder,
        syncBorder: ccSyncEl ? ccSyncEl.checked : ccSyncBorder,
        doubleBorder: ccDoubleEl ? ccDoubleEl.checked : ccDoubleBorder,
        showSticker: ccStickerEl ? ccStickerEl.checked : ccShowSticker,
        opacity: ccOpEl ? parseInt(ccOpEl.value, 10) : ccOpacity,
        radius: ccRadEl ? parseInt(ccRadEl.value, 10) : ccRadius,
        pillTone: cur.pillTone || ccPillTone,
        ...(extra || {})
      };
      if (ccEnabledEl) ccEnabledEl.checked = Boolean(next.enabled);
      if (ccOpVal) ccOpVal.textContent = next.opacity + '%';
      if (ccRadVal) ccRadVal.textContent = next.radius + 'px';
      applyTheme({ customComposer: next });
    }

    if (ccEnabledEl) ccEnabledEl.addEventListener('change', () => pushCustomComposer({ enabled: ccEnabledEl.checked }));
    if (ccBorderEl) ccBorderEl.addEventListener('input', () => {
      if (ccSyncEl) ccSyncEl.checked = false;
      pushCustomComposer({ syncBorder: false });
    });
    [ccBgEl, ccSyncEl, ccDoubleEl, ccStickerEl, ccOpEl, ccRadEl].forEach(el => {
      if (el) el.addEventListener('input', () => pushCustomComposer());
    });
    container.querySelectorAll('.agy-cc-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tone = btn.dataset.tone || 'auto';
        pushCustomComposer({ pillTone: tone });
        container.querySelectorAll('.agy-cc-pill-btn').forEach(b => {
          const act = b.dataset.tone === tone;
          b.style.borderColor = act ? mainTheme.primary : mBorder;
          b.style.background = act ? mainTheme.glow : mBtnBg;
          b.style.color = act ? mHeading : mLabel;
        });
      });
    });
    if (ccResetBtn) {
      ccResetBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_CUSTOM_COMPOSER);
        applyTheme({ customComposer: {} });
        renderThemePanels(container);
      });
    }

    // --- Palette Editor, Auto-Palette & Custom Preset Manager ---
    const presetStatus = container.querySelector('#agy-preset-status');
    const palPrimEl = container.querySelector('#agy-pal-primary');
    const palSecEl = container.querySelector('#agy-pal-secondary');
    const palGlassEl = container.querySelector('#agy-pal-glass');
    const palAiEl = container.querySelector('#agy-pal-ai');
    const palLightEl = container.querySelector('#agy-pal-light');
    const palAutoBtn = container.querySelector('#agy-pal-auto');
    const palResetBtn = container.querySelector('#agy-pal-reset');

    function pushCustomPalette(extra) {
      const next = {
        enabled: true,
        primary: palPrimEl ? palPrimEl.value : palPrimary,
        secondary: palSecEl ? palSecEl.value : palSecondary,
        glassColor: palGlassEl ? palGlassEl.value : palGlass,
        aiCardColor: palAiEl ? palAiEl.value : palAiCard,
        isLight: palLightEl ? palLightEl.checked : palIsLight,
        ...(extra || {})
      };
      applyTheme({ customPalette: next });
    }
    [palPrimEl, palSecEl, palGlassEl, palAiEl].forEach(el => {
      if (el) el.addEventListener('input', () => pushCustomPalette());
    });
    if (palLightEl) {
      palLightEl.addEventListener('change', () => {
        pushCustomPalette();
        renderThemePanels(container);
      });
    }
    if (palAutoBtn) {
      palAutoBtn.addEventListener('click', () => {
        const curSt = getState();
        const curAll = getAllThemes(curSt);
        const curTh = curAll[curSt.themeName] || curAll[DEFAULT_THEME_KEY];
        const imgSrc = resolveAssetRef(curSt.customWp || curTh.wallpaper || '');
        if (!imgSrc) {
          showStatus(presetStatus, 'Hãy tải hoặc chọn 1 ảnh nền trước khi rút màu.', true);
          return;
        }
        showStatus(presetStatus, 'Đang phân tích màu ảnh nền...', false);
        extractAutoPaletteFromImage(imgSrc, (palRes, errMsg) => {
          if (errMsg || !palRes) {
            showStatus(presetStatus, errMsg || 'Không rút được màu.', true);
            return;
          }
          applyTheme({ customPalette: palRes });
          renderThemePanels(container);
          const nextStatus = container.querySelector('#agy-preset-status');
          showStatus(nextStatus, `Đã tự phối bảng màu (${palRes.isLight ? 'Light' : 'Dark'}) từ ảnh nền!`, false);
        });
      });
    }
    if (palResetBtn) {
      palResetBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_CUSTOM_PALETTE);
        applyTheme({ customPalette: {} });
        renderThemePanels(container);
      });
    }

    function captureCurrentPreset(name, concept) {
      const curSt = getState();
      const curAll = getAllThemes(curSt);
      const curBase = curAll[curSt.themeName] || curAll[DEFAULT_THEME_KEY];
      const curEff = (curSt.customPalette && curSt.customPalette.enabled)
        ? buildThemeFromPalette(curBase, curSt.customPalette)
        : curBase;
      let wpRef = curSt.customWp || curBase.wallpaper || '';
      if (wpRef.startsWith('data:image/')) wpRef = persistUploadedAsset(wpRef, 'wp');
      let uAvRef = curSt.userAvatar === 'none' ? '' : (curSt.userAvatar || curBase.userAvatar || '');
      if (uAvRef.startsWith('data:image/')) uAvRef = persistUploadedAsset(uAvRef, 'av_user');
      let aAvRef = curSt.agentAvatar === 'none' ? '' : (curSt.agentAvatar || curBase.agentAvatar || '');
      if (aAvRef.startsWith('data:image/')) aAvRef = persistUploadedAsset(aAvRef, 'av_agent');
      return {
        concept: concept || `Custom • ${curEff.isLight ? 'Light' : 'Dark'} Glass`,
        baseTheme: THEMES[curSt.themeName] ? curSt.themeName : (curBase.__rawCustomPreset ? curBase.__rawCustomPreset.baseTheme : DEFAULT_THEME_KEY),
        isLight: Boolean(curEff.isLight),
        primary: palPrimEl ? palPrimEl.value : curEff.primary,
        secondary: palSecEl ? palSecEl.value : curEff.secondary,
        glassColor: palGlassEl ? palGlassEl.value : cssColorToHex(curEff.sidebarBg, '#140e16'),
        aiCardColor: palAiEl ? palAiEl.value : cssColorToHex(curEff.aiCardBg, '#140e16'),
        wallpaper: wpRef,
        wpPosition: curSt.wpPosition || curBase.bgPosition || 'center center',
        dimming: curSt.dimming,
        glassBlur: curSt.glassBlur,
        userAvatar: uAvRef,
        agentAvatar: aAvRef,
        avatarSize: curSt.avatarSize,
        avatarRadius: curSt.avatarRadius,
        inputStyle: curSt.inputStyle,
        customBubble: curSt.customBubble && curSt.customBubble.enabled ? curSt.customBubble : {},
        customComposer: curSt.customComposer && curSt.customComposer.enabled ? curSt.customComposer : {}
      };
    }

    const presetNameInput = container.querySelector('#agy-preset-name-input');
    const presetConceptInput = container.querySelector('#agy-preset-concept-input');
    const presetSaveBtn = container.querySelector('#agy-preset-save-btn');
    const presetUpdateBtn = container.querySelector('#agy-preset-update-btn');

    if (presetSaveBtn) {
      presetSaveBtn.addEventListener('click', () => {
        const name = presetNameInput ? presetNameInput.value.trim() : '';
        if (!name) {
          showStatus(presetStatus, 'Vui lòng nhập tên Preset mới.', true);
          return;
        }
        if (THEMES[name]) {
          showStatus(presetStatus, `Tên "${name}" trùng với preset mặc định, hãy chọn tên khác.`, true);
          return;
        }
        const curSt = getState();
        const nextPresets = { ...(curSt.customPresets || {}) };
        nextPresets[name] = captureCurrentPreset(name, presetConceptInput ? presetConceptInput.value.trim() : '');
        applyTheme({
          customPresets: nextPresets,
          themeName: name,
          bubbleName: name,
          customWp: '',
          userAvatar: '',
          agentAvatar: '',
          customPalette: {}
        });
        renderThemePanels(container);
        const nextStatus = container.querySelector('#agy-preset-status');
        showStatus(nextStatus, `Đã lưu Preset "${name}"!`, false);
      });
    }

    if (presetUpdateBtn) {
      presetUpdateBtn.addEventListener('click', () => {
        const curSt = getState();
        const name = curSt.themeName;
        if (!curSt.customPresets || !curSt.customPresets[name]) return;
        const nextPresets = { ...curSt.customPresets };
        const existingConcept = nextPresets[name].concept || '';
        nextPresets[name] = captureCurrentPreset(name, (presetConceptInput && presetConceptInput.value.trim()) || existingConcept);
        applyTheme({
          customPresets: nextPresets,
          customWp: '',
          userAvatar: '',
          agentAvatar: '',
          customPalette: {}
        });
        renderThemePanels(container);
        const nextStatus = container.querySelector('#agy-preset-status');
        showStatus(nextStatus, `Đã cập nhật Preset "${name}"!`, false);
      });
    }

    container.querySelectorAll('.agy-preset-del-btn').forEach(delBtn => {
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetName = delBtn.dataset.del;
        const curSt = getState();
        if (!curSt.customPresets || !curSt.customPresets[targetName]) return;
        const nextPresets = { ...curSt.customPresets };
        delete nextPresets[targetName];
        const patch = { customPresets: nextPresets };
        if (curSt.themeName === targetName) {
          patch.themeName = DEFAULT_THEME_KEY;
          patch.bubbleName = DEFAULT_THEME_KEY;
        }
        applyTheme(patch);
        renderThemePanels(container);
      });
    });

    container.querySelectorAll('.agy-preset-card').forEach(card => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        const curSt = getState();
        const savedPreset = curSt.customPresets && curSt.customPresets[name];
        const patch = { themeName: name, bubbleName: name, customPalette: {} };
        if (!window.__AGY_KEEP_WP_ON_PRESET__) {
          patch.customWp = '';
          patch.wpPosition = '';
        }
        if (savedPreset) {
          patch.dimming = savedPreset.dimming !== undefined ? savedPreset.dimming : curSt.dimming;
          patch.glassBlur = savedPreset.glassBlur !== undefined ? savedPreset.glassBlur : curSt.glassBlur;
          patch.inputStyle = savedPreset.inputStyle || 'sync';
          patch.customBubble = savedPreset.customBubble || {};
          patch.customComposer = savedPreset.customComposer || {};
          patch.userAvatar = '';
          patch.agentAvatar = '';
        } else {
          patch.customBubble = {};
          patch.customComposer = {};
        }
        applyTheme(patch);
        renderThemePanels(container);
      });
    });

    container.querySelectorAll('.agy-bubble-card').forEach(card => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        applyTheme({ bubbleName: name, customBubble: {} });
        renderThemePanels(container);
      });
    });

    container.querySelectorAll('.agy-input-card').forEach(card => {
      card.addEventListener('click', () => {
        const styleKey = card.dataset.style;
        applyTheme({ inputStyle: styleKey, customComposer: {} });
        renderThemePanels(container);
      });
    });

    if (savedScrollTop > 0) {
      container.scrollTop = savedScrollTop;
      requestAnimationFrame(() => {
        container.scrollTop = savedScrollTop;
      });
    }
  }

  function injectMainSidebarButton() {
    if (document.getElementById('agy-custom-theme-sidebar-btn')) return;

    const sidebar = document.querySelector('.bg-sidebar');
    if (!sidebar) return;

    const spans = Array.from(sidebar.querySelectorAll('span'));
    const anchorLabels = ['Customizations', 'Plugins', 'Automations', 'Projects'];
    let customSpan = null;
    for (const label of anchorLabels) {
      customSpan = spans.find(s => s.textContent?.trim() === label);
      if (customSpan) break;
    }
    if (!customSpan) return;

    const row = customSpan.closest('a, button, div[role="button"], .group\\/headerbtn') || customSpan.parentElement;
    if (!row || !row.parentNode) return;

    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-sidebar-btn';
    btn.type = 'button';
    btn.className = 'w-full flex items-center gap-2.5 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg transition-colors cursor-pointer select-none';
    btn.style.cssText = 'text-align: left;';
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
      <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Custom theme</span>
    `;

    row.parentNode.insertBefore(btn, row.nextSibling);

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function injectSettingsModalButton() {
    const modal = document.querySelector('.settings-modal-container');
    if (!modal || document.getElementById('agy-custom-theme-settings-btn')) return;

    const headers = Array.from(modal.querySelectorAll('h2, h3'));
    const appearanceHeader = headers.find(h => h.textContent?.trim() === 'Appearance');
    if (!appearanceHeader) return;

    let targetContainer = appearanceHeader.parentElement;
    while (targetContainer && !targetContainer.className.includes('justify-between') && targetContainer !== modal) {
      targetContainer = targetContainer.parentElement;
    }

    if (!targetContainer || !targetContainer.parentNode) return;

    Array.from(targetContainer.parentNode.children).forEach(child => {
      if (child.id === 'agy-custom-theme-settings-btn') child.remove();
    });

    const activeSt = getState();
    const activeTh = THEMES[activeSt.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-settings-btn';
    btn.type = 'button';
    btn.className = 'select-none rounded px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer';
    btn.style.cssText = `background: ${activeTh.btnBg || 'rgba(15, 30, 58, 0.72)'}; color: ${activeTh.isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${activeTh.borderColor || 'rgba(255, 255, 255, 0.25)'}; box-shadow: 0 2px 10px ${activeTh.glow || 'rgba(0, 0, 0, 0.25)'}; margin-top: 8px; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 6px;`;
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
      <span>Open Custom Theme Studio</span>
    `;

    targetContainer.parentNode.insertBefore(btn, targetContainer.nextSibling);

    btn.addEventListener('click', () => {
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function hookSidebarScroll() {
    if (!window.__AGY_SCROLL_AC__) return;
    const scrollers = document.querySelectorAll('.agy-shell .bg-sidebar .overflow-y-auto');
    scrollers.forEach(sc => {
      if (sc.dataset.agyScrollBound) return;
      sc.dataset.agyScrollBound = '1';
      const sync = () => sc.classList.toggle('agy-scrolled', sc.scrollTop > 2);
      sync();
      sc.addEventListener('scroll', sync, { passive: true, signal: window.__AGY_SCROLL_AC__.signal });
    });
  }

  function syncShellMetrics() {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    const split = shell.querySelector('[data-testid="sidebar-split"]');
    const sidebarPane = split ? split.firstElementChild : null;
    const titleBar = shell.querySelector('[class*="@container/titlebar"]');
    const sw = sidebarPane ? Math.round(sidebarPane.getBoundingClientRect().width) : 0;
    const shellRect = shell.getBoundingClientRect();
    const hdrBottom = titleBar ? Math.round(titleBar.getBoundingClientRect().bottom - shellRect.top) : 35;
    shell.style.setProperty('--agy-sidebar-w', sw + 'px');
    shell.style.setProperty('--agy-hdr-h', hdrBottom + 'px');

    const hasHoleAttr = document.body.getAttribute('data-has-browser-hole') === 'true';
    const holeEl = hasHoleAttr ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') : null;
    if (holeEl) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_HOLE_EL__ !== holeEl) {
        try { window.__AGY_SHELL_RO__.observe(holeEl); } catch (e) {}
        window.__AGY_HOLE_EL__ = holeEl;
      }
      const hRect = holeEl.getBoundingClientRect();
      if (hRect.width > 1 && hRect.height > 1) {
        const l = Math.max(0, Math.round(hRect.left - shellRect.left));
        const t = Math.max(0, Math.round(hRect.top - shellRect.top));
        const r = Math.max(l, Math.round(hRect.right - shellRect.left));
        const b = Math.max(t, Math.round(hRect.bottom - shellRect.top));
        shell.style.setProperty(
          '--agy-hole-clip',
          `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px, ${l}px ${t}px)`
        );
        shell.dataset.agyHoleActive = '1';
        delete shell.dataset.agySideGlass;
        return;
      }
    }
    window.__AGY_HOLE_EL__ = null;
    delete shell.dataset.agyHoleActive;
    shell.style.removeProperty('--agy-hole-clip');

    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (sideBody) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_SIDE_EL__ !== sideBody) {
        try { window.__AGY_SHELL_RO__.observe(sideBody); } catch (e) {}
        window.__AGY_SIDE_EL__ = sideBody;
      }
      const sRect = sideBody.getBoundingClientRect();
      const hasContent = sideBody.children.length > 0;
      if (hasContent && sRect.width > 24 && sRect.height > 24 && sRect.left < shellRect.right - 8 && sRect.right > shellRect.left + 8) {
        const sl = Math.max(sw, Math.round(sRect.left - shellRect.left));
        const st = Math.max(hdrBottom, Math.round(sRect.top - shellRect.top));
        const sr = Math.min(Math.round(shellRect.width), Math.max(sl, Math.round(sRect.right - shellRect.left)));
        const sb = Math.min(Math.round(shellRect.height), Math.max(st, Math.round(sRect.bottom - shellRect.top)));
        if (sr - sl > 20 && sb - st > 20) {
          shell.style.setProperty('--agy-side-l', sl + 'px');
          shell.style.setProperty('--agy-side-t', st + 'px');
          shell.style.setProperty('--agy-side-r', sr + 'px');
          shell.style.setProperty('--agy-side-b', sb + 'px');
          shell.dataset.agySideGlass = '1';
          return;
        }
      }
    }
    delete shell.dataset.agySideGlass;
  }

  function hookShellMetrics(forceSync = false) {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    let needsSync = forceSync;
    if (!shell.dataset.agyTboMounted) {
      shell.dataset.agyTboMounted = '1';
      scheduleTitleBarSync();
      needsSync = true;
    }
    if (window.__AGY_LAST_GLASS__ && window.__AGY_LAST_GLASS__.url && !shell.style.getPropertyValue('--agy-l-glass-bg')) {
      shell.style.setProperty('--agy-l-glass-bg', 'url("' + window.__AGY_LAST_GLASS__.url + '")');
    }
    if (!window.__AGY_SHELL_RO__ && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncShellMetrics);
      ro.observe(shell);
      window.__AGY_SHELL_RO__ = ro;
      needsSync = true;
    }
    if (window.__AGY_SHELL_RO__) {
      const sidebarPane = shell.querySelector('[data-testid="sidebar-split"]')?.firstElementChild;
      if (sidebarPane && window.__AGY_SIDEBAR_PANE_EL__ !== sidebarPane) {
        try { window.__AGY_SHELL_RO__.observe(sidebarPane); } catch (e) {}
        window.__AGY_SIDEBAR_PANE_EL__ = sidebarPane;
        needsSync = true;
      }
    }
    const holeEl = document.body.getAttribute('data-has-browser-hole') === 'true'
      ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])')
      : null;
    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (holeEl !== window.__AGY_HOLE_EL__ || sideBody !== window.__AGY_SIDE_EL__) {
      needsSync = true;
    }
    if (needsSync) syncShellMetrics();
  }

  function tick(forceShell = false) {
    injectMainSidebarButton();
    injectSettingsModalButton();
    hookSidebarScroll();
    hookShellMetrics(forceShell);
  }

  function scheduleShellSync() {
    if (window.__AGY_SHELL_RAF__) return;
    window.__AGY_SHELL_RAF__ = requestAnimationFrame(() => {
      window.__AGY_SHELL_RAF__ = 0;
      hookShellMetrics(true);
    });
  }

  // Coalesce rapid React DOM updates (e.g., AI token streaming) to ~5Hz so layout/reflow stays near 0% CPU
  function scheduleTick() {
    if (window.__AGY_TICK_TIMER__ || window.__AGY_TICK_RAF__) return;
    window.__AGY_TICK_TIMER__ = setTimeout(() => {
      window.__AGY_TICK_TIMER__ = 0;
      window.__AGY_TICK_RAF__ = requestAnimationFrame(() => {
        window.__AGY_TICK_RAF__ = 0;
        tick(false);
      });
    }, 200);
  }

  function onDomMutation(mutations) {
    let attrChanged = false;
    let relevantChildChange = false;
    const sidebarBtnExists = Boolean(document.getElementById('agy-custom-theme-sidebar-btn'));
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      if (m.type === 'attributes') {
        attrChanged = true;
        break;
      }
      if (m.type === 'childList') {
        const t = m.target;
        // Skip high-frequency chat token streaming, composer typing & chat pet particles
        if (t && t.nodeType === 1 && t.closest && (t.closest('[data-testid="agent-response"]') || t.closest('.surface-composer') || t.closest('#agy-chat-pet-root') || t.closest('#agy-roof-pet-root') || t.closest('#agy-pet-portal-layer'))) {
          continue;
        }
        relevantChildChange = true;
      }
    }
    if (attrChanged) {
      scheduleShellSync();
    } else if (relevantChildChange) {
      scheduleTick();
    }
  }

  function boot() {
    clearTitleBarTimers();
    destroyChatPet();
    destroyRoofPet();
    const portalLayer = document.getElementById('agy-pet-portal-layer');
    if (portalLayer) portalLayer.remove();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
    }
    window.__AGY_SCROLL_AC__ = new AbortController();
    window.addEventListener('load', () => scheduleTitleBarSync(), { signal: window.__AGY_SCROLL_AC__.signal });
    window.addEventListener('focus', () => syncTitleBarOverlay(), { signal: window.__AGY_SCROLL_AC__.signal });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) syncTitleBarOverlay();
    }, { signal: window.__AGY_SCROLL_AC__.signal });
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => delete el.dataset.agyScrollBound);
    document.querySelectorAll('[data-agy-tbo-mounted]').forEach(el => delete el.dataset.agyTboMounted);
    const staleBackdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (staleBackdrop) staleBackdrop.remove();
    const stalePxBackdrop = document.getElementById('agy-pixel-studio-backdrop');
    if (stalePxBackdrop) stalePxBackdrop.remove();
    const staleSidebarBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (staleSidebarBtn) staleSidebarBtn.remove();
    const staleSettingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (staleSettingsBtn) staleSettingsBtn.remove();

    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    applyTheme();
    if (window.__AGY_MODAL_OBSERVER__) {
      window.__AGY_MODAL_OBSERVER__.disconnect();
    }
    if (document.body) {
      window.__AGY_MODAL_OBSERVER__ = new MutationObserver(onDomMutation);
      window.__AGY_MODAL_OBSERVER__.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-has-browser-hole', 'data-browser-hole']
      });
    }
    tick(true);
  }

  if (document.body && (document.head || document.documentElement)) {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  }

  return 'Antigravity Custom Theme Engine Ready!';
})();
