(() => {
  const symbols = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  const fallbackNames = [
    'Hydro', 'Heli', 'Liti', 'Beri', 'Bo', 'Cacbon', 'Nitơ', 'Oxi', 'Flo', 'Neon',
    'Natri', 'Magie', 'Nhôm', 'Silic', 'Photpho', 'Lưu huỳnh', 'Clo', 'Argon',
    'Kali', 'Canxi', 'Scandi', 'Titan', 'Vanadi', 'Crom', 'Mangan', 'Sắt', 'Coban', 'Niken', 'Đồng', 'Kẽm', 'Gali', 'Germani', 'Asen', 'Selen', 'Brom', 'Kripton',
    'Rubidi', 'Stronti', 'Ytri', 'Zirconi', 'Niobi', 'Molipden', 'Tecneti', 'Ruteni', 'Rodi', 'Paladi', 'Bạc', 'Cadimi', 'Indi', 'Thiếc', 'Antimon', 'Telua', 'Iốt', 'Xenon',
    'Cesi', 'Bari', 'Lantan', 'Ceri', 'Praseodim', 'Neodim', 'Prometi', 'Samari', 'Europi', 'Gadolini', 'Terbi', 'Disprosi', 'Holmi', 'Erbi', 'Tuli', 'Yterbi', 'Luteti',
    'Hafni', 'Tantan', 'Vonfram', 'Reni', 'Osmi', 'Iridi', 'Platin', 'Vàng', 'Thủy ngân', 'Tali', 'Chì', 'Bismut', 'Poloni', 'Astatin', 'Radon',
    'Fransi', 'Radi', 'Actini', 'Tori', 'Protactini', 'Urani', 'Neptuni', 'Plutoni', 'Americi', 'Curi', 'Berkeli', 'Californi', 'Ensteni', 'Fermi', 'Mendelevi', 'Nobeli', 'Lawrenci',
    'Rutherfordi', 'Dubni', 'Seaborghi', 'Bori', 'Hasi', 'Meitneri', 'Darmstadti', 'Rơnghen', 'Copernici', 'Nihoni', 'Flerovi', 'Moscovi', 'Livermori', 'Tennessine', 'Oganesson'
  ];
  const englishNames = 'Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitneri Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(' ');

  const rows = [
    ['H', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'He'],
    ['Li', 'Be', null, null, null, null, null, null, null, null, null, null, 'B', 'C', 'N', 'O', 'F', 'Ne'],
    ['Na', 'Mg', null, null, null, null, null, null, null, null, null, null, 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
    ['K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'],
    ['Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe'],
    ['Cs', 'Ba', 'La', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn'],
    ['Fr', 'Ra', 'Ac', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds', 'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og']
  ];
  const lanthanoids = 'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' ');
  const actinoids = 'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
  const sets = {
    'Kim loại kiềm': 'Li Na K Rb Cs Fr',
    'Kim loại kiềm thổ': 'Be Mg Ca Sr Ba Ra',
    'Á kim': 'B Si Ge As Sb Te Po',
    'Phi kim': 'H C N O P S Se',
    'Halogen': 'F Cl Br I At Ts',
    'Khí hiếm': 'He Ne Ar Kr Xe Rn Og',
    'Kim loại hậu chuyển tiếp': 'Al Ga In Sn Tl Pb Bi Nh Fl Mc Lv',
    'Họ Lantan': lanthanoids.join(' '),
    'Họ Actini': actinoids.join(' ')
  };
  const categoryKeyToDisplay = {
    'alkali-metal': 'Kim loại kiềm',
    'alkaline-earth': 'Kim loại kiềm thổ',
    'transition-metal': 'Kim loại chuyển tiếp',
    'post-transition': 'Kim loại hậu chuyển tiếp',
    'metalloid': 'Á kim',
    'nonmetal': 'Phi kim',
    'halogen': 'Halogen',
    'noble-gas': 'Khí hiếm',
    'lanthanide': 'Họ Lantan',
    'actinide': 'Họ Actini'
  };
  const categoryAliasMap = {
    'Kim loại yếu': 'Kim loại hậu chuyển tiếp',
    'Bán kim': 'Á kim',
    'Lantanid': 'Họ Lantan',
    'Actinid': 'Họ Actini'
  };
  const categoryColors = {
    'Kim loại kiềm': '#ff718c', 'Kim loại kiềm thổ': '#ffad70',
    'Kim loại chuyển tiếp': '#ffc66e', 'Kim loại hậu chuyển tiếp': '#69d6bd',
    'Á kim': '#78d6a4', 'Phi kim': '#6cb8ff', 'Halogen': '#a38cff',
    'Khí hiếm': '#e58bff', 'Họ Lantan': '#ff8fc2', 'Họ Actini': '#ff9278'
  };
  const subshellOrder = [
    [1, 's', 2], [2, 's', 2], [2, 'p', 6], [3, 's', 2], [3, 'p', 6],
    [4, 's', 2], [3, 'd', 10], [4, 'p', 6], [5, 's', 2], [4, 'd', 10],
    [5, 'p', 6], [6, 's', 2], [4, 'f', 14], [5, 'd', 10], [6, 'p', 6],
    [7, 's', 2], [5, 'f', 14], [6, 'd', 10], [7, 'p', 6]
  ];
  const configurationAdjustments = {
    24: { '4s': -1, '3d': 1 }, 29: { '4s': -1, '3d': 1 }, 41: { '5s': -1, '4d': 1 },
    42: { '5s': -1, '4d': 1 }, 44: { '5s': -1, '4d': 1 }, 45: { '5s': -1, '4d': 1 },
    46: { '5s': -2, '4d': 2 }, 47: { '5s': -1, '4d': 1 }, 57: { '4f': -1, '5d': 1 },
    58: { '4f': -1, '5d': 1 }, 64: { '4f': -1, '5d': 1 }, 78: { '6s': -1, '5d': 1 },
    79: { '6s': -1, '5d': 1 }, 89: { '5f': -1, '6d': 1 }, 90: { '5f': -2, '6d': 2 },
    91: { '5f': -1, '6d': 1 }, 92: { '5f': -1, '6d': 1 }, 93: { '5f': -1, '6d': 1 },
    96: { '5f': -1, '6d': 1 }, 103: { '7p': 1, '6d': -1 }
  };
  const nobleGasCores = [
    { symbol: 'Rn', atomicNumber: 86 },
    { symbol: 'Xe', atomicNumber: 54 },
    { symbol: 'Kr', atomicNumber: 36 },
    { symbol: 'Ar', atomicNumber: 18 },
    { symbol: 'Ne', atomicNumber: 10 },
    { symbol: 'He', atomicNumber: 2 }
  ];
  const ionOverrides = {
    H: [0, 1, -1],
    C: [0, 4, -4],
    N: [0, -3, 3, 5],
    O: [0, -2],
    P: [0, -3, 3, 5],
    S: [0, -2, 4, 6],
    Cr: [0, 2, 3, 6],
    Mn: [0, 2, 4, 7],
    Fe: [0, 2, 3],
    Co: [0, 2, 3],
    Ni: [0, 2, 3],
    Cu: [0, 1, 2],
    Zn: [0, 2],
    Ag: [0, 1],
    Sn: [0, 2, 4],
    Au: [0, 1, 3],
    Hg: [0, 1, 2],
    Pb: [0, 2, 4]
  };

  const groupRomanMap = {
    1: 'IA', 2: 'IIA', 3: 'IIIB', 4: 'IVB', 5: 'VB', 6: 'VIB', 7: 'VIIB',
    8: 'VIIIB', 9: 'VIIIB', 10: 'VIIIB', 11: 'IB', 12: 'IIB',
    13: 'IIIA', 14: 'IVA', 15: 'VA', 16: 'VIA', 17: 'VIIA', 18: 'VIIIA'
  };
  const groupHeaders = [
    { label: 'IA', colStart: 1, colEnd: 2, row: 1 },
    { label: 'IIA', colStart: 2, colEnd: 3, row: 2 },
    { label: 'IIIB', colStart: 3, colEnd: 4, row: 4 },
    { label: 'IVB', colStart: 4, colEnd: 5, row: 4 },
    { label: 'VB', colStart: 5, colEnd: 6, row: 4 },
    { label: 'VIB', colStart: 6, colEnd: 7, row: 4 },
    { label: 'VIIB', colStart: 7, colEnd: 8, row: 4 },
    { label: 'VIIIB', colStart: 8, colEnd: 11, row: 4 },
    { label: 'IB', colStart: 11, colEnd: 12, row: 4 },
    { label: 'IIB', colStart: 12, colEnd: 13, row: 4 },
    { label: 'IIIA', colStart: 13, colEnd: 14, row: 2 },
    { label: 'IVA', colStart: 14, colEnd: 15, row: 2 },
    { label: 'VA', colStart: 15, colEnd: 16, row: 2 },
    { label: 'VIA', colStart: 16, colEnd: 17, row: 2 },
    { label: 'VIIA', colStart: 17, colEnd: 18, row: 2 },
    { label: 'VIIIA', colStart: 18, colEnd: 19, row: 1 }
  ];

  const positions = new Map();
  rows.forEach((row, period) => row.forEach((symbol, group) => {
    if (symbol) positions.set(symbol, { row: period + 1, column: group + 1, period: period + 1, group: group + 1 });
  }));
  [...lanthanoids, ...actinoids].forEach((symbol, index) => {
    const isLanthanide = index < lanthanoids.length;
    positions.set(symbol, { row: isLanthanide ? 9 : 10, column: (index % lanthanoids.length) + 4, period: isLanthanide ? 6 : 7, group: null });
  });

  function getConfiguration(atomicNumber) {
    const config = {};
    let remaining = atomicNumber;
    for (const [shell, type, capacity] of subshellOrder) {
      const key = `${shell}${type}`;
      const count = Math.min(remaining, capacity);
      config[key] = count;
      remaining -= count;
      if (!remaining) break;
    }
    Object.entries(configurationAdjustments[atomicNumber] || {}).forEach(([key, change]) => {
      config[key] = (config[key] || 0) + change;
    });
    return config;
  }

  function getIonConfiguration(atomicNumber, charge) {
    const config = { ...getConfiguration(atomicNumber) };
    if (!charge) return config;

    if (charge < 0) {
      let toAdd = Math.abs(charge);
      for (const [shell, type, capacity] of subshellOrder) {
        if (toAdd <= 0) break;
        const key = `${shell}${type}`;
        const current = config[key] || 0;
        if (current < capacity) {
          const add = Math.min(toAdd, capacity - current);
          config[key] = current + add;
          toAdd -= add;
        }
      }
      return config;
    }

    let toRemove = charge;
    const lRank = { f: 3, d: 2, p: 1, s: 0 };
    const occupied = Object.keys(config)
      .filter((k) => config[k] > 0)
      .sort((a, b) => {
        const na = Number(a[0]);
        const nb = Number(b[0]);
        if (nb !== na) return nb - na;
        return lRank[b[1]] - lRank[a[1]];
      });

    for (const key of occupied) {
      if (toRemove <= 0) break;
      const take = Math.min(toRemove, config[key]);
      config[key] -= take;
      toRemove -= take;
    }
    return config;
  }

  function getShells(config) {
    const shells = Array(7).fill(0);
    Object.entries(config).forEach(([key, count]) => {
      if (count > 0) shells[Number(key[0]) - 1] += count;
    });
    return shells.filter((count) => count > 0);
  }

  function getCommonIons(element) {
    if (ionOverrides[element.symbol]) return ionOverrides[element.symbol];
    if (element.category === 'Khí hiếm') return [0];
    if (element.category === 'Kim loại kiềm') return [0, 1];
    if (element.category === 'Kim loại kiềm thổ') return [0, 2];
    if (element.category === 'Halogen') return [0, -1];
    if (element.category === 'Phi kim') {
      if (element.group === 16) return [0, -2];
      if (element.group === 15) return [0, -3];
      return [0];
    }
    if (element.category === 'Kim loại hậu chuyển tiếp') {
      if (element.group === 13) return [0, 3];
      if (element.group === 14) return [0, 2, 4];
      return [0, 3];
    }
    if (element.category === 'Họ Lantan' || element.category === 'Họ Actini') return [0, 3];
    if (element.category === 'Á kim') return [0, 3];
    return [0, 2, 3];
  }

  function formatIonLabel(symbol, charge) {
    if (!charge) return symbol;
    const abs = Math.abs(charge);
    const sign = charge > 0 ? '+' : '−';
    return `${symbol}<sup>${abs > 1 ? abs : ''}${sign}</sup>`;
  }

  function normalizeCategoryName(rawCategory, categoryKey, symbol) {
    if (categoryKey && categoryKeyToDisplay[categoryKey]) {
      return categoryKeyToDisplay[categoryKey];
    }
    if (rawCategory && categoryAliasMap[rawCategory]) {
      return categoryAliasMap[rawCategory];
    }
    if (rawCategory && categoryColors[rawCategory]) {
      return rawCategory;
    }
    return Object.keys(sets).find((name) => sets[name].split(' ').includes(symbol)) || 'Kim loại chuyển tiếp';
  }

  function buildElectronegativityHtml(pauling, allen, note) {
    if (pauling !== null && !Number.isNaN(pauling)) {
      return `${pauling} <span class="detail-subnote">Thang Pauling</span>`;
    }
    if (allen !== null && !Number.isNaN(allen)) {
      return `Không có (Pauling)<span class="detail-subnote">Tham khảo thang Allen: ${allen}</span>`;
    }
    return `Chưa xác định<span class="detail-subnote">${note || 'Nguyên tố siêu nặng nhân tạo, chu kỳ bán rã cực ngắn'}</span>`;
  }

  const coreBySymbol = new Map(
    (Array.isArray(window.elementData) ? window.elementData : []).map((item) => [item.symbol, item])
  );

  const elements = symbols.map((symbol, index) => {
    const atomicNumber = index + 1;
    const coreItem = coreBySymbol.get(symbol) || {};
    const extraAtomic = window.atomicData?.[symbol] || {};
    const extraMass = window.atomicMassData?.[symbol] || {};
    const extraEneg = window.electronegativityData?.[symbol] || {};
    const extraIsoList = Array.isArray(window.isotopeData?.[symbol]) ? window.isotopeData[symbol] : [];

    const position = positions.get(symbol);
    const category = normalizeCategoryName(coreItem.category, coreItem.categoryKey, symbol);
    const configuration = getConfiguration(atomicNumber);

    const massRaw = coreItem.mass ?? extraAtomic.mass ?? extraMass.mass ?? null;
    const mass = massRaw !== null && !Number.isNaN(Number(massRaw)) ? Number(massRaw) : null;
    const massDisplay = coreItem.massDisplay
      || extraAtomic.massDisplay
      || extraMass.massDisplay
      || (mass !== null ? String(mass) : '—');

    const paulingRaw = coreItem.electronegativity ?? extraAtomic.electronegativity ?? extraEneg.pauling ?? null;
    const electronegativity = paulingRaw !== null && !Number.isNaN(Number(paulingRaw)) ? Number(paulingRaw) : null;

    const allenRaw = coreItem.allenElectronegativity ?? extraAtomic.allenElectronegativity ?? extraEneg.allen ?? null;
    const allenElectronegativity = allenRaw !== null && !Number.isNaN(Number(allenRaw)) ? Number(allenRaw) : null;

    const electronegativityNote = coreItem.electronegativityNote || extraEneg.note || null;
    const electronegativityDisplay = electronegativity !== null
      ? String(electronegativity)
      : allenElectronegativity !== null
        ? `Không có (Allen: ${allenElectronegativity})`
        : 'Chưa xác định';

    const state = (coreItem.state || '—').trim() || '—';
    const condensedRaw = (coreItem.electronConfig || '').trim();
    const approxNeutrons = mass !== null ? Math.max(0, Math.round(mass - atomicNumber)) : null;
    const stableIsotopes = extraIsoList.filter((iso) => iso && iso.stable);
    const candidateIsotopes = stableIsotopes.length ? stableIsotopes : extraIsoList;
    let chosenIso = null;
    if (candidateIsotopes.length) {
      if (approxNeutrons !== null) {
        chosenIso = candidateIsotopes.reduce((best, cur) => {
          const curN = typeof cur.n === 'number' ? cur.n : (typeof cur.a === 'number' ? cur.a - atomicNumber : approxNeutrons);
          const bestN = typeof best.n === 'number' ? best.n : (typeof best.a === 'number' ? best.a - atomicNumber : approxNeutrons);
          return Math.abs(curN - approxNeutrons) < Math.abs(bestN - approxNeutrons) ? cur : best;
        }, candidateIsotopes[0]);
      } else {
        chosenIso = candidateIsotopes[0];
      }
    }
    const neutrons = chosenIso && typeof chosenIso.n === 'number'
      ? chosenIso.n
      : chosenIso && typeof chosenIso.a === 'number'
        ? Math.max(0, chosenIso.a - atomicNumber)
        : Math.max(0, Math.round((mass || atomicNumber) - atomicNumber));

    return {
      symbol,
      name: coreItem.name || extraAtomic.name || fallbackNames[index] || symbol,
      englishName: coreItem.englishName || extraAtomic.englishName || englishNames[index] || symbol,
      number: atomicNumber,
      mass,
      massDisplay,
      neutrons,
      category,
      state,
      electronegativity,
      allenElectronegativity,
      electronegativityDisplay,
      electronegativityHtml: buildElectronegativityHtml(electronegativity, allenElectronegativity, electronegativityNote),
      condensedRaw,
      configuration,
      shells: getShells(configuration),
      ...position
    };
  });

  const elementBySymbol = new Map(elements.map((el) => [el.symbol, el]));

  const table = document.querySelector('#periodic-table');
  const search = document.querySelector('#search');
  const clearSearch = document.querySelector('#clear-search');
  const emptyState = document.querySelector('#empty-state');
  const atomModel = document.querySelector('#atom-model');
  const zoomAtomModel = document.querySelector('#zoom-atom-model');
  const modelDialog = document.querySelector('#model-dialog');
  const zoomConfiguration = document.querySelector('#zoom-configuration');
  const zoomReset = document.querySelector('#reset-zoom');
  const toggleAnimBtn = document.querySelector('#toggle-anim');
  const orbitSpeedInput = document.querySelector('#orbit-speed');
  const ionSelector = document.querySelector('#ion-selector');
  const zoomIonSelector = document.querySelector('#zoom-ion-selector');
  const orbitalBoxes = document.querySelector('#orbital-boxes');
  const heatmapToggle = document.querySelector('#heatmap-toggle');
  const heatmapScale = document.querySelector('#heatmap-scale');
  const formulaInput = document.querySelector('#formula-input');
  const clearFormulaBtn = document.querySelector('#clear-formula');
  const formulaResult = document.querySelector('#formula-result');

  const cards = new Map();
  let selected = elements[0];
  let currentCharge = 0;
  let highlightedSubshell = null;
  let activeStateFilter = 'all';
  let activeCategoryFilter = null;
  let heatmapEnabled = false;
  let formulaHitSymbols = new Set();

  const elementFacts = {
    H: 'Hydro là nguyên tố phổ biến nhất trong vũ trụ; phần lớn các ngôi sao lấy năng lượng từ phản ứng nhiệt hạch của hydro.',
    He: 'Heli được phát hiện trong quang phổ Mặt Trời trước khi tìm thấy trên Trái Đất. Tên heli bắt nguồn từ Helios, thần Mặt Trời trong thần thoại Hy Lạp.',
    Li: 'Liti là kim loại nhẹ nhất. Pin lithium-ion giúp cung cấp năng lượng cho nhiều thiết bị điện tử và xe điện.',
    Be: 'Beri được dùng trong một số hợp kim nhẹ, cứng; bụi và hợp chất beri có thể gây hại nên cần được xử lý chuyên nghiệp.',
    B: 'Hợp chất boron có mặt trong thủy tinh borosilicate chịu nhiệt và trong nhiều chất tẩy rửa gia dụng.',
    C: 'Carbon tạo nên kim cương và than chì: hai vật liệu rất khác nhau nhưng đều chỉ gồm các nguyên tử carbon.',
    N: 'Khoảng 78% thể tích khí quyển Trái Đất là nitơ phân tử.',
    O: 'Oxi chiếm khoảng một phần năm không khí và cần thiết cho hô hấp của phần lớn sinh vật.',
    F: 'Flo là nguyên tố có độ âm điện lớn nhất; hợp chất fluoride với lượng thích hợp giúp bảo vệ men răng.',
    Ne: 'Neon phát sáng đỏ cam trong ống phóng điện; nhiều bảng hiệu “neon” hiện đại thực ra dùng các khí khác.',
    Na: 'Natri kim loại phản ứng mạnh với nước, nhưng ion natri lại là chất điện giải quan trọng trong cơ thể.',
    Mg: 'Magie cháy với ánh sáng trắng rất mạnh và là nguyên tố trung tâm trong phân tử diệp lục.',
    Al: 'Nhôm nhẹ, chống ăn mòn nhờ lớp oxit mỏng bảo vệ và có thể tái chế nhiều lần.',
    Si: 'Silic là nền tảng của chip bán dẫn và cũng là thành phần phổ biến trong cát, đá và khoáng vật.',
    P: 'Phốt pho là thành phần thiết yếu của DNA, RNA và ATP—phân tử vận chuyển năng lượng trong tế bào.',
    S: 'Lưu huỳnh góp phần tạo nên mùi đặc trưng của một số hợp chất trong tỏi và trứng thối.',
    Cl: 'Clo được dùng để khử trùng nước, nhưng khí clo đậm đặc rất độc và không được tự ý pha trộn hóa chất tẩy rửa.',
    K: 'Kali là chất điện giải quan trọng giúp tế bào và cơ bắp hoạt động bình thường.',
    Ca: 'Canxi là khoáng chất chính trong xương và răng; vỏ sò cũng thường chứa nhiều hợp chất canxi.',
    Fe: 'Sắt trong hemoglobin giúp máu vận chuyển oxy; lõi Trái Đất cũng chứa rất nhiều sắt.',
    Cu: 'Đồng dẫn điện tốt và có tính kháng khuẩn trên bề mặt; nhiều mái nhà đồng chuyển xanh theo thời gian.',
    Zn: 'Kẽm là vi chất cần thiết cho nhiều enzyme và còn được dùng để mạ thép chống gỉ.',
    Ga: 'Gali có thể nóng chảy gần nhiệt độ phòng (khoảng 30 °C), nhưng không nên thử làm tan chảy kim loại lạ bằng tay.',
    Ge: 'Germani là chất bán dẫn được dùng trong một số thiết bị quang học và linh kiện điện tử.',
    As: 'Asen có lịch sử ứng dụng lâu đời nhưng nhiều hợp chất asen rất độc; cần tránh tiếp xúc và tuân thủ quy định an toàn.',
    Se: 'Selen là vi chất cần thiết với lượng rất nhỏ; quá nhiều selen có thể gây độc.',
    Br: 'Brom là một trong số ít nguyên tố ở thể lỏng gần nhiệt độ phòng; hơi brom có độc tính cao.',
    Kr: 'Kripton được dùng trong một số loại đèn và thiết bị chiếu sáng đặc biệt.',
    Tc: 'Tecneti là nguyên tố đầu tiên được tạo ra nhân tạo; đồng vị techneti-99m được dùng rộng rãi trong chẩn đoán hình ảnh y học.',
    Ag: 'Bạc phản xạ ánh sáng tốt nhất trong các kim loại và có độ dẫn điện rất cao.',
    Sn: 'Thiếc được dùng trong lớp phủ hộp thép và trong một số hợp kim như đồng thiếc.',
    I: 'Iốt cần thiết cho tuyến giáp; muối iốt giúp phòng thiếu hụt iốt ở nhiều cộng đồng.',
    Xe: 'Xenon là khí hiếm nhưng vẫn tạo được hợp chất trong những điều kiện nhất định; nó cũng được dùng trong đèn flash.',
    Au: 'Vàng rất ít phản ứng hóa học, dễ dát mỏng và được dùng trong trang sức, điện tử lẫn các ứng dụng y tế.',
    Hg: 'Thủy ngân là kim loại lỏng ở nhiệt độ phòng. Hơi thủy ngân độc, vì vậy cần xử lý đồ chứa thủy ngân thật cẩn thận.',
    Pb: 'Chì từng được dùng rộng rãi nhưng độc với sức khỏe; nhiều ứng dụng đã bị hạn chế hoặc thay thế.',
    U: 'Urani là nguyên tố nặng tự nhiên được dùng làm nhiên liệu trong một số lò phản ứng hạt nhân.',
    Pu: 'Plutoni là kim loại phóng xạ nhân tạo quan trọng trong lịch sử năng lượng và công nghệ hạt nhân; nó cần được kiểm soát nghiêm ngặt.',
    Am: 'Americi được dùng trong một số thiết bị báo khói ion hóa, với lượng rất nhỏ được niêm kín bên trong.',
    Og: 'Oganesson là nguyên tố nhân tạo có số hiệu nguyên tử 118; chỉ tạo được vài nguyên tử và chúng phân rã rất nhanh.'
  };

  function getElementFact(element) {
    if (elementFacts[element.symbol]) return elementFacts[element.symbol];
    const appText = window.applicationData?.[element.symbol]?.[0]?.text;
    const baseText = `${element.name} (${element.englishName}) có số hiệu nguyên tử ${element.number}, nguyên tử khối trung bình ${element.massDisplay} u, gồm ${element.number} proton và khoảng ${element.neutrons} neutron trong hạt nhân.`;
    return appText ? `${baseText} Ứng dụng tiêu biểu: ${appText}` : `${baseText} Electron của nguyên tử trung hòa phân bố trên ${element.shells.length} lớp.`;
  }

  /* --- 1. MÔ HÌNH NGUYÊN TỬ 2D/3D TƯƠNG TÁC --- */
  const IDENTITY_MAT = [1, 0, 0, 0, 1, 0, 0, 0, 1];

  function multiplyMat3(a, b) {
    return [
      a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
      a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
      a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
      a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
      a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
      a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
      a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
      a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
      a[6] * b[2] + a[7] * b[5] + a[8] * b[8]
    ];
  }

  function eulerToMat3(rx, ry, rz) {
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const rotX = [1, 0, 0, 0, cx, -sx, 0, sx, cx];
    const rotY = [cy, 0, sy, 0, 1, 0, -sy, 0, cy];
    const rotZ = [cz, -sz, 0, sz, cz, 0, 0, 0, 1];
    return multiplyMat3(rotZ, multiplyMat3(rotY, rotX));
  }

  function transformVec3(m, x, y, z) {
    return {
      x: m[0] * x + m[1] * y + m[2] * z,
      y: m[3] * x + m[4] * y + m[5] * z,
      z: m[6] * x + m[7] * y + m[8] * z
    };
  }

  function orthonormalizeMat3(m) {
    let x0 = m[0], x1 = m[3], x2 = m[6];
    let y0 = m[1], y1 = m[4], y2 = m[7];
    const lenX = Math.hypot(x0, x1, x2) || 1;
    x0 /= lenX; x1 /= lenX; x2 /= lenX;
    const dot = x0 * y0 + x1 * y1 + x2 * y2;
    y0 -= dot * x0; y1 -= dot * x1; y2 -= dot * x2;
    const lenY = Math.hypot(y0, y1, y2) || 1;
    y0 /= lenY; y1 /= lenY; y2 /= lenY;
    const z0 = x1 * y2 - x2 * y1;
    const z1 = x2 * y0 - x0 * y2;
    const z2 = x0 * y1 - x1 * y0;
    return [x0, y0, z0, x1, y1, z1, x2, y2, z2];
  }

  function buildNucleusData(protonCount, neutronCount) {
    const total = protonCount + neutronCount;
    const types = [
      ...Array(protonCount).fill('proton'),
      ...Array(neutronCount).fill('neutron')
    ];

    let seed = protonCount * 9301 + 49297;
    for (let i = types.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [types[i], types[j]] = [types[j], types[i]];
    }

    const particles = [];
    if (total <= 1) {
      particles.push({ x: 0, y: 0, z: 0, type: 'proton' });
      return particles;
    }

    const layers = [];
    let remaining = total;
    let layerIdx = 0;
    while (remaining > 0) {
      const cap = layerIdx === 0 ? 1 : Math.round(10 * layerIdx * layerIdx + 2);
      const count = Math.min(remaining, cap);
      layers.push({ count, rNorm: layerIdx === 0 ? 0 : layerIdx });
      remaining -= count;
      layerIdx++;
    }

    const maxLayerR = Math.max(1, layers[layers.length - 1].rNorm);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    let idx = 0;

    layers.forEach((layer) => {
      const r = layer.rNorm / maxLayerR;
      for (let i = 0; i < layer.count && idx < total; i++) {
        if (r === 0) {
          particles.push({ x: 0, y: 0, z: 0, type: types[idx++] });
        } else {
          const theta = (2 * Math.PI * i) / goldenRatio;
          const phi = Math.acos(1 - (2 * (i + 0.5)) / layer.count);
          seed = (seed * 1664525 + 1013904223) >>> 0;
          const jitter = 0.92 + ((seed % 100) / 100) * 0.14;
          particles.push({
            x: r * jitter * Math.sin(phi) * Math.cos(theta),
            y: r * jitter * Math.sin(phi) * Math.sin(theta),
            z: r * jitter * Math.cos(phi),
            type: types[idx++]
          });
        }
      }
    });

    return particles;
  }

  function buildSubshellData(config) {
    const entries = Object.entries(config).filter(([, count]) => count > 0);
    const totalSubshells = entries.length;
    const goldenAngle = 2.39996323;

    return entries.map(([key, count], idx) => {
      const ratio = totalSubshells <= 1 ? 0.35 : idx / (totalSubshells - 1);
      const tiltX = (idx % 2 === 0 ? 1 : -1) * (0.42 + ((idx * 0.37) % 0.78));
      const tiltY = Math.cos(idx * goldenAngle) * 0.95;
      const tiltZ = Math.sin(idx * goldenAngle) * 0.85;
      const eccY = idx % 2 === 0 ? 0.94 : 0.78;
      const speed = 1.65 - ratio * 0.95;

      const electrons = Array.from({ length: count }, (_, eIdx) => {
        const baseAngle = -Math.PI / 2 + idx * 0.42 + (eIdx / count) * Math.PI * 2;
        return { baseAngle, angle: baseAngle };
      });

      return { key, count, ratio, tiltX, tiltY, tiltZ, eccY, speed, electrons };
    });
  }

  function drawShadedSphere(ctx, x, y, radius, type, isHighlighted, isDimmed) {
    if (radius <= 0.4) return;
    ctx.save();
    if (isDimmed) ctx.globalAlpha = 0.25;

    if (type === 'electron') {
      const haloScale = isHighlighted ? 2.9 : 2.1;
      const halo = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius * haloScale);
      halo.addColorStop(0, isHighlighted ? 'rgba(56, 255, 160, 0.75)' : 'rgba(34, 255, 120, 0.45)');
      halo.addColorStop(1, 'rgba(34, 255, 120, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, radius * haloScale, 0, Math.PI * 2);
      ctx.fill();
    }

    const grad = ctx.createRadialGradient(
      x - radius * 0.34,
      y - radius * 0.34,
      radius * 0.08,
      x,
      y,
      radius
    );

    if (type === 'proton') {
      grad.addColorStop(0, '#fff2f4');
      grad.addColorStop(0.22, '#ff6b85');
      grad.addColorStop(0.68, '#ff2647');
      grad.addColorStop(1, '#9e0b26');
    } else if (type === 'neutron') {
      grad.addColorStop(0, '#eef7ff');
      grad.addColorStop(0.22, '#7cc0ff');
      grad.addColorStop(0.68, '#1d8cf8');
      grad.addColorStop(1, '#0b3d8c');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.25, isHighlighted ? '#9effc0' : '#69ff9c');
      grad.addColorStop(0.7, '#00e667');
      grad.addColorStop(1, '#047837');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius * (isHighlighted ? 1.25 : 1), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function createAtomController(target, options) {
    const canvas = document.createElement('canvas');
    target.replaceChildren(canvas);
    const ctx = canvas.getContext('2d');

    const state = {
      element: null,
      nucleons: [],
      subshells: [],
      rotMat: [...IDENTITY_MAT],
      nucAngleY: 0,
      nucAngleX: 0,
      zoom: 1,
      morph: options.startZoomed ? 1 : 0,
      paused: false,
      speedMultiplier: 1,
      isDragging: false,
      activePointer: null,
      pointerX: 0,
      pointerY: 0,
      pinchDist: 0,
      pinchZoom: 1,
      size: options.fallbackSize,
      dpr: 1
    };

    if (options.startZoomed) {
      state.rotMat = eulerToMat3(-0.34, 0.28, 0);
    }

    function syncCanvasSize() {
      const rect = target.getBoundingClientRect();
      const cssSize = rect.width > 10 ? rect.width : options.fallbackSize;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pxSize = Math.round(cssSize * dpr);
      if (canvas.width !== pxSize || canvas.height !== pxSize) {
        canvas.width = pxSize;
        canvas.height = pxSize;
      }
      state.size = cssSize;
      state.dpr = dpr;
    }

    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(target);
    syncCanvasSize();

    function isActive3D() {
      return options.startZoomed ? state.zoom >= 0.72 : state.zoom > 1.06;
    }

    function rotateByDelta(dx, dy) {
      const ay = dx * 0.0085;
      const ax = dy * 0.0085;
      const cy = Math.cos(ay), sy = Math.sin(ay);
      const cx = Math.cos(ax), sx = Math.sin(ax);
      const ry = [cy, 0, sy, 0, 1, 0, -sy, 0, cy];
      const rx = [1, 0, 0, 0, cx, -sx, 0, sx, cx];
      state.rotMat = orthonormalizeMat3(multiplyMat3(rx, multiplyMat3(ry, state.rotMat)));
    }

    function setZoom(nextZoom) {
      state.zoom = Math.max(0.55, Math.min(2.6, nextZoom));
    }

    function resetView() {
      state.zoom = 1;
      state.rotMat = options.startZoomed ? eulerToMat3(-0.34, 0.28, 0) : [...IDENTITY_MAT];
    }

    target.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      state.activePointer = event.pointerId;
      state.pointerX = event.clientX;
      state.pointerY = event.clientY;
      state.isDragging = true;
      target.classList.add('is-dragging');
      target.setPointerCapture(event.pointerId);
    });

    target.addEventListener('pointermove', (event) => {
      if (event.pointerId !== state.activePointer) return;
      const dx = event.clientX - state.pointerX;
      const dy = event.clientY - state.pointerY;
      state.pointerX = event.clientX;
      state.pointerY = event.clientY;
      rotateByDelta(dx, dy);
    });

    const endDrag = (event) => {
      if (event.pointerId !== state.activePointer) return;
      state.activePointer = null;
      state.isDragging = false;
      target.classList.remove('is-dragging');
    };
    target.addEventListener('pointerup', endDrag);
    target.addEventListener('pointercancel', endDrag);

    target.addEventListener('wheel', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const factor = Math.exp(-event.deltaY * 0.0022);
      setZoom(state.zoom * factor);
    }, { passive: false });

    target.addEventListener('touchstart', (event) => {
      if (event.touches.length === 2) {
        event.preventDefault();
        state.pinchDist = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
        state.pinchZoom = state.zoom;
      }
    }, { passive: false });

    target.addEventListener('touchmove', (event) => {
      if (event.touches.length === 2 && state.pinchDist > 0) {
        event.preventDefault();
        event.stopPropagation();
        const dist = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
        setZoom(state.pinchZoom * (dist / state.pinchDist));
      }
    }, { passive: false });

    target.addEventListener('touchend', () => {
      state.pinchDist = 0;
    }, { passive: true });

    ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
      target.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
    });

    function setElement(element, configOverride) {
      const isNewElement = !state.element || state.element.number !== element.number;
      state.element = element;
      if (isNewElement) {
        state.nucleons = buildNucleusData(element.number, element.neutrons);
        state.nucAngleY = 0;
        state.nucAngleX = 0;
      }
      state.subshells = buildSubshellData(configOverride || element.configuration);
      syncCanvasSize();
    }

    function stepAndRender(dt) {
      if (!state.element) return;
      if (options.isDialog && !modelDialog.open) return;

      syncCanvasSize();
      const active3D = isActive3D();
      const targetMorph = active3D ? 1 : 0;
      state.morph += (targetMorph - state.morph) * Math.min(1, dt * 7.5);
      const m = state.morph;
      const effDt = state.paused ? 0 : dt * state.speedMultiplier;

      if (!active3D && !state.isDragging && m < 0.15) {
        const blend = Math.min(1, dt * 6);
        for (let i = 0; i < 9; i++) {
          state.rotMat[i] += (IDENTITY_MAT[i] - state.rotMat[i]) * blend;
        }
        state.rotMat = orthonormalizeMat3(state.rotMat);
      }

      if (active3D && effDt > 0) {
        state.nucAngleY += 0.35 * effDt;
        state.nucAngleX += 0.18 * effDt;
      }

      const dpr = state.dpr;
      const size = state.size;
      const half = size * 0.5;
      const scale = state.zoom;
      const focal = size * 2.4;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const project = (x, y, z) => {
        const sx = x * scale;
        const sy = y * scale;
        const sz = z * scale;
        const persp = focal / Math.max(focal * 0.35, focal - sz);
        return {
          px: half + sx * persp,
          py: half + sy * persp,
          z: sz,
          persp
        };
      };

      const renderQueue = [];

      const totalNucleons = state.nucleons.length;
      const baseNucRadius = options.isDialog ? 30 : 16.5;
      const nucClusterR = totalNucleons === 1 ? baseNucRadius * 0.42 : baseNucRadius;
      const particleR = totalNucleons === 1
        ? baseNucRadius * 0.42
        : Math.max(options.isDialog ? 3.4 : 2.1, (nucClusterR / Math.cbrt(totalNucleons)) * 0.78);

      const nucSpinMat = multiplyMat3(state.rotMat, eulerToMat3(state.nucAngleX, state.nucAngleY, 0));

      state.nucleons.forEach((p) => {
        const v = transformVec3(
          nucSpinMat,
          p.x * nucClusterR,
          p.y * nucClusterR,
          p.z * nucClusterR
        );
        const proj = project(v.x, v.y, v.z);
        renderQueue.push({
          kind: 'sphere',
          type: p.type,
          px: proj.px,
          py: proj.py,
          r: particleR * scale * proj.persp,
          z: proj.z,
          highlighted: false,
          dimmed: false
        });
      });

      const minOrbitR = nucClusterR + (options.isDialog ? 22 : 11.5);
      const maxOrbitR = half - (options.isDialog ? 18 : 9.5);
      const baseElectronR = options.isDialog ? 4.4 : 2.55;
      const segments = 72;

      state.subshells.forEach((sub) => {
        const isHighlighted = highlightedSubshell === sub.key;
        const isDimmed = Boolean(highlightedSubshell && !isHighlighted);
        const r2d = minOrbitR + sub.ratio * Math.max(12, maxOrbitR - minOrbitR);
        const rx = r2d * (1 + 0.04 * m);
        const ry = r2d * (1 - (1 - sub.eccY) * m);

        const subTiltMat = eulerToMat3(sub.tiltX * m, sub.tiltY * m, sub.tiltZ * m);
        const fullMat = multiplyMat3(state.rotMat, subTiltMat);

        const u = { x: fullMat[0], y: fullMat[3], z: fullMat[6] };
        const v = { x: fullMat[1], y: fullMat[4], z: fullMat[7] };

        let prevProj = null;
        for (let s = 0; s <= segments; s++) {
          const a = (s / segments) * Math.PI * 2;
          const ca = Math.cos(a) * rx;
          const sa = Math.sin(a) * ry;
          const wx = ca * u.x + sa * v.x;
          const wy = ca * u.y + sa * v.y;
          const wz = ca * u.z + sa * v.z;
          const curProj = project(wx, wy, wz);

          if (prevProj) {
            renderQueue.push({
              kind: 'line',
              x1: prevProj.px,
              y1: prevProj.py,
              x2: curProj.px,
              y2: curProj.py,
              z: (prevProj.z + curProj.z) * 0.5,
              highlighted: isHighlighted,
              dimmed: isDimmed
            });
          }
          prevProj = curProj;
        }

        sub.electrons.forEach((el) => {
          if (active3D) {
            if (effDt > 0) {
              el.angle = (el.angle + sub.speed * effDt) % (Math.PI * 2);
            }
          } else {
            const diff = Math.atan2(Math.sin(el.baseAngle - el.angle), Math.cos(el.baseAngle - el.angle));
            el.angle += diff * Math.min(1, dt * 8);
          }

          const ca = Math.cos(el.angle) * rx;
          const sa = Math.sin(el.angle) * ry;
          const wx = ca * u.x + sa * v.x;
          const wy = ca * u.y + sa * v.y;
          const wz = ca * u.z + sa * v.z;
          const proj = project(wx, wy, wz);

          renderQueue.push({
            kind: 'sphere',
            type: 'electron',
            px: proj.px,
            py: proj.py,
            r: baseElectronR * scale * proj.persp,
            z: proj.z,
            highlighted: isHighlighted,
            dimmed: isDimmed
          });
        });
      });

      renderQueue.sort((a, b) => a.z - b.z);

      const baseLineWidth = options.isDialog ? 1.2 : 0.95;
      for (let i = 0; i < renderQueue.length; i++) {
        const item = renderQueue[i];
        if (item.kind === 'line') {
          if (item.highlighted) {
            ctx.lineWidth = baseLineWidth * 1.9;
            ctx.strokeStyle = item.z >= 0 ? 'rgba(56, 255, 160, 0.95)' : 'rgba(56, 255, 160, 0.55)';
          } else if (item.dimmed) {
            ctx.lineWidth = baseLineWidth * 0.8;
            ctx.strokeStyle = 'rgba(205, 226, 255, 0.1)';
          } else {
            ctx.lineWidth = baseLineWidth;
            const depthAlpha = item.z >= 0 ? 0.52 : 0.28;
            ctx.strokeStyle = `rgba(205, 226, 255, ${depthAlpha})`;
          }
          ctx.beginPath();
          ctx.moveTo(item.x1, item.y1);
          ctx.lineTo(item.x2, item.y2);
          ctx.stroke();
        } else {
          drawShadedSphere(ctx, item.px, item.py, item.r, item.type, item.highlighted, item.dimmed);
        }
      }

      ctx.restore();
    }

    return {
      setElement,
      stepAndRender,
      resetView,
      syncCanvasSize,
      setPaused: (val) => { state.paused = val; },
      isPaused: () => state.paused,
      setSpeed: (val) => { state.speedMultiplier = val; }
    };
  }

  const smallAtomController = createAtomController(atomModel, {
    startZoomed: false,
    isDialog: false,
    fallbackSize: 236
  });

  const zoomAtomController = createAtomController(zoomAtomModel, {
    startZoomed: true,
    isDialog: true,
    fallbackSize: 440
  });

  let lastFrameTime = performance.now();
  function animateModels(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    smallAtomController.stepAndRender(dt);
    zoomAtomController.stepAndRender(dt);
    requestAnimationFrame(animateModels);
  }
  requestAnimationFrame(animateModels);

  /* --- 2. CẤU HÌNH ELECTRON, PHÂN LỚP TƯƠNG TÁC & SƠ ĐỒ Ô LƯỢNG TỬ --- */
  function formatInteractiveConfiguration(configuration) {
    const entries = Object.entries(configuration).filter(([, count]) => count > 0);
    if (!entries.length) return '<span class="subshell-pill">0 e<sup>−</sup></span>';
    return entries
      .map(([key, count]) => `<span class="subshell-pill" data-subshell="${key}" tabindex="0">${key}<sup>${count}</sup></span>`)
      .join(' ');
  }

  function formatCondensedConfiguration(element, configuration, charge) {
    if (!charge && element.condensedRaw) {
      return element.condensedRaw.replace(/([spdf])([¹²³⁴⁵⁶⁷⁸⁹⁰]+)/g, (_, sub, sup) => {
        const map = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
        const digits = sup.split('').map((c) => map[c] || c).join('');
        return `${sub}<sup>${digits}</sup>`;
      });
    }

    const totalElectrons = Math.max(0, element.number - charge);
    if (totalElectrons === 0) return '0 e<sup>−</sup>';

    const core = nobleGasCores.find((c) => c.atomicNumber < totalElectrons);
    if (!core) return formatInteractiveConfiguration(configuration);

    const coreConfig = getConfiguration(core.atomicNumber);
    const matchesCore = Object.entries(coreConfig).every(([k, v]) => (configuration[k] || 0) >= v);
    if (!matchesCore) return formatInteractiveConfiguration(configuration);

    const valenceEntries = Object.entries(configuration)
      .map(([k, v]) => [k, v - (coreConfig[k] || 0)])
      .filter(([, v]) => v > 0);

    if (!valenceEntries.length) return `[${core.symbol}]`;
    const valenceHtml = valenceEntries
      .map(([k, v]) => `${k}<sup>${v}</sup>`)
      .join(' ');
    return `[${core.symbol}] ${valenceHtml}`;
  }

  function renderOrbitalBoxes(configuration) {
    orbitalBoxes.replaceChildren();
    const entries = Object.entries(configuration).filter(([, count]) => count > 0);
    if (!entries.length) {
      orbitalBoxes.innerHTML = '<span class="orbital-subshell-label">Không còn electron (lớp vỏ trống)</span>';
      return;
    }

    const maxShell = Math.max(...entries.map(([k]) => Number(k[0])));
    const valenceSubshells = entries.filter(([k]) => {
      const n = Number(k[0]);
      const type = k[1];
      return n === maxShell || (n === maxShell - 1 && (type === 'd' || type === 'f'));
    });

    const boxCountMap = { s: 1, p: 3, d: 5, f: 7 };
    valenceSubshells.forEach(([key, count]) => {
      const type = key[1];
      const boxes = boxCountMap[type] || 1;
      const group = document.createElement('div');
      group.className = 'orbital-subshell-group';

      const cells = document.createElement('div');
      cells.className = 'orbital-cells';

      for (let i = 0; i < boxes; i++) {
        const box = document.createElement('span');
        box.className = 'orbital-box';
        const hasUp = count > i;
        const hasDown = count > i + boxes;
        if (hasUp && hasDown) {
          box.innerHTML = '<span class="spin-up">↑</span><span class="spin-down">↓</span>';
        } else if (hasUp) {
          box.innerHTML = '<span class="spin-up">↑</span>';
        }
        cells.append(box);
      }

      const label = document.createElement('span');
      label.className = 'orbital-subshell-label';
      label.textContent = key;

      group.append(cells, label);
      orbitalBoxes.append(group);
    });
  }

  function bindSubshellHover(container) {
    container.querySelectorAll('.subshell-pill[data-subshell]').forEach((pill) => {
      const subKey = pill.dataset.subshell;
      const activate = () => {
        highlightedSubshell = subKey;
        document.querySelectorAll('.subshell-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.subshell === subKey);
        });
      };
      const deactivate = () => {
        highlightedSubshell = null;
        document.querySelectorAll('.subshell-pill.active').forEach((p) => p.classList.remove('active'));
      };
      pill.addEventListener('pointerenter', activate);
      pill.addEventListener('pointerleave', deactivate);
      pill.addEventListener('focus', activate);
      pill.addEventListener('blur', deactivate);
    });
  }

  function applyChargeState(charge) {
    currentCharge = charge;
    highlightedSubshell = null;
    const config = getIonConfiguration(selected.number, currentCharge);
    const fullHtml = formatInteractiveConfiguration(config);

    document.querySelector('#detail-shells').innerHTML = fullHtml;
    zoomConfiguration.innerHTML = fullHtml;
    document.querySelector('#detail-condensed-shells').innerHTML = formatCondensedConfiguration(selected, config, currentCharge);

    bindSubshellHover(document.querySelector('#detail-shells'));
    bindSubshellHover(zoomConfiguration);
    renderOrbitalBoxes(config);

    smallAtomController.setElement(selected, config);
    zoomAtomController.setElement(selected, config);

    document.querySelectorAll('.ion-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.charge) === currentCharge);
    });
  }

  function renderIonSelectors(element) {
    const charges = getCommonIons(element);
    [ionSelector, zoomIonSelector].forEach((container) => {
      container.replaceChildren();
      if (charges.length <= 1) {
        container.hidden = true;
        return;
      }
      container.hidden = false;
      charges.forEach((charge) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `ion-btn${charge === currentCharge ? ' active' : ''}`;
        btn.dataset.charge = String(charge);
        btn.innerHTML = formatIonLabel(element.symbol, charge);
        btn.addEventListener('click', () => applyChargeState(charge));
        container.append(btn);
      });
    });
  }

  function selectElement(element) {
    selected = element;
    currentCharge = 0;
    highlightedSubshell = null;

    document.querySelectorAll('.element.selected').forEach((card) => card.classList.remove('selected'));
    const card = cards.get(element.symbol);
    if (card) card.classList.add('selected');

    document.querySelector('#detail-symbol').textContent = element.symbol;
    document.querySelector('#detail-name').textContent = element.name;
    document.querySelector('#detail-category').textContent = element.category;
    document.querySelector('#detail-fact').textContent = getElementFact(element);
    document.querySelector('#detail-number').textContent = element.number;
    document.querySelector('#detail-mass').textContent = element.massDisplay;
    document.querySelector('#detail-english').textContent = element.englishName;
    document.querySelector('#detail-period').textContent = element.period;
    document.querySelector('#detail-group').textContent = element.group ? `${groupRomanMap[element.group] || element.group} (${element.group})` : '—';
    document.querySelector('#detail-state').textContent = element.state;
    document.querySelector('#detail-electronegativity').innerHTML = element.electronegativityHtml;

    const accent = categoryColors[element.category] || '#6cb8ff';
    document.querySelector('#detail-symbol').style.color = accent;
    document.querySelector('#detail-symbol').style.borderColor = `${accent}90`;
    document.querySelector('#detail-symbol').style.background = `${accent}1b`;

    atomModel.setAttribute('aria-label', `Mô hình nguyên tử 3D của ${element.name}; kéo để xoay, gồm ${element.number} proton và khoảng ${element.neutrons} neutron.`);
    zoomAtomModel.setAttribute('aria-label', `Mô hình nguyên tử 3D phóng to của ${element.name}; kéo để xoay, gồm ${element.number} proton và khoảng ${element.neutrons} neutron.`);
    document.querySelector('#zoom-title').textContent = `${element.name} (${element.symbol})`;

    renderIonSelectors(element);
    applyChargeState(0);
  }

  /* --- 3. BẢN ĐỒ NHIỆT ĐỘ ÂM ĐIỆN & BỘ LỌC BẢNG TUẦN HOÀN --- */
  function getHeatmapStyle(en) {
    if (en == null || Number.isNaN(en)) {
      return { bg: '#131828', border: '#232c45', dimmed: true };
    }
    const t = Math.max(0, Math.min(1, (en - 0.7) / (3.98 - 0.7)));
    const hue = Math.round(220 * (1 - t));
    return {
      bg: `hsla(${hue}, 78%, 42%, 0.36)`,
      border: `hsla(${hue}, 85%, 62%, 0.75)`,
      dimmed: false
    };
  }

  function updateTableFilters() {
    const query = search.value.trim().toLocaleLowerCase('vi');
    clearSearch.hidden = !query;
    let matches = 0;

    elements.forEach((element) => {
      const card = cards.get(element.symbol);
      const isSearchMatch = !query || `${element.name} ${element.englishName} ${element.symbol} ${element.number}`.toLocaleLowerCase('vi').includes(query);
      card.classList.toggle('filtered-out', !isSearchMatch);
      if (isSearchMatch) matches++;

      const stateMatch = activeStateFilter === 'all' || element.state === activeStateFilter;
      const categoryMatch = !activeCategoryFilter || element.category === activeCategoryFilter;
      const formulaMatch = formulaHitSymbols.size === 0 || formulaHitSymbols.has(element.symbol);

      let isDimmed = !stateMatch || !categoryMatch || !formulaMatch;

      if (heatmapEnabled) {
        const heat = getHeatmapStyle(element.electronegativity);
        card.classList.add('heatmap-mode');
        card.style.setProperty('--heat-bg', heat.bg);
        card.style.setProperty('--heat-border', heat.border);
        if (heat.dimmed) isDimmed = true;
      } else {
        card.classList.remove('heatmap-mode');
        card.style.removeProperty('--heat-bg');
        card.style.removeProperty('--heat-border');
      }

      card.classList.toggle('dimmed', isDimmed);
      card.classList.toggle('formula-hit', formulaHitSymbols.has(element.symbol));
    });

    emptyState.hidden = matches !== 0;
    if (query && selected && cards.get(selected.symbol).classList.contains('filtered-out') && matches) {
      selectElement(elements.find((element) => !cards.get(element.symbol).classList.contains('filtered-out')));
    }
  }

  /* --- 4. MÁY TÍNH PHÂN TỬ KHỐI & CÔNG THỨC HÓA HỌC --- */
  function parseFormulaSegment(segment) {
    const stack = [new Map()];
    let i = 0;

    while (i < segment.length) {
      const ch = segment[i];
      if (ch === '(' || ch === '[') {
        stack.push(new Map());
        i++;
      } else if (ch === ')' || ch === ']') {
        if (stack.length <= 1) throw new Error('Dấu ngoặc không khớp');
        i++;
        let numStr = '';
        while (i < segment.length && /\d/.test(segment[i])) {
          numStr += segment[i++];
        }
        const mult = numStr ? Number.parseInt(numStr, 10) : 1;
        const groupMap = stack.pop();
        const topMap = stack[stack.length - 1];
        groupMap.forEach((cnt, sym) => {
          topMap.set(sym, (topMap.get(sym) || 0) + cnt * mult);
        });
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        while (i < segment.length && /[a-z]/.test(segment[i])) {
          sym += segment[i++];
        }
        if (!elementBySymbol.has(sym)) {
          throw new Error(`Không tồn tại nguyên tố "${sym}"`);
        }
        let numStr = '';
        while (i < segment.length && /\d/.test(segment[i])) {
          numStr += segment[i++];
        }
        const count = numStr ? Number.parseInt(numStr, 10) : 1;
        const topMap = stack[stack.length - 1];
        topMap.set(sym, (topMap.get(sym) || 0) + count);
      } else {
        throw new Error(`Ký tự không hợp lệ "${ch}"`);
      }
    }

    if (stack.length !== 1) throw new Error('Thiếu dấu đóng ngoặc');
    return stack[0];
  }

  function parseChemicalFormula(raw) {
    const cleaned = raw.replace(/\s+/g, '');
    if (!cleaned) return null;

    const parts = cleaned.split(/[.·*]/);
    const totalCounts = new Map();

    for (const part of parts) {
      if (!part) throw new Error('Công thức không hợp lệ quanh dấu chấm ngậm nước');
      const match = part.match(/^(\d+)(.+)$/);
      const partMult = match ? Number.parseInt(match[1], 10) : 1;
      const body = match ? match[2] : part;
      const subCounts = parseFormulaSegment(body);

      subCounts.forEach((cnt, sym) => {
        totalCounts.set(sym, (totalCounts.get(sym) || 0) + cnt * partMult);
      });
    }

    let totalMass = 0;
    const breakdown = [];
    totalCounts.forEach((count, sym) => {
      const el = elementBySymbol.get(sym);
      const partMass = (el.mass || 0) * count;
      totalMass += partMass;
      breakdown.push({ element: el, count, partMass });
    });

    return { totalMass, breakdown };
  }

  function handleFormulaInput() {
    const raw = formulaInput.value.trim();
    clearFormulaBtn.hidden = !raw;

    if (!raw) {
      formulaHitSymbols = new Set();
      formulaResult.hidden = true;
      formulaResult.classList.remove('is-error');
      updateTableFilters();
      return;
    }

    try {
      const parsed = parseChemicalFormula(raw);
      formulaHitSymbols = new Set(parsed.breakdown.map((b) => b.element.symbol));
      formulaResult.hidden = false;
      formulaResult.classList.remove('is-error');

      const chipsHtml = parsed.breakdown
        .map((b) => {
          const pct = parsed.totalMass > 0 ? ((b.partMass / parsed.totalMass) * 100).toFixed(1) : '0.0';
          return `<span class="formula-chip">${b.element.symbol}${b.count > 1 ? `<sub>${b.count}</sub>` : ''}: ${pct}%</span>`;
        })
        .join('');

      formulaResult.innerHTML = `
        <span>Phân tử khối: <strong class="formula-mass">${parsed.totalMass.toFixed(3)} g/mol</strong></span>
        <div class="formula-parts">${chipsHtml}</div>
      `;
    } catch (err) {
      formulaHitSymbols = new Set();
      formulaResult.hidden = false;
      formulaResult.classList.add('is-error');
      formulaResult.textContent = `Lỗi công thức: ${err.message}`;
    }

    updateTableFilters();
  }

  /* --- 5. KHỞI TẠO LƯỚI BẢNG TUẦN HOÀN & SỰ KIỆN --- */
  groupHeaders.forEach((g) => {
    const groupMarker = document.createElement('span');
    groupMarker.className = 'axis-label group-label';
    groupMarker.style.gridColumn = `${g.colStart + 1} / ${g.colEnd + 1}`;
    groupMarker.style.gridRow = g.row;
    groupMarker.textContent = g.label;
    table.append(groupMarker);
  });

  for (let p = 1; p <= 7; p++) {
    const periodMarker = document.createElement('span');
    periodMarker.className = 'axis-label period-label';
    periodMarker.style.gridColumn = 1;
    periodMarker.style.gridRow = p + 1;
    periodMarker.textContent = p;
    table.append(periodMarker);
  }

  elements.forEach((element) => {

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'element';
    card.style.gridRow = element.row + 1;
    card.style.gridColumn = element.column + 1;
    card.style.setProperty('--element-color', categoryColors[element.category] || '#6cb8ff');
    card.title = `${element.name} (${element.symbol}) · M = ${element.massDisplay} u · χ = ${element.electronegativityDisplay}`;
    card.setAttribute('aria-label', `${element.name}, số hiệu nguyên tử ${element.number}, ${element.category}, nguyên tử khối ${element.massDisplay} u`);
    card.innerHTML = `<span class="atomic-number">${element.number}</span><span class="symbol">${element.symbol}</span><span class="element-name">${element.name}</span>`;
    card.addEventListener('click', () => selectElement(element));
    table.append(card);
    cards.set(element.symbol, card);
  });

  search.addEventListener('input', updateTableFilters);
  clearSearch.addEventListener('click', () => {
    search.value = '';
    updateTableFilters();
    search.focus();
  });

  document.querySelectorAll('[data-state-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStateFilter = btn.dataset.stateFilter;
      document.querySelectorAll('[data-state-filter]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      updateTableFilters();
    });
  });

  document.querySelectorAll('.legend-item[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rawCat = btn.dataset.category;
      const cat = categoryAliasMap[rawCat] || rawCat;
      activeCategoryFilter = activeCategoryFilter === cat ? null : cat;
      document.querySelectorAll('.legend-item[data-category]').forEach((b) => {
        const bCat = categoryAliasMap[b.dataset.category] || b.dataset.category;
        b.classList.toggle('active', bCat === activeCategoryFilter);
      });
      updateTableFilters();
    });
  });

  heatmapToggle.addEventListener('click', () => {
    heatmapEnabled = !heatmapEnabled;
    heatmapToggle.setAttribute('aria-pressed', String(heatmapEnabled));
    heatmapScale.hidden = !heatmapEnabled;
    updateTableFilters();
  });

  formulaInput.addEventListener('input', handleFormulaInput);
  clearFormulaBtn.addEventListener('click', () => {
    formulaInput.value = '';
    handleFormulaInput();
    formulaInput.focus();
  });

  document.querySelector('#zoom-model').addEventListener('click', () => {
    modelDialog.showModal();
    zoomAtomController.resetView();
    zoomAtomController.syncCanvasSize();
  });
  document.querySelector('#close-model').addEventListener('click', () => modelDialog.close());
  function syncModelPlayback({ paused, speed } = {}) {
    if (typeof paused === 'boolean') {
      smallAtomController.setPaused(paused);
      zoomAtomController.setPaused(paused);
      toggleAnimBtn.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
      toggleAnimBtn.setAttribute('aria-pressed', String(paused));
    }
    if (typeof speed === 'number' && !Number.isNaN(speed)) {
      smallAtomController.setSpeed(speed);
      zoomAtomController.setSpeed(speed);
      orbitSpeedInput.value = String(speed);
    }
  }

  zoomReset.addEventListener('click', () => {
    zoomAtomController.resetView();
    syncModelPlayback({ paused: false, speed: 1 });
  });

  toggleAnimBtn.addEventListener('click', () => {
    syncModelPlayback({ paused: !zoomAtomController.isPaused() });
  });

  orbitSpeedInput.addEventListener('input', () => {
    syncModelPlayback({ speed: Number.parseFloat(orbitSpeedInput.value) || 1 });
  });

  modelDialog.addEventListener('wheel', (event) => {
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
    }
  }, { passive: false });

  /* --- 6. CẦU NỐI ĐỒNG BỘ HAI CHIỀU VỚI TRANG CHỦ (index.html) --- */
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('embed') === '1' || window.parent !== window) {
    document.documentElement.classList.add('is-embedded');
  }

  function notifyParentFrame(element) {
    if (!element) return;
    try {
      localStorage.setItem('ptable:selectedSymbol', element.symbol);
      if (window.parent !== window) {
        window.parent.postMessage({
          type: 'PTABLE_ELEMENT_SELECTED',
          symbol: element.symbol,
          name: element.name,
          englishName: element.englishName,
          number: element.number,
          mass: element.massDisplay,
          category: element.category
        }, '*');
      }
    } catch (_) {}
  }

  function reportFrameHeight() {
    if (window.parent === window) return;
    const height = Math.max(
      document.documentElement.scrollHeight,
      document.body ? document.body.scrollHeight : 0
    );
    window.parent.postMessage({ type: 'PTABLE_RESIZE', height }, '*');
  }

  const baseSelectElement = selectElement;
  selectElement = function syncedSelectElement(element) {
    baseSelectElement(element);
    notifyParentFrame(element);
    reportFrameHeight();
  };

  function selectByIdentifier(rawId) {
    if (!rawId) return false;
    const key = String(rawId).trim();
    const found = elements.find(
      (el) => el.symbol.toLowerCase() === key.toLowerCase() || String(el.number) === key
    );
    if (found) {
      selectElement(found);
      return true;
    }
    return false;
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'SELECT_ELEMENT' && data.symbol) {
      selectByIdentifier(data.symbol);
    } else if (data.type === 'REQUEST_RESIZE') {
      reportFrameHeight();
    }
  });

  window.addEventListener('hashchange', () => {
    const hashSymbol = window.location.hash.replace(/^#/, '');
    if (hashSymbol) selectByIdentifier(hashSymbol);
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'ptable:selectedSymbol' && event.newValue) {
      if (!selected || selected.symbol !== event.newValue) {
        selectByIdentifier(event.newValue);
      }
    }
  });

  if (typeof ResizeObserver !== 'undefined' && document.body) {
    const frameResizeObserver = new ResizeObserver(() => reportFrameHeight());
    frameResizeObserver.observe(document.body);
  }
  window.addEventListener('load', reportFrameHeight);

  const initialQuery = urlParams.get('el') || window.location.hash.replace(/^#/, '');
  if (!selectByIdentifier(initialQuery)) {
    selectElement(selected);
  }
})();
