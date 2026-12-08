// Dữ liệu mở rộng đầy đủ 118 nguyên tố cho:
// 1. Nguyên tử khối (u) & Độ âm điện (Pauling + Allen tham khảo cho He, Ne, Ar)
// 2. Quang phổ phát xạ khả kiến (380–780 nm, làm tròn 0.1 nm)
// 3. Đồng vị tiêu chuẩn (số khối a, số neutron n, trạng thái bền, ghi chú)
// 4. Thư viện ghép hợp chất (79 hợp chất phổ biến)
// 5. Ứng dụng thực tế theo lĩnh vực (118 nguyên tố, hỗ trợ chạy ngoại tuyến PWA)

window.atomicData = {
  H: { number: 1, name: "Hydro", englishName: "Hydrogen", mass: 1.008, massDisplay: "1.008", electronegativity: 2.2, allenElectronegativity: null },
  He: { number: 2, name: "Heli", englishName: "Helium", mass: 4.0026, massDisplay: "4.0026", electronegativity: null, allenElectronegativity: 4.16 },
  Li: { number: 3, name: "Liti", englishName: "Lithium", mass: 6.94, massDisplay: "6.94", electronegativity: 0.98, allenElectronegativity: null },
  Be: { number: 4, name: "Beri", englishName: "Beryllium", mass: 9.0122, massDisplay: "9.0122", electronegativity: 1.57, allenElectronegativity: null },
  B: { number: 5, name: "Bo", englishName: "Boron", mass: 10.81, massDisplay: "10.81", electronegativity: 2.04, allenElectronegativity: null },
  C: { number: 6, name: "Cacbon", englishName: "Carbon", mass: 12.011, massDisplay: "12.011", electronegativity: 2.55, allenElectronegativity: null },
  N: { number: 7, name: "Nitơ", englishName: "Nitrogen", mass: 14.007, massDisplay: "14.007", electronegativity: 3.04, allenElectronegativity: null },
  O: { number: 8, name: "Oxi", englishName: "Oxygen", mass: 15.999, massDisplay: "15.999", electronegativity: 3.44, allenElectronegativity: null },
  F: { number: 9, name: "Flo", englishName: "Fluorine", mass: 18.998, massDisplay: "18.998", electronegativity: 3.98, allenElectronegativity: null },
  Ne: { number: 10, name: "Neon", englishName: "Neon", mass: 20.18, massDisplay: "20.18", electronegativity: null, allenElectronegativity: 4.79 },
  Na: { number: 11, name: "Natri", englishName: "Sodium", mass: 22.99, massDisplay: "22.99", electronegativity: 0.93, allenElectronegativity: null },
  Mg: { number: 12, name: "Magie", englishName: "Magnesium", mass: 24.305, massDisplay: "24.305", electronegativity: 1.31, allenElectronegativity: null },
  Al: { number: 13, name: "Nhôm", englishName: "Aluminium", mass: 26.982, massDisplay: "26.982", electronegativity: 1.61, allenElectronegativity: null },
  Si: { number: 14, name: "Silic", englishName: "Silicon", mass: 28.085, massDisplay: "28.085", electronegativity: 1.9, allenElectronegativity: null },
  P: { number: 15, name: "Photpho", englishName: "Phosphorus", mass: 30.974, massDisplay: "30.974", electronegativity: 2.19, allenElectronegativity: null },
  S: { number: 16, name: "Lưu huỳnh", englishName: "Sulfur", mass: 32.06, massDisplay: "32.06", electronegativity: 2.58, allenElectronegativity: null },
  Cl: { number: 17, name: "Clo", englishName: "Chlorine", mass: 35.45, massDisplay: "35.45", electronegativity: 3.16, allenElectronegativity: null },
  Ar: { number: 18, name: "Argon", englishName: "Argon", mass: 39.948, massDisplay: "39.948", electronegativity: null, allenElectronegativity: 3.24 },
  K: { number: 19, name: "Kali", englishName: "Potassium", mass: 39.098, massDisplay: "39.098", electronegativity: 0.82, allenElectronegativity: null },
  Ca: { number: 20, name: "Canxi", englishName: "Calcium", mass: 40.078, massDisplay: "40.078", electronegativity: 1, allenElectronegativity: null },
  Sc: { number: 21, name: "Scandi", englishName: "Scandium", mass: 44.956, massDisplay: "44.956", electronegativity: 1.36, allenElectronegativity: null },
  Ti: { number: 22, name: "Titan", englishName: "Titanium", mass: 47.867, massDisplay: "47.867", electronegativity: 1.54, allenElectronegativity: null },
  V: { number: 23, name: "Vanadi", englishName: "Vanadium", mass: 50.942, massDisplay: "50.942", electronegativity: 1.63, allenElectronegativity: null },
  Cr: { number: 24, name: "Crom", englishName: "Chromium", mass: 51.996, massDisplay: "51.996", electronegativity: 1.66, allenElectronegativity: null },
  Mn: { number: 25, name: "Mangan", englishName: "Manganese", mass: 54.938, massDisplay: "54.938", electronegativity: 1.55, allenElectronegativity: null },
  Fe: { number: 26, name: "Sắt", englishName: "Iron", mass: 55.845, massDisplay: "55.845", electronegativity: 1.83, allenElectronegativity: null },
  Co: { number: 27, name: "Coban", englishName: "Cobalt", mass: 58.933, massDisplay: "58.933", electronegativity: 1.88, allenElectronegativity: null },
  Ni: { number: 28, name: "Niken", englishName: "Nickel", mass: 58.693, massDisplay: "58.693", electronegativity: 1.91, allenElectronegativity: null },
  Cu: { number: 29, name: "Đồng", englishName: "Copper", mass: 63.546, massDisplay: "63.546", electronegativity: 1.9, allenElectronegativity: null },
  Zn: { number: 30, name: "Kẽm", englishName: "Zinc", mass: 65.38, massDisplay: "65.38", electronegativity: 1.65, allenElectronegativity: null },
  Ga: { number: 31, name: "Gali", englishName: "Gallium", mass: 69.723, massDisplay: "69.723", electronegativity: 1.81, allenElectronegativity: null },
  Ge: { number: 32, name: "Germani", englishName: "Germanium", mass: 72.63, massDisplay: "72.63", electronegativity: 2.01, allenElectronegativity: null },
  As: { number: 33, name: "Asen", englishName: "Arsenic", mass: 74.922, massDisplay: "74.922", electronegativity: 2.18, allenElectronegativity: null },
  Se: { number: 34, name: "Selen", englishName: "Selenium", mass: 78.971, massDisplay: "78.971", electronegativity: 2.55, allenElectronegativity: null },
  Br: { number: 35, name: "Brom", englishName: "Bromine", mass: 79.904, massDisplay: "79.904", electronegativity: 2.96, allenElectronegativity: null },
  Kr: { number: 36, name: "Kripton", englishName: "Krypton", mass: 83.798, massDisplay: "83.798", electronegativity: 3, allenElectronegativity: null },
  Rb: { number: 37, name: "Rubidi", englishName: "Rubidium", mass: 85.468, massDisplay: "85.468", electronegativity: 0.82, allenElectronegativity: null },
  Sr: { number: 38, name: "Stronti", englishName: "Strontium", mass: 87.62, massDisplay: "87.62", electronegativity: 0.95, allenElectronegativity: null },
  Y: { number: 39, name: "Ytri", englishName: "Yttrium", mass: 88.906, massDisplay: "88.906", electronegativity: 1.22, allenElectronegativity: null },
  Zr: { number: 40, name: "Zirconi", englishName: "Zirconium", mass: 91.224, massDisplay: "91.224", electronegativity: 1.33, allenElectronegativity: null },
  Nb: { number: 41, name: "Niobi", englishName: "Niobium", mass: 92.906, massDisplay: "92.906", electronegativity: 1.6, allenElectronegativity: null },
  Mo: { number: 42, name: "Molipden", englishName: "Molybdenum", mass: 95.95, massDisplay: "95.95", electronegativity: 2.16, allenElectronegativity: null },
  Tc: { number: 43, name: "Tecneti", englishName: "Technetium", mass: 98, massDisplay: "98", electronegativity: 1.9, allenElectronegativity: null },
  Ru: { number: 44, name: "Ruteni", englishName: "Ruthenium", mass: 101.07, massDisplay: "101.07", electronegativity: 2.2, allenElectronegativity: null },
  Rh: { number: 45, name: "Rodi", englishName: "Rhodium", mass: 102.91, massDisplay: "102.91", electronegativity: 2.28, allenElectronegativity: null },
  Pd: { number: 46, name: "Paladi", englishName: "Palladium", mass: 106.42, massDisplay: "106.42", electronegativity: 2.2, allenElectronegativity: null },
  Ag: { number: 47, name: "Bạc", englishName: "Silver", mass: 107.87, massDisplay: "107.87", electronegativity: 1.93, allenElectronegativity: null },
  Cd: { number: 48, name: "Cadimi", englishName: "Cadmium", mass: 112.41, massDisplay: "112.41", electronegativity: 1.69, allenElectronegativity: null },
  In: { number: 49, name: "Indi", englishName: "Indium", mass: 114.82, massDisplay: "114.82", electronegativity: 1.78, allenElectronegativity: null },
  Sn: { number: 50, name: "Thiếc", englishName: "Tin", mass: 118.71, massDisplay: "118.71", electronegativity: 1.96, allenElectronegativity: null },
  Sb: { number: 51, name: "Antimon", englishName: "Antimony", mass: 121.76, massDisplay: "121.76", electronegativity: 2.05, allenElectronegativity: null },
  Te: { number: 52, name: "Telua", englishName: "Tellurium", mass: 127.6, massDisplay: "127.6", electronegativity: 2.1, allenElectronegativity: null },
  I: { number: 53, name: "Iốt", englishName: "Iodine", mass: 126.9, massDisplay: "126.9", electronegativity: 2.66, allenElectronegativity: null },
  Xe: { number: 54, name: "Xenon", englishName: "Xenon", mass: 131.29, massDisplay: "131.29", electronegativity: 2.6, allenElectronegativity: null },
  Cs: { number: 55, name: "Cesi", englishName: "Caesium", mass: 132.91, massDisplay: "132.91", electronegativity: 0.79, allenElectronegativity: null },
  Ba: { number: 56, name: "Bari", englishName: "Barium", mass: 137.33, massDisplay: "137.33", electronegativity: 0.89, allenElectronegativity: null },
  La: { number: 57, name: "Lantan", englishName: "Lanthanum", mass: 138.91, massDisplay: "138.91", electronegativity: 1.1, allenElectronegativity: null },
  Ce: { number: 58, name: "Ceri", englishName: "Cerium", mass: 140.12, massDisplay: "140.12", electronegativity: 1.12, allenElectronegativity: null },
  Pr: { number: 59, name: "Praseodim", englishName: "Praseodymium", mass: 140.91, massDisplay: "140.91", electronegativity: 1.13, allenElectronegativity: null },
  Nd: { number: 60, name: "Neodim", englishName: "Neodymium", mass: 144.24, massDisplay: "144.24", electronegativity: 1.14, allenElectronegativity: null },
  Pm: { number: 61, name: "Prometi", englishName: "Promethium", mass: 145, massDisplay: "145", electronegativity: 1.13, allenElectronegativity: null },
  Sm: { number: 62, name: "Samari", englishName: "Samarium", mass: 150.36, massDisplay: "150.36", electronegativity: 1.17, allenElectronegativity: null },
  Eu: { number: 63, name: "Europi", englishName: "Europium", mass: 151.96, massDisplay: "151.96", electronegativity: 1.2, allenElectronegativity: null },
  Gd: { number: 64, name: "Gadolini", englishName: "Gadolinium", mass: 157.25, massDisplay: "157.25", electronegativity: 1.2, allenElectronegativity: null },
  Tb: { number: 65, name: "Terbi", englishName: "Terbium", mass: 158.93, massDisplay: "158.93", electronegativity: 1.22, allenElectronegativity: null },
  Dy: { number: 66, name: "Disprosi", englishName: "Dysprosium", mass: 162.5, massDisplay: "162.5", electronegativity: 1.23, allenElectronegativity: null },
  Ho: { number: 67, name: "Holmi", englishName: "Holmium", mass: 164.93, massDisplay: "164.93", electronegativity: 1.24, allenElectronegativity: null },
  Er: { number: 68, name: "Erbi", englishName: "Erbium", mass: 167.26, massDisplay: "167.26", electronegativity: 1.24, allenElectronegativity: null },
  Tm: { number: 69, name: "Tuli", englishName: "Thulium", mass: 168.93, massDisplay: "168.93", electronegativity: 1.25, allenElectronegativity: null },
  Yb: { number: 70, name: "Yterbi", englishName: "Ytterbium", mass: 173.05, massDisplay: "173.05", electronegativity: 1.1, allenElectronegativity: null },
  Lu: { number: 71, name: "Luteti", englishName: "Lutetium", mass: 174.97, massDisplay: "174.97", electronegativity: 1.27, allenElectronegativity: null },
  Hf: { number: 72, name: "Hafni", englishName: "Hafnium", mass: 178.49, massDisplay: "178.49", electronegativity: 1.3, allenElectronegativity: null },
  Ta: { number: 73, name: "Tantan", englishName: "Tantalum", mass: 180.95, massDisplay: "180.95", electronegativity: 1.5, allenElectronegativity: null },
  W: { number: 74, name: "Vonfram", englishName: "Tungsten", mass: 183.84, massDisplay: "183.84", electronegativity: 2.36, allenElectronegativity: null },
  Re: { number: 75, name: "Reni", englishName: "Rhenium", mass: 186.21, massDisplay: "186.21", electronegativity: 1.9, allenElectronegativity: null },
  Os: { number: 76, name: "Osmi", englishName: "Osmium", mass: 190.23, massDisplay: "190.23", electronegativity: 2.2, allenElectronegativity: null },
  Ir: { number: 77, name: "Iridi", englishName: "Iridium", mass: 192.22, massDisplay: "192.22", electronegativity: 2.2, allenElectronegativity: null },
  Pt: { number: 78, name: "Platin", englishName: "Platinum", mass: 195.08, massDisplay: "195.08", electronegativity: 2.28, allenElectronegativity: null },
  Au: { number: 79, name: "Vàng", englishName: "Gold", mass: 196.97, massDisplay: "196.97", electronegativity: 2.54, allenElectronegativity: null },
  Hg: { number: 80, name: "Thủy ngân", englishName: "Mercury", mass: 200.59, massDisplay: "200.59", electronegativity: 2, allenElectronegativity: null },
  Tl: { number: 81, name: "Tali", englishName: "Thallium", mass: 204.38, massDisplay: "204.38", electronegativity: 1.62, allenElectronegativity: null },
  Pb: { number: 82, name: "Chì", englishName: "Lead", mass: 207.2, massDisplay: "207.2", electronegativity: 1.87, allenElectronegativity: null },
  Bi: { number: 83, name: "Bismut", englishName: "Bismuth", mass: 208.98, massDisplay: "208.98", electronegativity: 2.02, allenElectronegativity: null },
  Po: { number: 84, name: "Poloni", englishName: "Polonium", mass: 209, massDisplay: "209", electronegativity: 2, allenElectronegativity: null },
  At: { number: 85, name: "Astatin", englishName: "Astatine", mass: 210, massDisplay: "210", electronegativity: 2.2, allenElectronegativity: null },
  Rn: { number: 86, name: "Radon", englishName: "Radon", mass: 222, massDisplay: "222", electronegativity: 2.2, allenElectronegativity: null },
  Fr: { number: 87, name: "Fransi", englishName: "Francium", mass: 223, massDisplay: "223", electronegativity: 0.7, allenElectronegativity: null },
  Ra: { number: 88, name: "Radi", englishName: "Radium", mass: 226, massDisplay: "226", electronegativity: 0.9, allenElectronegativity: null },
  Ac: { number: 89, name: "Actini", englishName: "Actinium", mass: 227, massDisplay: "227", electronegativity: 1.1, allenElectronegativity: null },
  Th: { number: 90, name: "Tori", englishName: "Thorium", mass: 232.04, massDisplay: "232.04", electronegativity: 1.3, allenElectronegativity: null },
  Pa: { number: 91, name: "Protactini", englishName: "Protactinium", mass: 231.04, massDisplay: "231.04", electronegativity: 1.5, allenElectronegativity: null },
  U: { number: 92, name: "Urani", englishName: "Uranium", mass: 238.03, massDisplay: "238.03", electronegativity: 1.38, allenElectronegativity: null },
  Np: { number: 93, name: "Neptuni", englishName: "Neptunium", mass: 237, massDisplay: "237", electronegativity: 1.36, allenElectronegativity: null },
  Pu: { number: 94, name: "Plutoni", englishName: "Plutonium", mass: 244, massDisplay: "244", electronegativity: 1.28, allenElectronegativity: null },
  Am: { number: 95, name: "Americi", englishName: "Americium", mass: 243, massDisplay: "243", electronegativity: 1.3, allenElectronegativity: null },
  Cm: { number: 96, name: "Curi", englishName: "Curium", mass: 247, massDisplay: "247", electronegativity: 1.3, allenElectronegativity: null },
  Bk: { number: 97, name: "Berkeli", englishName: "Berkelium", mass: 247, massDisplay: "247", electronegativity: 1.3, allenElectronegativity: null },
  Cf: { number: 98, name: "Californi", englishName: "Californium", mass: 251, massDisplay: "251", electronegativity: 1.3, allenElectronegativity: null },
  Es: { number: 99, name: "Ensteni", englishName: "Einsteinium", mass: 252, massDisplay: "252", electronegativity: 1.3, allenElectronegativity: null },
  Fm: { number: 100, name: "Fermi", englishName: "Fermium", mass: 257, massDisplay: "257", electronegativity: 1.3, allenElectronegativity: null },
  Md: { number: 101, name: "Mendelevi", englishName: "Mendelevium", mass: 258, massDisplay: "258", electronegativity: 1.3, allenElectronegativity: null },
  No: { number: 102, name: "Nobeli", englishName: "Nobelium", mass: 259, massDisplay: "259", electronegativity: 1.3, allenElectronegativity: null },
  Lr: { number: 103, name: "Lawrenci", englishName: "Lawrencium", mass: 266, massDisplay: "266", electronegativity: 1.3, allenElectronegativity: null },
  Rf: { number: 104, name: "Rutherfordi", englishName: "Rutherfordium", mass: 267, massDisplay: "267", electronegativity: null, allenElectronegativity: null },
  Db: { number: 105, name: "Dubni", englishName: "Dubnium", mass: 268, massDisplay: "268", electronegativity: null, allenElectronegativity: null },
  Sg: { number: 106, name: "Seaborghi", englishName: "Seaborgium", mass: 269, massDisplay: "269", electronegativity: null, allenElectronegativity: null },
  Bh: { number: 107, name: "Bori", englishName: "Bohrium", mass: 270, massDisplay: "270", electronegativity: null, allenElectronegativity: null },
  Hs: { number: 108, name: "Hasi", englishName: "Hassium", mass: 277, massDisplay: "277", electronegativity: null, allenElectronegativity: null },
  Mt: { number: 109, name: "Meitneri", englishName: "Meitnerium", mass: 278, massDisplay: "278", electronegativity: null, allenElectronegativity: null },
  Ds: { number: 110, name: "Darmstadti", englishName: "Darmstadtium", mass: 281, massDisplay: "281", electronegativity: null, allenElectronegativity: null },
  Rg: { number: 111, name: "Rơnghen", englishName: "Roentgenium", mass: 282, massDisplay: "282", electronegativity: null, allenElectronegativity: null },
  Cn: { number: 112, name: "Copernici", englishName: "Copernicium", mass: 285, massDisplay: "285", electronegativity: null, allenElectronegativity: null },
  Nh: { number: 113, name: "Nihoni", englishName: "Nihonium", mass: 286, massDisplay: "286", electronegativity: null, allenElectronegativity: null },
  Fl: { number: 114, name: "Flerovi", englishName: "Flerovium", mass: 289, massDisplay: "289", electronegativity: null, allenElectronegativity: null },
  Mc: { number: 115, name: "Moscovi", englishName: "Moscovium", mass: 290, massDisplay: "290", electronegativity: null, allenElectronegativity: null },
  Lv: { number: 116, name: "Livermori", englishName: "Livermorium", mass: 293, massDisplay: "293", electronegativity: null, allenElectronegativity: null },
  Ts: { number: 117, name: "Tennessine", englishName: "Tennessine", mass: 294, massDisplay: "294", electronegativity: null, allenElectronegativity: null },
  Og: { number: 118, name: "Oganesson", englishName: "Oganesson", mass: 294, massDisplay: "294", electronegativity: null, allenElectronegativity: null }
};

// Bản đồ tra cứu nhanh theo ký hiệu nguyên tố (suy ra từ window.atomicData)
window.atomicMassData = Object.fromEntries(
  Object.entries(window.atomicData).map(([sym, item]) => [sym, item.mass])
);

window.electronegativityData = Object.fromEntries(
  Object.entries(window.atomicData).map(([sym, item]) => [sym, item.electronegativity])
);

window.spectrumData = {
  H: [656.3, 486.1, 434.0, 410.2],
  He: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5],
  Li: [460.3, 497.2, 610.4, 670.8],
  Be: [457.3, 527.1],
  B: [494.0, 518.0, 547.0],
  C: [426.7, 505.2, 538.0, 658.8],
  N: [410.0, 463.0, 500.5, 568.0, 648.2, 746.8],
  O: [436.8, 533.0, 615.8, 645.6, 777.4],
  F: [624.0, 634.9, 685.6, 703.7, 739.9],
  Ne: [540.1, 585.2, 588.2, 603.0, 607.4, 614.3, 621.7, 633.4, 640.2, 650.7, 692.9, 703.2],
  Na: [498.3, 568.8, 589.0, 589.6, 615.4],
  Mg: [383.8, 470.3, 516.7, 517.3, 518.4, 552.8],
  Al: [394.4, 396.2, 466.3, 559.3, 624.3],
  Si: [390.6, 410.3, 505.6, 594.9, 634.7, 637.1],
  P: [460.2, 525.3, 542.6, 604.3],
  S: [469.4, 545.4, 564.0, 675.7],
  Cl: [479.5, 481.0, 521.8, 542.3, 725.7],
  Ar: [415.9, 420.1, 451.1, 549.6, 603.2, 696.5, 706.7, 738.4, 750.4, 763.5],
  K: [404.4, 404.7, 580.2, 693.9, 766.5, 769.9],
  Ca: [422.7, 430.3, 445.5, 527.0, 558.9, 616.2, 643.9],
  Sc: [391.2, 402.0, 424.7, 508.2, 567.2],
  Ti: [399.9, 453.3, 498.2, 521.0],
  V: [411.2, 437.9, 440.8, 488.2, 569.9],
  Cr: [425.4, 427.5, 429.0, 520.6, 541.0],
  Mn: [403.1, 403.3, 475.4, 482.4, 534.1],
  Fe: [404.6, 438.4, 495.8, 527.0, 532.8, 613.7],
  Co: [412.1, 486.8, 535.3, 548.3],
  Ni: [440.2, 471.4, 508.1, 547.7],
  Cu: [427.5, 465.1, 510.6, 515.3, 521.8, 578.2],
  Zn: [468.0, 472.2, 481.1, 636.2],
  Ga: [403.3, 417.2],
  Ge: [422.7, 468.6, 589.3],
  As: [449.4, 549.8, 555.8, 565.2],
  Se: [473.1, 473.9, 474.2, 517.6, 522.8],
  Br: [470.5, 478.6, 481.7, 614.9, 635.1],
  Kr: [431.9, 437.6, 557.0, 587.1, 758.7, 760.2],
  Rb: [420.2, 421.6, 629.8, 780.0],
  Sr: [407.8, 421.6, 460.7, 481.2, 496.2, 640.8, 650.4],
  Y: [407.7, 410.2, 412.8, 437.5, 464.4, 619.2],
  Zr: [383.6, 414.9, 468.8, 471.0, 473.9, 612.7],
  Nb: [405.9, 408.0, 410.1, 412.4, 416.4, 534.4],
  Mo: [386.4, 390.3, 427.7, 550.6, 553.3, 557.0, 603.1],
  Tc: [403.2, 423.8, 426.2, 429.7, 485.4, 592.4],
  Ru: [392.6, 408.1, 420.0, 455.5, 458.4, 517.1],
  Rh: [385.6, 395.9, 412.9, 421.1, 437.5, 559.9],
  Pd: [389.4, 395.9, 421.3, 447.4, 516.4, 529.6],
  Ag: [421.1, 466.8, 520.9, 546.5],
  Cd: [467.8, 480.0, 508.6, 643.8],
  In: [410.2, 451.1],
  Sn: [452.5, 563.2, 645.4],
  Sb: [403.4, 435.2, 549.0, 563.2, 600.5, 613.0],
  Te: [400.7, 430.2, 465.4, 570.8, 624.5],
  I: [516.1, 546.5, 562.6, 608.2],
  Xe: [450.1, 462.4, 467.1, 484.4, 529.2, 687.2],
  Cs: [455.5, 459.3, 601.0, 621.3, 672.3],
  Ba: [455.4, 493.4, 553.5, 585.4, 614.2, 649.7],
  La: [394.9, 408.7, 412.3, 433.4, 492.1, 550.1, 624.9],
  Ce: [401.2, 413.4, 418.7, 456.2, 462.8, 527.4, 569.9],
  Pr: [417.9, 422.3, 422.5, 440.9, 495.1, 522.0],
  Nd: [401.2, 406.1, 415.6, 430.4, 492.5, 524.9],
  Pm: [389.2, 391.0, 398.1, 441.8, 468.5, 542.1],
  Sm: [429.7, 442.4, 443.4, 446.7, 476.0, 520.1],
  Eu: [412.9, 420.5, 443.6, 459.4, 462.7, 466.2, 664.5],
  Gd: [385.1, 405.0, 409.9, 422.6, 432.6, 501.5],
  Tb: [387.4, 400.5, 414.4, 432.6, 475.3, 542.9],
  Dy: [400.0, 404.6, 418.7, 421.2, 458.9, 530.2],
  Ho: [389.1, 405.4, 410.4, 416.3, 530.1, 598.3],
  Er: [390.6, 400.8, 415.1, 441.0, 582.7, 622.1],
  Tm: [384.8, 409.4, 410.6, 418.8, 420.4, 563.1],
  Yb: [398.8, 418.1, 555.6, 648.9, 679.9, 769.9],
  Lu: [412.5, 451.9, 499.4, 513.5, 547.7, 622.2],
  Hf: [391.8, 409.3, 417.4, 462.1, 531.2, 618.5],
  Ta: [420.6, 451.1, 468.2, 481.3, 540.3, 648.5],
  W: [400.9, 429.5, 430.2, 505.3, 522.5],
  Re: [422.2, 451.3, 488.9, 527.6, 583.4],
  Os: [413.6, 426.1, 442.0, 479.4, 552.4],
  Ir: [380.0, 407.0, 426.8, 439.9, 544.9],
  Pt: [392.3, 411.9, 444.3, 449.9, 530.1, 547.6],
  Au: [479.3, 523.0, 583.7, 627.8],
  Hg: [404.7, 407.8, 435.8, 546.1, 577.0, 579.1],
  Tl: [535.0],
  Pb: [405.8, 500.5, 560.9, 666.0],
  Bi: [472.2],
  Po: [417.0, 449.3, 594.0],
  At: [434.2, 546.0],
  Rn: [434.9, 468.1, 705.5, 745.0],
  Fr: [422.6, 718.0],
  Ra: [381.4, 434.1, 468.2, 482.6, 644.6],
  Ac: [408.8, 417.9, 418.3, 438.6, 481.2],
  Th: [401.9, 438.2, 439.1, 491.9, 570.7, 640.9],
  Pa: [395.8, 405.6, 421.7, 424.8, 564.0],
  U: [385.9, 409.0, 424.2, 434.2, 502.7, 591.5, 644.9],
  Np: [382.9, 409.9, 429.1, 436.4, 504.5],
  Pu: [398.9, 420.6, 439.6, 453.6, 479.9],
  Am: [408.9, 428.9, 457.6, 466.3, 605.5],
  Cm: [390.4, 420.8, 425.6, 436.1, 463.7],
  Bk: [389.5, 420.0, 463.2, 513.5],
  Cf: [385.2, 423.4, 430.9, 452.9],
  Es: [380.1, 396.3, 421.8, 516.2],
  Fm: [],
  Md: [],
  No: [],
  Lr: [],
  Rf: [],
  Db: [],
  Sg: [],
  Bh: [],
  Hs: [],
  Mt: [],
  Ds: [],
  Rg: [],
  Cn: [],
  Nh: [],
  Fl: [],
  Mc: [],
  Lv: [],
  Ts: [],
  Og: []
};

window.isotopeData = {
  H: [
    { a: 1, n: 0, stable: true, note: "Proti (~99.98%)" },
    { a: 2, n: 1, stable: true, note: "Deuteri (~0.02%)" },
    { a: 3, n: 2, stable: false, note: "Triti (t½ ~12.3 năm)" }
  ],
  He: [
    { a: 3, n: 1, stable: true, note: "Hiếm (~0.0001%)" },
    { a: 4, n: 2, stable: true, note: "Phổ biến (~99.9999%)" }
  ],
  Li: [
    { a: 6, n: 3, stable: true, note: "~7.6%" },
    { a: 7, n: 4, stable: true, note: "~92.4%" }
  ],
  Be: [
    { a: 9, n: 5, stable: true, note: "100% tự nhiên" },
    { a: 10, n: 6, stable: false, note: "t½ ~1.39 triệu năm" }
  ],
  B: [
    { a: 10, n: 5, stable: true, note: "~19.9%" },
    { a: 11, n: 6, stable: true, note: "~80.1%" }
  ],
  C: [
    { a: 12, n: 6, stable: true, note: "~98.9%" },
    { a: 13, n: 7, stable: true, note: "~1.1% (dùng trong NMR)" },
    { a: 14, n: 8, stable: false, note: "Định tuổi khảo cổ (t½ ~5,730 năm)" }
  ],
  N: [
    { a: 14, n: 7, stable: true, note: "~99.63%" },
    { a: 15, n: 8, stable: true, note: "~0.37%" }
  ],
  O: [
    { a: 16, n: 8, stable: true, note: "~99.76%" },
    { a: 17, n: 9, stable: true, note: "~0.04%" },
    { a: 18, n: 10, stable: true, note: "~0.20%" }
  ],
  F: [
    { a: 18, n: 9, stable: false, note: "Chụp PET y học (t½ ~110 phút)" },
    { a: 19, n: 10, stable: true, note: "100% tự nhiên" }
  ],
  Ne: [
    { a: 20, n: 10, stable: true, note: "~90.48%" },
    { a: 21, n: 11, stable: true, note: "~0.27%" },
    { a: 22, n: 12, stable: true, note: "~9.25%" }
  ],
  Na: [
    { a: 22, n: 11, stable: false, note: "Nguồn positron (t½ ~2.6 năm)" },
    { a: 23, n: 12, stable: true, note: "100% tự nhiên" }
  ],
  Mg: [
    { a: 24, n: 12, stable: true, note: "~78.99%" },
    { a: 25, n: 13, stable: true, note: "~10.00%" },
    { a: 26, n: 14, stable: true, note: "~11.01%" }
  ],
  Al: [
    { a: 26, n: 13, stable: false, note: "t½ ~7.17×10⁵ năm" },
    { a: 27, n: 14, stable: true, note: "100% tự nhiên" }
  ],
  Si: [
    { a: 28, n: 14, stable: true, note: "~92.23%" },
    { a: 29, n: 15, stable: true, note: "~4.68%" },
    { a: 30, n: 16, stable: true, note: "~3.09%" }
  ],
  P: [
    { a: 31, n: 16, stable: true, note: "100% tự nhiên" },
    { a: 32, n: 17, stable: false, note: "Đánh dấu sinh học (t½ ~14.3 ngày)" }
  ],
  S: [
    { a: 32, n: 16, stable: true, note: "~94.99%" },
    { a: 33, n: 17, stable: true, note: "~0.75%" },
    { a: 34, n: 18, stable: true, note: "~4.25%" }
  ],
  Cl: [
    { a: 35, n: 18, stable: true, note: "~75.76%" },
    { a: 37, n: 20, stable: true, note: "~24.24%" }
  ],
  Ar: [
    { a: 36, n: 18, stable: true, note: "~0.33%" },
    { a: 38, n: 20, stable: true, note: "~0.06%" },
    { a: 40, n: 22, stable: true, note: "~99.60%" }
  ],
  K: [
    { a: 39, n: 20, stable: true, note: "~93.26%" },
    { a: 40, n: 21, stable: false, note: "Phóng xạ tự nhiên (~0.012%)" },
    { a: 41, n: 22, stable: true, note: "~6.73%" }
  ],
  Ca: [
    { a: 40, n: 20, stable: true, note: "~96.94%" },
    { a: 42, n: 22, stable: true, note: "~0.65%" },
    { a: 44, n: 24, stable: true, note: "~2.09%" }
  ],
  Sc: [
    { a: 45, n: 24, stable: true, note: "100% tự nhiên" },
    { a: 46, n: 25, stable: false, note: "Đánh dấu công nghiệp (t½ ~83.8 ngày)" }
  ],
  Ti: [
    { a: 46, n: 24, stable: true, note: "~8.25%" },
    { a: 47, n: 25, stable: true, note: "~7.44%" },
    { a: 48, n: 26, stable: true, note: "~73.72%" },
    { a: 49, n: 27, stable: true, note: "~5.41%" },
    { a: 50, n: 28, stable: true, note: "~5.18%" }
  ],
  V: [
    { a: 50, n: 27, stable: false, note: "~0.25% (t½ ~1.4×10¹⁷ năm)" },
    { a: 51, n: 28, stable: true, note: "~99.75%" }
  ],
  Cr: [
    { a: 50, n: 26, stable: true, note: "~4.35%" },
    { a: 52, n: 28, stable: true, note: "~83.79%" },
    { a: 53, n: 29, stable: true, note: "~9.50%" },
    { a: 54, n: 30, stable: true, note: "~2.36%" }
  ],
  Mn: [
    { a: 53, n: 28, stable: false, note: "t½ ~3.74 triệu năm" },
    { a: 55, n: 30, stable: true, note: "100% tự nhiên" }
  ],
  Fe: [
    { a: 54, n: 28, stable: true, note: "~5.85%" },
    { a: 56, n: 30, stable: true, note: "~91.75%" },
    { a: 57, n: 31, stable: true, note: "~2.12%" }
  ],
  Co: [
    { a: 59, n: 32, stable: true, note: "100% tự nhiên" },
    { a: 60, n: 33, stable: false, note: "Xạ trị y học (t½ ~5.27 năm)" }
  ],
  Ni: [
    { a: 58, n: 30, stable: true, note: "~68.08%" },
    { a: 60, n: 32, stable: true, note: "~26.22%" },
    { a: 62, n: 34, stable: true, note: "~3.63% (năng lượng liên kết hạt nhân cao nhất)" }
  ],
  Cu: [
    { a: 63, n: 34, stable: true, note: "~69.15%" },
    { a: 65, n: 36, stable: true, note: "~30.85%" }
  ],
  Zn: [
    { a: 64, n: 34, stable: true, note: "~49.17%" },
    { a: 66, n: 36, stable: true, note: "~27.73%" },
    { a: 68, n: 38, stable: true, note: "~18.45%" }
  ],
  Ga: [
    { a: 67, n: 36, stable: false, note: "Chẩn đoán y học hạt nhân (t½ ~3.26 ngày)" },
    { a: 69, n: 38, stable: true, note: "~60.11%" },
    { a: 71, n: 40, stable: true, note: "~39.89%" }
  ],
  Ge: [
    { a: 70, n: 38, stable: true, note: "~20.57%" },
    { a: 72, n: 40, stable: true, note: "~27.45%" },
    { a: 74, n: 42, stable: true, note: "~36.50%" }
  ],
  As: [
    { a: 74, n: 41, stable: false, note: "t½ ~17.8 ngày" },
    { a: 75, n: 42, stable: true, note: "100% tự nhiên" }
  ],
  Se: [
    { a: 78, n: 44, stable: true, note: "~23.77%" },
    { a: 80, n: 46, stable: true, note: "~49.61%" },
    { a: 82, n: 48, stable: false, note: "~8.73% (t½ ~10²⁰ năm)" }
  ],
  Br: [
    { a: 79, n: 44, stable: true, note: "~50.69%" },
    { a: 81, n: 46, stable: true, note: "~49.31%" }
  ],
  Kr: [
    { a: 82, n: 46, stable: true, note: "~11.59%" },
    { a: 84, n: 48, stable: true, note: "~56.99%" },
    { a: 85, n: 49, stable: false, note: "Sản phẩm phân hạch (t½ ~10.76 năm)" },
    { a: 86, n: 50, stable: true, note: "~17.28%" }
  ],
  Rb: [
    { a: 85, n: 48, stable: true, note: "~72.17%" },
    { a: 87, n: 50, stable: false, note: "Định tuổi địa chất (~27.83%, t½ ~4.9×10¹⁰ năm)" }
  ],
  Sr: [
    { a: 86, n: 48, stable: true, note: "~9.86%" },
    { a: 87, n: 49, stable: true, note: "~7.00%" },
    { a: 88, n: 50, stable: true, note: "~82.58%" },
    { a: 90, n: 52, stable: false, note: "Sản phẩm phân hạch (t½ ~28.8 năm)" }
  ],
  Y: [
    { a: 89, n: 50, stable: true, note: "100% tự nhiên" },
    { a: 90, n: 51, stable: false, note: "Xạ trị ung thư gan (t½ ~64 giờ)" }
  ],
  Zr: [
    { a: 90, n: 50, stable: true, note: "~51.45%" },
    { a: 92, n: 52, stable: true, note: "~17.15%" },
    { a: 94, n: 54, stable: true, note: "~17.38%" }
  ],
  Nb: [
    { a: 93, n: 52, stable: true, note: "100% tự nhiên" },
    { a: 94, n: 53, stable: false, note: "t½ ~20,300 năm" }
  ],
  Mo: [
    { a: 95, n: 53, stable: true, note: "~15.92%" },
    { a: 96, n: 54, stable: true, note: "~16.68%" },
    { a: 98, n: 56, stable: true, note: "~24.13%" },
    { a: 99, n: 57, stable: false, note: "Nguồn tạo Tc-99m y học (t½ ~66 giờ)" }
  ],
  Tc: [
    { a: 99, n: 56, stable: false, note: "Tc-99m chẩn đoán hình ảnh (t½ ~6 giờ)" }
  ],
  Ru: [
    { a: 101, n: 57, stable: true, note: "~17.06%" },
    { a: 102, n: 58, stable: true, note: "~31.55%" },
    { a: 104, n: 60, stable: true, note: "~18.62%" }
  ],
  Rh: [
    { a: 103, n: 58, stable: true, note: "100% tự nhiên" },
    { a: 105, n: 60, stable: false, note: "t½ ~35.4 giờ" }
  ],
  Pd: [
    { a: 105, n: 59, stable: true, note: "~22.33%" },
    { a: 106, n: 60, stable: true, note: "~27.33%" },
    { a: 108, n: 62, stable: true, note: "~26.46%" }
  ],
  Ag: [
    { a: 107, n: 60, stable: true, note: "~51.84%" },
    { a: 109, n: 62, stable: true, note: "~48.16%" }
  ],
  Cd: [
    { a: 112, n: 64, stable: true, note: "~24.13%" },
    { a: 113, n: 65, stable: false, note: "~12.22% (hấp thụ neutron mạnh, t½ ~8×10¹⁵ năm)" },
    { a: 114, n: 66, stable: true, note: "~28.73%" }
  ],
  In: [
    { a: 111, n: 62, stable: false, note: "Chẩn đoán hình ảnh y học (t½ ~2.8 ngày)" },
    { a: 113, n: 64, stable: true, note: "~4.29%" },
    { a: 115, n: 66, stable: false, note: "~95.71% (t½ ~4.4×10¹⁴ năm)" }
  ],
  Sn: [
    { a: 116, n: 66, stable: true, note: "~14.54%" },
    { a: 118, n: 68, stable: true, note: "~24.22%" },
    { a: 120, n: 70, stable: true, note: "~32.58%" }
  ],
  Sb: [
    { a: 121, n: 70, stable: true, note: "~57.21%" },
    { a: 123, n: 72, stable: true, note: "~42.79%" }
  ],
  Te: [
    { a: 126, n: 74, stable: true, note: "~18.84%" },
    { a: 128, n: 76, stable: false, note: "~31.74% (t½ ~2.2×10²⁴ năm)" },
    { a: 130, n: 78, stable: false, note: "~34.08% (t½ ~7.9×10²⁰ năm)" }
  ],
  I: [
    { a: 127, n: 74, stable: true, note: "100% tự nhiên" },
    { a: 131, n: 78, stable: false, note: "Điều trị tuyến giáp (t½ ~8 ngày)" }
  ],
  Xe: [
    { a: 129, n: 75, stable: true, note: "~26.40%" },
    { a: 131, n: 77, stable: true, note: "~21.23%" },
    { a: 132, n: 78, stable: true, note: "~26.91%" },
    { a: 135, n: 81, stable: false, note: "Hấp thụ neutron mạnh trong lò phản ứng (t½ ~9.1 giờ)" }
  ],
  Cs: [
    { a: 133, n: 78, stable: true, note: "100% tự nhiên (chuẩn đồng hồ nguyên tử)" },
    { a: 137, n: 82, stable: false, note: "Nguồn gamma & sản phẩm phân hạch (t½ ~30.1 năm)" }
  ],
  Ba: [
    { a: 136, n: 80, stable: true, note: "~7.85%" },
    { a: 137, n: 81, stable: true, note: "~11.23%" },
    { a: 138, n: 82, stable: true, note: "~71.70%" }
  ],
  La: [
    { a: 138, n: 81, stable: false, note: "~0.09% (t½ ~1.05×10¹¹ năm)" },
    { a: 139, n: 82, stable: true, note: "~99.91%" }
  ],
  Ce: [
    { a: 140, n: 82, stable: true, note: "~88.45%" },
    { a: 142, n: 84, stable: true, note: "~11.11%" }
  ],
  Pr: [
    { a: 141, n: 82, stable: true, note: "100% tự nhiên" },
    { a: 143, n: 84, stable: false, note: "t½ ~13.6 ngày" }
  ],
  Nd: [
    { a: 142, n: 82, stable: true, note: "~27.15%" },
    { a: 144, n: 84, stable: false, note: "~23.80% (t½ ~2.3×10¹⁵ năm)" },
    { a: 146, n: 86, stable: true, note: "~17.19%" }
  ],
  Pm: [
    { a: 145, n: 84, stable: false, note: "Đồng vị bền nhất (t½ ~17.7 năm)" },
    { a: 147, n: 86, stable: false, note: "Pin hạt nhân beta (t½ ~2.62 năm)" }
  ],
  Sm: [
    { a: 149, n: 87, stable: true, note: "~13.82% (hấp thụ neutron mạnh)" },
    { a: 152, n: 90, stable: true, note: "~26.75%" },
    { a: 154, n: 92, stable: true, note: "~22.75%" }
  ],
  Eu: [
    { a: 151, n: 88, stable: false, note: "~47.81% (t½ ~4.6×10¹⁸ năm)" },
    { a: 153, n: 90, stable: true, note: "~52.19%" }
  ],
  Gd: [
    { a: 156, n: 92, stable: true, note: "~20.47%" },
    { a: 157, n: 93, stable: true, note: "~15.65% (hấp thụ neutron nhiệt cực mạnh)" },
    { a: 158, n: 94, stable: true, note: "~24.84%" },
    { a: 160, n: 96, stable: true, note: "~21.86%" }
  ],
  Tb: [
    { a: 159, n: 94, stable: true, note: "100% tự nhiên" },
    { a: 160, n: 95, stable: false, note: "t½ ~72.3 ngày" }
  ],
  Dy: [
    { a: 162, n: 96, stable: true, note: "~25.48%" },
    { a: 163, n: 97, stable: true, note: "~24.90%" },
    { a: 164, n: 98, stable: true, note: "~28.26%" }
  ],
  Ho: [
    { a: 165, n: 98, stable: true, note: "100% tự nhiên" },
    { a: 166, n: 99, stable: false, note: "Xạ trị y học (t½ ~26.8 giờ)" }
  ],
  Er: [
    { a: 166, n: 98, stable: true, note: "~33.50%" },
    { a: 167, n: 99, stable: true, note: "~22.87%" },
    { a: 168, n: 100, stable: true, note: "~26.98%" }
  ],
  Tm: [
    { a: 169, n: 100, stable: true, note: "100% tự nhiên" },
    { a: 170, n: 101, stable: false, note: "Nguồn tia X di động (t½ ~128.6 ngày)" }
  ],
  Yb: [
    { a: 172, n: 102, stable: true, note: "~21.83%" },
    { a: 173, n: 103, stable: true, note: "~16.13%" },
    { a: 174, n: 104, stable: true, note: "~31.83%" }
  ],
  Lu: [
    { a: 175, n: 104, stable: true, note: "~97.41%" },
    { a: 176, n: 105, stable: false, note: "Định tuổi địa chất (~2.59%, t½ ~3.76×10¹⁰ năm)" },
    { a: 177, n: 106, stable: false, note: "Xạ trị đích ung thư (t½ ~6.65 ngày)" }
  ],
  Hf: [
    { a: 178, n: 106, stable: true, note: "~27.28%" },
    { a: 179, n: 107, stable: true, note: "~13.62%" },
    { a: 180, n: 108, stable: true, note: "~35.08%" }
  ],
  Ta: [
    { a: 180, n: 107, stable: true, note: "Ta-180m cực hiếm (~0.012%, đồng phân hạt nhân bền)" },
    { a: 181, n: 108, stable: true, note: "~99.988%" }
  ],
  W: [
    { a: 182, n: 108, stable: true, note: "~26.50%" },
    { a: 184, n: 110, stable: true, note: "~30.64%" },
    { a: 186, n: 112, stable: true, note: "~28.43%" }
  ],
  Re: [
    { a: 185, n: 110, stable: true, note: "~37.40%" },
    { a: 187, n: 112, stable: false, note: "~62.60% (t½ ~4.1×10¹⁰ năm)" }
  ],
  Os: [
    { a: 189, n: 113, stable: true, note: "~16.15%" },
    { a: 190, n: 114, stable: true, note: "~26.26%" },
    { a: 192, n: 116, stable: true, note: "~40.78%" }
  ],
  Ir: [
    { a: 191, n: 114, stable: true, note: "~37.3%" },
    { a: 192, n: 115, stable: false, note: "Chụp ảnh bức xạ công nghiệp & xạ trị (t½ ~73.8 ngày)" },
    { a: 193, n: 116, stable: true, note: "~62.7%" }
  ],
  Pt: [
    { a: 194, n: 116, stable: true, note: "~32.86%" },
    { a: 195, n: 117, stable: true, note: "~33.78%" },
    { a: 196, n: 118, stable: true, note: "~25.21%" }
  ],
  Au: [
    { a: 197, n: 118, stable: true, note: "100% tự nhiên" },
    { a: 198, n: 119, stable: false, note: "t½ ~2.7 ngày" }
  ],
  Hg: [
    { a: 200, n: 120, stable: true, note: "~23.10%" },
    { a: 202, n: 122, stable: true, note: "~29.86%" }
  ],
  Tl: [
    { a: 201, n: 120, stable: false, note: "Chẩn đoán tim mạch (t½ ~73 giờ)" },
    { a: 203, n: 122, stable: true, note: "~29.52%" },
    { a: 205, n: 124, stable: true, note: "~70.48%" }
  ],
  Pb: [
    { a: 206, n: 124, stable: true, note: "~24.1%" },
    { a: 207, n: 125, stable: true, note: "~22.1%" },
    { a: 208, n: 126, stable: true, note: "~52.4%" }
  ],
  Bi: [
    { a: 209, n: 126, stable: false, note: "100% tự nhiên (t½ ~1.9×10¹⁹ năm, gần như bền)" }
  ],
  Po: [
    { a: 209, n: 125, stable: false, note: "Đồng vị bền nhất (t½ ~125 năm)" },
    { a: 210, n: 126, stable: false, note: "Phát tia alpha cực độc (t½ ~138.4 ngày)" }
  ],
  At: [
    { a: 210, n: 125, stable: false, note: "Đồng vị bền nhất (t½ ~8.1 giờ)" },
    { a: 211, n: 126, stable: false, note: "Nghiên cứu xạ trị alpha (t½ ~7.2 giờ)" }
  ],
  Rn: [
    { a: 222, n: 136, stable: false, note: "Khí phóng xạ (t½ ~3.82 ngày)" }
  ],
  Fr: [
    { a: 223, n: 136, stable: false, note: "Đồng vị bền nhất trong tự nhiên (t½ ~22 phút)" }
  ],
  Ra: [
    { a: 226, n: 138, stable: false, note: "t½ ~1,600 năm" }
  ],
  Ac: [
    { a: 225, n: 136, stable: false, note: "Nghiên cứu xạ trị alpha đích (t½ ~9.9 ngày)" },
    { a: 227, n: 138, stable: false, note: "Đồng vị bền nhất (t½ ~21.8 năm)" }
  ],
  Th: [
    { a: 232, n: 142, stable: false, note: "~100% tự nhiên (t½ ~1.4×10¹⁰ năm)" }
  ],
  Pa: [
    { a: 231, n: 140, stable: false, note: "Đồng vị bền nhất (t½ ~32,760 năm)" }
  ],
  U: [
    { a: 235, n: 143, stable: false, note: "Nhiên liệu phân hạch (~0.72%)" },
    { a: 238, n: 146, stable: false, note: "Phổ biến nhất (~99.27%)" }
  ],
  Np: [
    { a: 237, n: 144, stable: false, note: "Đồng vị bền nhất (t½ ~2.14 triệu năm)" }
  ],
  Pu: [
    { a: 239, n: 145, stable: false, note: "Nhiên liệu hạt nhân (t½ ~24,110 năm)" }
  ],
  Am: [
    { a: 241, n: 146, stable: false, note: "Đầu báo khói ion hóa (t½ ~432 năm)" }
  ],
  Cm: [
    { a: 244, n: 148, stable: false, note: "Nguồn nhiệt đồng vị & đầu dò sao Hỏa (t½ ~18.1 năm)" },
    { a: 247, n: 151, stable: false, note: "Đồng vị bền nhất (t½ ~15.6 triệu năm)" }
  ],
  Bk: [
    { a: 247, n: 150, stable: false, note: "Đồng vị bền nhất (t½ ~1,380 năm)" },
    { a: 249, n: 152, stable: false, note: "Dùng tổng hợp nguyên tố siêu nặng (t½ ~330 ngày)" }
  ],
  Cf: [
    { a: 251, n: 153, stable: false, note: "Đồng vị bền nhất (t½ ~898 năm)" },
    { a: 252, n: 154, stable: false, note: "Nguồn neutron mạnh (t½ ~2.65 năm)" }
  ],
  Es: [
    { a: 252, n: 153, stable: false, note: "Đồng vị bền nhất (t½ ~471.7 ngày)" },
    { a: 253, n: 154, stable: false, note: "t½ ~20.5 ngày" }
  ],
  Fm: [
    { a: 257, n: 157, stable: false, note: "Đồng vị bền nhất (t½ ~100.5 ngày)" }
  ],
  Md: [
    { a: 258, n: 157, stable: false, note: "Đồng vị bền nhất (t½ ~51.5 ngày)" }
  ],
  No: [
    { a: 259, n: 157, stable: false, note: "Đồng vị bền nhất (t½ ~58 phút)" }
  ],
  Lr: [
    { a: 266, n: 163, stable: false, note: "Đồng vị bền nhất (t½ ~11 giờ)" }
  ],
  Rf: [
    { a: 267, n: 163, stable: false, note: "Đồng vị bền nhất (t½ ~1.3 giờ)" }
  ],
  Db: [
    { a: 268, n: 163, stable: false, note: "Đồng vị bền nhất (t½ ~16 giờ)" }
  ],
  Sg: [
    { a: 269, n: 163, stable: false, note: "Đồng vị bền nhất (t½ ~14 phút)" }
  ],
  Bh: [
    { a: 270, n: 163, stable: false, note: "Đồng vị bền nhất (t½ ~2.4 phút)" }
  ],
  Hs: [
    { a: 277, n: 169, stable: false, note: "Đồng vị bền nhất (t½ ~12 giây)" }
  ],
  Mt: [
    { a: 278, n: 169, stable: false, note: "Đồng vị bền nhất (t½ ~4.5 giây)" }
  ],
  Ds: [
    { a: 281, n: 171, stable: false, note: "Đồng vị bền nhất (t½ ~12.7 giây)" }
  ],
  Rg: [
    { a: 282, n: 171, stable: false, note: "Đồng vị bền nhất (t½ ~1.7 phút)" }
  ],
  Cn: [
    { a: 285, n: 173, stable: false, note: "Đồng vị bền nhất (t½ ~28 giây)" }
  ],
  Nh: [
    { a: 286, n: 173, stable: false, note: "Đồng vị bền nhất (t½ ~9.5 giây)" }
  ],
  Fl: [
    { a: 289, n: 175, stable: false, note: "Đồng vị bền nhất (t½ ~1.9 giây)" }
  ],
  Mc: [
    { a: 290, n: 175, stable: false, note: "Đồng vị bền nhất (t½ ~0.65 giây)" }
  ],
  Lv: [
    { a: 293, n: 177, stable: false, note: "Đồng vị bền nhất (t½ ~57 mili-giây)" }
  ],
  Ts: [
    { a: 294, n: 177, stable: false, note: "Đồng vị bền nhất (t½ ~51 mili-giây)" }
  ],
  Og: [
    { a: 294, n: 176, stable: false, note: "Đồng vị duy nhất được xác nhận (t½ ~0.7 mili-giây)" }
  ]
};

window.compoundData = [
  { elements: ["H", "O"], formula: "H2O", name: "Nước", bond: "Cộng hóa trị phân cực", desc: "Dung môi thiết yếu cho sự sống, nhiệt dung riêng cao." },
  { elements: ["H", "O"], formula: "H2O2", name: "Hydro peroxit (Oxy già)", bond: "Cộng hóa trị phân cực", desc: "Chất oxy hóa mạnh, dùng sát trùng và tẩy trắng." },
  { elements: ["H", "N"], formula: "NH3", name: "Amoniac", bond: "Cộng hóa trị phân cực", desc: "Khí mùi khai, nguyên liệu sản xuất phân đạm và axit nitric." },
  { elements: ["H", "C"], formula: "CH4", name: "Metan", bond: "Cộng hóa trị không phân cực", desc: "Thành phần chính của khí thiên nhiên và khí sinh học (biogas)." },
  { elements: ["H", "Cl"], formula: "HCl", name: "Axit clohydric / Hydro clorua", bond: "Cộng hóa trị phân cực", desc: "Axit mạnh có mặt trong dịch vị dạ dày và công nghiệp hóa chất." },
  { elements: ["H", "F"], formula: "HF", name: "Axit flohydric", bond: "Cộng hóa trị phân cực", desc: "Axit yếu nhưng ăn mòn được thủy tinh (SiO2)." },
  { elements: ["H", "S"], formula: "H2S", name: "Hydro sunfua", bond: "Cộng hóa trị phân cực", desc: "Khí độc có mùi trứng thối đặc trưng." },
  { elements: ["C", "O"], formula: "CO2", name: "Cacbon dioxit", bond: "Cộng hóa trị phân cực", desc: "Khí nhà kính chính, dùng trong bình chữa cháy và nước giải khát có gas." },
  { elements: ["C", "O"], formula: "CO", name: "Cacbon monoxit", bond: "Cộng hóa trị phân cực", desc: "Khí không màu, không mùi, rất độc do gắn chặt với hemoglobin." },
  { elements: ["N", "O"], formula: "NO2", name: "Nitơ dioxit", bond: "Cộng hóa trị phân cực", desc: "Khí màu nâu đỏ, nguyên nhân gây mưa axit và khói mù quang hóa." },
  { elements: ["N", "O"], formula: "NO", name: "Nitơ monoxit", bond: "Cộng hóa trị phân cực", desc: "Phân tử truyền tín hiệu sinh học và chất trung gian sản xuất axit nitric." },
  { elements: ["N", "O"], formula: "N2O", name: "Đinitơ monoxit (Khí cười)", bond: "Cộng hóa trị phân cực", desc: "Dùng gây mê nhẹ trong nha khoa và chất oxy hóa trong động cơ tên lửa." },
  { elements: ["S", "O"], formula: "SO2", name: "Lưu huỳnh dioxit", bond: "Cộng hóa trị phân cực", desc: "Khí mùi hắc, chất trung gian sản xuất axit sunfuric." },
  { elements: ["S", "O"], formula: "SO3", name: "Lưu huỳnh trioxit", bond: "Cộng hóa trị phân cực", desc: "Anhydrit axit của H2SO4, phản ứng mãnh liệt với nước." },
  { elements: ["S", "F"], formula: "SF6", name: "Lưu huỳnh hexaflorua", bond: "Cộng hóa trị", desc: "Khí cách điện cao thế cực kỳ trơ về mặt hóa học." },
  { elements: ["P", "O"], formula: "P2O5", name: "Điphotpho pentaoxit", bond: "Cộng hóa trị phân cực", desc: "Chất hút ẩm cực mạnh, tạo axit photphoric khi gặp nước." },
  { elements: ["Si", "O"], formula: "SiO2", name: "Silic dioxit (Thạch anh)", bond: "Cộng hóa trị mạng tinh thể", desc: "Thành phần chính của cát, thủy tinh và tinh thể dao động thạch anh." },
  { elements: ["Na", "Cl"], formula: "NaCl", name: "Natri clorua (Muối ăn)", bond: "Liên kết ion", desc: "Gia vị thiết yếu, chất điện giải sinh học và nguyên liệu ngành công nghiệp clo-kiềm." },
  { elements: ["K", "Cl"], formula: "KCl", name: "Kali clorua", bond: "Liên kết ion", desc: "Nguồn phân kali quan trọng trong nông nghiệp và dung dịch truyền y tế." },
  { elements: ["Li", "F"], formula: "LiF", name: "Liti florua", bond: "Liên kết ion", desc: "Vật liệu quang học truyền tia tử ngoại tốt." },
  { elements: ["Mg", "Cl"], formula: "MgCl2", name: "Magie clorua", bond: "Liên kết ion", desc: "Nguyên liệu điện phân điều chế magie kim loại và làm đông đậu phụ." },
  { elements: ["Ca", "Cl"], formula: "CaCl2", name: "Canxi clorua", bond: "Liên kết ion", desc: "Chất hút ẩm mạnh và làm tan băng tuyết trên đường." },
  { elements: ["Ba", "Cl"], formula: "BaCl2", name: "Bari clorua", bond: "Liên kết ion", desc: "Thuốc thử nhận biết ion sunfat (tạo kết tủa trắng BaSO4)." },
  { elements: ["Al", "Cl"], formula: "AlCl3", name: "Nhôm clorua", bond: "Cộng hóa trị / Ion", desc: "Chất xúc tác axit Lewis quan trọng trong phản ứng Friedel-Crafts." },
  { elements: ["Fe", "Cl"], formula: "FeCl3", name: "Sắt(III) clorua", bond: "Liên kết ion", desc: "Dùng ăn mòn mạch in đồng PCB và keo tụ xử lý nước thải." },
  { elements: ["Fe", "Cl"], formula: "FeCl2", name: "Sắt(II) clorua", bond: "Liên kết ion", desc: "Chất khử trong luyện kim và xử lý nước." },
  { elements: ["Cu", "Cl"], formula: "CuCl2", name: "Đồng(II) clorua", bond: "Liên kết ion", desc: "Chất xúc tác hữu cơ và tạo màu xanh lam-lục trong pháo hoa." },
  { elements: ["Zn", "Cl"], formula: "ZnCl2", name: "Kẽm clorua", bond: "Liên kết ion", desc: "Chất trợ hàn kim loại, xử lý gỗ và chất điện giải pin khô." },
  { elements: ["Ti", "Cl"], formula: "TiCl4", name: "Titan tetraclorua", bond: "Cộng hóa trị phân cực", desc: "Chất trung gian sản xuất titan kim loại và bột màu TiO2." },
  { elements: ["Ca", "O"], formula: "CaO", name: "Canxi oxit (Vôi sống)", bond: "Liên kết ion", desc: "Phản ứng tỏa nhiệt mạnh với nước tạo vôi tôi Ca(OH)2." },
  { elements: ["Mg", "O"], formula: "MgO", name: "Magie oxit", bond: "Liên kết ion", desc: "Vật liệu chịu lửa nhiệt độ cao (nóng chảy ~2,852 °C)." },
  { elements: ["Al", "O"], formula: "Al2O3", name: "Nhôm oxit (Corundum)", bond: "Liên kết ion", desc: "Lớp màng bảo vệ nhôm khỏi ăn mòn, tạo nên đá ruby và sapphire." },
  { elements: ["Fe", "O"], formula: "Fe2O3", name: "Sắt(III) oxit", bond: "Liên kết ion", desc: "Thành phần chính của quặng hematit và gỉ sắt." },
  { elements: ["Fe", "O"], formula: "Fe3O4", name: "Sắt từ oxit (Magnetit)", bond: "Liên kết ion", desc: "Quặng sắt giàu từ tính, dùng làm vật liệu từ và mực in từ tính." },
  { elements: ["Cu", "O"], formula: "CuO", name: "Đồng(II) oxit", bond: "Liên kết ion", desc: "Chất rắn màu đen dùng làm chất xúc tác và tạo màu gốm sứ." },
  { elements: ["Zn", "O"], formula: "ZnO", name: "Kẽm oxit", bond: "Liên kết ion", desc: "Dùng trong kem chống nắng vật lý, dược phẩm và lưu hóa cao su." },
  { elements: ["Ti", "O"], formula: "TiO2", name: "Titan dioxit", bond: "Liên kết ion", desc: "Chất tạo màu trắng sáng bền vững trong sơn, nhựa và mỹ phẩm." },
  { elements: ["Cr", "O"], formula: "Cr2O3", name: "Crom(III) oxit", bond: "Liên kết ion", desc: "Bột màu xanh lục bền nhiệt và vật liệu đánh bóng kim loại." },
  { elements: ["Mn", "O"], formula: "MnO2", name: "Mangan dioxit", bond: "Liên kết ion", desc: "Chất khử cực trong pin kiềm, pin kẽm-cacbon và chất xúc tác phân hủy H2O2." },
  { elements: ["Pb", "O"], formula: "PbO2", name: "Chì(IV) oxit", bond: "Liên kết ion", desc: "Vật liệu bản cực dương trong ắc quy chì-axit." },
  { elements: ["Ag", "Br"], formula: "AgBr", name: "Bạc bromua", bond: "Liên kết ion", desc: "Nhạy sáng, từng là nền tảng của phim chụp ảnh truyền thống." },
  { elements: ["Hg", "S"], formula: "HgS", name: "Thủy ngân(II) sunfua (Chu sa)", bond: "Cộng hóa trị", desc: "Khoáng vật thần sa màu đỏ son, nguồn quặng chính điều chế thủy ngân." },
  { elements: ["Pb", "S"], formula: "PbS", name: "Chì(II) sunfua (Galena)", bond: "Ion + Cộng hóa trị", desc: "Quặng chì chính và vật liệu bán dẫn cảm biến hồng ngoại." },
  { elements: ["U", "F"], formula: "UF6", name: "Urani hexaflorua", bond: "Cộng hóa trị", desc: "Hợp chất dễ thăng hoa dùng trong công nghệ làm giàu đồng vị urani." },
  { elements: ["Ga", "As"], formula: "GaAs", name: "Gali asenua", bond: "Cộng hóa trị", desc: "Vật liệu bán dẫn tốc độ cao dùng trong đèn LED hồng ngoại và pin mặt trời vũ trụ." },
  { elements: ["Ga", "N"], formula: "GaN", name: "Gali nitrua", bond: "Cộng hóa trị", desc: "Bán dẫn vùng cấm rộng cho đèn LED xanh lam và bộ sạc nhanh GaN." },
  { elements: ["In", "P"], formula: "InP", name: "Indi photphua", bond: "Cộng hóa trị", desc: "Bán dẫn tần số cao dùng trong laser viễn thông cáp quang." },
  { elements: ["Cd", "Te"], formula: "CdTe", name: "Cadimi telua", bond: "Cộng hóa trị", desc: "Vật liệu chế tạo pin năng lượng mặt trời màng mỏng hiệu suất cao." },
  { elements: ["B", "N"], formula: "BN", name: "Bo nitrua", bond: "Cộng hóa trị mạng tinh thể", desc: "Dạng lập phương (c-BN) có độ cứng chỉ đứng sau kim cương." },
  { elements: ["Si", "C"], formula: "SiC", name: "Silic cacbua (Carborundum)", bond: "Cộng hóa trị mạng tinh thể", desc: "Vật liệu siêu cứng dùng làm đá mài và linh kiện bán dẫn công suất lớn." },
  { elements: ["W", "C"], formula: "WC", name: "Vonfram cacbua", bond: "Cộng hóa trị + Kim loại", desc: "Hợp kim siêu cứng chế tạo mũi khoan, dao cắt công nghiệp và đầu bi bút bi." },
  { elements: ["H", "S", "O"], formula: "H2SO4", name: "Axit sunfuric", bond: "Cộng hóa trị phân cực", desc: "Hóa chất công nghiệp hàng đầu, dùng trong ắc quy chì và sản xuất phân bón." },
  { elements: ["H", "N", "O"], formula: "HNO3", name: "Axit nitric", bond: "Cộng hóa trị phân cực", desc: "Axit mạnh có tính oxy hóa cao, dùng chế tạo phân đạm và thuốc nổ." },
  { elements: ["H", "P", "O"], formula: "H3PO4", name: "Axit photphoric", bond: "Cộng hóa trị phân cực", desc: "Nguyên liệu sản xuất phân lân, chất tẩy gỉ và điều vị nước giải khát cola." },
  { elements: ["H", "C", "O"], formula: "H2CO3", name: "Axit cacbonic", bond: "Cộng hóa trị phân cực", desc: "Axit yếu không bền tạo thành khi CO2 hòa tan trong nước có gas." },
  { elements: ["C", "H", "O"], formula: "CH3COOH", name: "Axit axetic (Giấm ăn)", bond: "Cộng hóa trị phân cực", desc: "Axit hữu cơ phổ biến dùng trong thực phẩm và tổng hợp polymer." },
  { elements: ["C", "H", "O"], formula: "C2H5OH", name: "Etanol (Rượu etylic)", bond: "Cộng hóa trị phân cực", desc: "Dung môi công nghiệp, cồn sát khuẩn y tế và nhiên liệu sinh học." },
  { elements: ["C", "H", "O"], formula: "C6H12O6", name: "Glucozo (Đường nho)", bond: "Cộng hóa trị phân cực", desc: "Nguồn cung cấp năng lượng tế bào thiết yếu cho cơ thể sống." },
  { elements: ["Na", "O", "H"], formula: "NaOH", name: "Natri hydroxit (Xút ăn da)", bond: "Ion + Cộng hóa trị", desc: "Bazơ mạnh dùng trong sản xuất xà phòng, giấy và xử lý nước." },
  { elements: ["K", "O", "H"], formula: "KOH", name: "Kali hydroxit", bond: "Ion + Cộng hóa trị", desc: "Chất điện giải trong pin kiềm và nguyên liệu sản xuất xà phòng mềm." },
  { elements: ["Ca", "O", "H"], formula: "Ca(OH)2", name: "Canxi hydroxit (Vôi tôi)", bond: "Ion + Cộng hóa trị", desc: "Dùng trong vữa xây dựng, khử chua đất nông nghiệp và xử lý nước." },
  { elements: ["Mg", "O", "H"], formula: "Mg(OH)2", name: "Magie hydroxit (Sữa magie)", bond: "Ion + Cộng hóa trị", desc: "Thuốc trung hòa axit dạ dày và phụ gia chống cháy không độc hại." },
  { elements: ["Al", "O", "H"], formula: "Al(OH)3", name: "Nhôm hydroxit", bond: "Ion + Cộng hóa trị", desc: "Chất kháng axit dạ dày, keo tụ làm trong nước và chống cháy." },
  { elements: ["Fe", "O", "H"], formula: "Fe(OH)3", name: "Sắt(III) hydroxit", bond: "Ion + Cộng hóa trị", desc: "Kết tủa màu nâu đỏ đặc trưng, dùng hấp phụ asen trong lọc nước." },
  { elements: ["Ca", "C", "O"], formula: "CaCO3", name: "Canxi cacbonat (Đá vôi)", bond: "Ion + Cộng hóa trị", desc: "Thành phần của đá vôi, đá cẩm thạch, vỏ sò và san hô." },
  { elements: ["Na", "C", "O"], formula: "Na2CO3", name: "Natri cacbonat (Soda công nghiệp)", bond: "Ion + Cộng hóa trị", desc: "Nguyên liệu nấu thủy tinh, làm mềm nước cứng và sản xuất bột giặt." },
  { elements: ["Li", "C", "O"], formula: "Li2CO3", name: "Liti cacbonat", bond: "Ion + Cộng hóa trị", desc: "Tiền chất chế tạo vật liệu pin lithium-ion và thuốc điều trị rối loạn lưỡng cực." },
  { elements: ["Li", "Co", "O"], formula: "LiCoO2", name: "Liti coban oxit (LCO)", bond: "Ion + Cộng hóa trị", desc: "Vật liệu điện cực dương phổ biến trong pin lithium-ion của điện thoại và laptop." },
  { elements: ["Na", "H", "C", "O"], formula: "NaHCO3", name: "Natri bicacbonat (Baking soda)", bond: "Ion + Cộng hóa trị", desc: "Bột nở thực phẩm, chất trung hòa axit dạ dày và khử mùi." },
  { elements: ["Cu", "S", "O"], formula: "CuSO4", name: "Đồng(II) sunfat", bond: "Ion + Cộng hóa trị", desc: "Dạng ngậm nước CuSO4·5H2O có màu xanh lam, dùng diệt nấm nông nghiệp." },
  { elements: ["Na", "S", "O"], formula: "Na2SO4", name: "Natri sunfat", bond: "Ion + Cộng hóa trị", desc: "Dùng trong sản xuất bột giặt, bột giấy kraft và thủy tinh." },
  { elements: ["Mg", "S", "O"], formula: "MgSO4", name: "Magie sunfat (Muối Epsom)", bond: "Ion + Cộng hóa trị", desc: "Phân bón bổ sung magie-lưu huỳnh và thuốc chống co giật sản khoa." },
  { elements: ["Ca", "S", "O"], formula: "CaSO4", name: "Canxi sunfat (Thạch cao)", bond: "Ion + Cộng hóa trị", desc: "Sản xuất tấm thạch cao xây dựng, xi măng và khuôn bó bột y tế." },
  { elements: ["Ba", "S", "O"], formula: "BaSO4", name: "Bari sunfat", bond: "Ion + Cộng hóa trị", desc: "Chất cản quang chụp X-quang đường tiêu hóa (không tan, an toàn khi uống)." },
  { elements: ["K", "Mn", "O"], formula: "KMnO4", name: "Kali pemanganat (Thuốc tím)", bond: "Ion + Cộng hóa trị", desc: "Chất oxy hóa mạnh, dùng sát khuẩn và xử lý nước." },
  { elements: ["K", "N", "O"], formula: "KNO3", name: "Kali nitrat (Diêm tiêu)", bond: "Ion + Cộng hóa trị", desc: "Phân bón giàu kali-nitơ và chất oxy hóa trong pháo hoa." },
  { elements: ["Ag", "N", "O"], formula: "AgNO3", name: "Bạc nitrat", bond: "Ion + Cộng hóa trị", desc: "Thuốc thử nhận biết ion halogenua và tráng gương." },
  { elements: ["N", "H", "Cl"], formula: "NH4Cl", name: "Amoni clorua (Muối lạnh)", bond: "Ion + Cộng hóa trị", desc: "Chất điện giải trong pin kẽm-cacbon, phân đạm và chất trợ hàn." },
  { elements: ["N", "H", "O"], formula: "NH4NO3", name: "Amoni nitrat", bond: "Ion + Cộng hóa trị", desc: "Phân bón giàu đạm và chất oxy hóa trong thuốc nổ khai khoáng." }
];

window.applicationData = {
  H: [
    { field: "Đời sống & Năng lượng", text: "Nhiên liệu sạch cho pin nhiên liệu hydro và tên lửa đẩy vũ trụ." },
    { field: "Công nghiệp", text: "Tổng hợp amoniac (quy trình Haber-Bosch) và lọc hóa dầu." }
  ],
  He: [
    { field: "Y tế", text: "Làm lạnh siêu dẫn cho cuộn nam châm trong máy chụp cộng hưởng từ (MRI)." },
    { field: "Công nghiệp", text: "Khí bảo vệ trong hàn hồ quang và bơm khinh khí cầu an toàn." }
  ],
  Li: [
    { field: "Đời sống & Năng lượng", text: "Cực dương trong pin lithium-ion cho điện thoại, laptop và xe điện." },
    { field: "Y tế", text: "Muối liti dùng điều trị ổn định khí sắc trong tâm thần học." }
  ],
  Be: [
    { field: "Công nghiệp", text: "Hợp kim đồng-beri không phát tia lửa điện và cấu trúc vệ tinh hàng không vũ trụ." },
    { field: "Nghiên cứu khoa học", text: "Cửa sổ cho ống phát tia X nhờ khả năng xuyên thấu bức xạ cao." }
  ],
  B: [
    { field: "Công nghiệp", text: "Sản xuất thủy tinh borosilicate chịu nhiệt (Pyrex), gốm siêu cứng và sợi thủy tinh." },
    { field: "Đời sống & Năng lượng", text: "Thanh điều khiển hấp thụ neutron trong lò phản ứng hạt nhân." }
  ],
  C: [
    { field: "Công nghiệp", text: "Luyện thép (hợp kim Fe-C), sợi carbon siêu bền và vật liệu mài kim cương." },
    { field: "Đời sống & Năng lượng", text: "Than hoạt tính lọc nước/khí và nhiên liệu hóa thạch." }
  ],
  N: [
    { field: "Công nghiệp", text: "Sản xuất phân đạm urê, amoniac và tạo môi trường khí trơ bảo quản thực phẩm." },
    { field: "Y tế", text: "Nitơ lỏng (-196 °C) bảo quản tế bào, mẫu sinh học và áp lạnh da liễu." }
  ],
  O: [
    { field: "Y tế", text: "Khí thở hỗ trợ hô hấp trong cấp cứu và hồi sức tích cực." },
    { field: "Công nghiệp", text: "Luyện thép lò thổi oxy và hàn cắt kim loại nhiệt độ cao." }
  ],
  F: [
    { field: "Y tế", text: "Hợp chất fluoride chống sâu răng và đồng vị ¹⁸F trong chụp PET chẩn đoán ung thư." },
    { field: "Công nghiệp", text: "Sản xuất nhựa chống dính Teflon (PTFE) và khí làm lạnh." }
  ],
  Ne: [
    { field: "Điện tử & Bán dẫn", text: "Khí laser excimer trong quang khắc chip bán dẫn và đèn báo hiệu điện áp cao." }
  ],
  Na: [
    { field: "Đời sống & Năng lượng", text: "Đèn hơi natri chiếu sáng đường phố hiệu suất cao và pin natri-ion thế hệ mới." },
    { field: "Công nghiệp", text: "Chất truyền nhiệt trong một số lò phản ứng hạt nhân neutron nhanh." }
  ],
  Mg: [
    { field: "Công nghiệp", text: "Hợp kim nhôm-magie siêu nhẹ cho khung máy bay, ô tô và vỏ laptop." },
    { field: "Y tế", text: "Magie hydroxit/sunfat dùng trong thuốc kháng axit và bổ sung khoáng chất." }
  ],
  Al: [
    { field: "Công nghiệp", text: "Vật liệu hàng không, xây dựng, dây cáp điện cao thế và bao bì thực phẩm tái chế." }
  ],
  Si: [
    { field: "Điện tử & Bán dẫn", text: "Tấm wafer silic tinh khiết chế tạo vi mạch, CPU và pin năng lượng mặt trời." },
    { field: "Công nghiệp", text: "Sản xuất thủy tinh, xi măng và cao su silicone chịu nhiệt." }
  ],
  P: [
    { field: "Công nghiệp", text: "Sản xuất phân lân nông nghiệp và chất phụ gia chống cháy." },
    { field: "Đời sống & Năng lượng", text: "Phốt pho đỏ trên vỏ bao diêm an toàn." }
  ],
  S: [
    { field: "Công nghiệp", text: "Sản xuất axit sunfuric (H2SO4) và lưu hóa cao su làm lốp xe." },
    { field: "Y tế", text: "Thuốc mỡ lưu huỳnh điều trị các bệnh ngoài da và nấm." }
  ],
  Cl: [
    { field: "Đời sống & Năng lượng", text: "Khử trùng nước sinh hoạt và bể bơi." },
    { field: "Công nghiệp", text: "Sản xuất nhựa PVC, dung môi hữu cơ và chất tẩy trắng." }
  ],
  Ar: [
    { field: "Công nghiệp", text: "Khí bảo vệ chống oxy hóa mối hàn TIG/MIG và bơm cách nhiệt trong cửa kính hai lớp." }
  ],
  K: [
    { field: "Công nghiệp", text: "Thành phần cốt lõi trong phân bón NPK giúp cây trồng tăng năng suất." },
    { field: "Y tế", text: "Chất điện giải thiết yếu duy trì dẫn truyền thần kinh và nhịp tim." }
  ],
  Ca: [
    { field: "Công nghiệp", text: "Sản xuất xi măng, vôi xây dựng và khử lưu huỳnh trong luyện kim." },
    { field: "Y tế", text: "Thực phẩm bổ sung canxi phòng loãng xương và bột bó xương thạch cao." }
  ],
  Sc: [
    { field: "Công nghiệp", text: "Hợp kim nhôm-scandi siêu bền nhẹ dùng trong khung máy bay chiến đấu và dụng cụ thể thao." },
    { field: "Đời sống & Năng lượng", text: "Đèn halogen kim loại (metal halide) cho ánh sáng tự nhiên tại sân vận động." }
  ],
  Ti: [
    { field: "Y tế", text: "Vật liệu cấy ghép khớp nhân tạo, ốc vít xương và trụ răng implant tương thích sinh học." },
    { field: "Công nghiệp", text: "Hợp kim titan chịu nhiệt cho động cơ phản lực và tàu vũ trụ." }
  ],
  V: [
    { field: "Công nghiệp", text: "Phụ gia luyện thép hợp kim cao (thép vanadi) làm trục khuỷu, bánh răng và dụng cụ cơ khí." },
    { field: "Đời sống & Năng lượng", text: "Pin dòng chảy oxy hóa-khử vanadi (VRFB) lưu trữ điện quy mô lưới." }
  ],
  Cr: [
    { field: "Công nghiệp", text: "Tạo thép không gỉ (inox, chứa >10.5% Cr) và lớp mạ crom cứng chống mài mòn." }
  ],
  Mn: [
    { field: "Công nghiệp", text: "Khử oxy, khử lưu huỳnh trong luyện thép và tăng độ cứng chống va đập cho đường ray." },
    { field: "Đời sống & Năng lượng", text: "Vật liệu cực dương (MnO2, LMO) trong pin kiềm và pin lithium-ion." }
  ],
  Fe: [
    { field: "Công nghiệp", text: "Nền tảng ngành luyện kim gang, thép cho xây dựng, cầu đường và cơ khí chế tạo." },
    { field: "Y tế", text: "Bổ sung sắt điều trị thiếu máu thiếu sắt." }
  ],
  Co: [
    { field: "Đời sống & Năng lượng", text: "Vật liệu cực dương (NMC, LCO) tăng mật độ năng lượng cho pin lithium-ion." },
    { field: "Y tế", text: "Đồng vị ⁶⁰Co dùng trong xạ trị ung thư và khử trùng dụng cụ y tế." }
  ],
  Ni: [
    { field: "Công nghiệp", text: "Chế tạo thép không gỉ, siêu hợp kim chịu nhiệt và mạ chống gỉ." },
    { field: "Đời sống & Năng lượng", text: "Pin sạc NiMH và pin xe điện giàu niken." }
  ],
  Cu: [
    { field: "Điện tử & Bán dẫn", text: "Dây dẫn điện, cuộn cảm động cơ, mạch in PCB và tản nhiệt vi xử lý." },
    { field: "Công nghiệp", text: "Hợp kim đồng thau (Cu-Zn), đồng thanh (Cu-Sn) và ống dẫn nước kháng khuẩn." }
  ],
  Zn: [
    { field: "Công nghiệp", text: "Mạ kẽm nhúng nóng bảo vệ kết cấu thép khỏi ăn mòn và làm vỏ pin kẽm-cacbon." },
    { field: "Y tế", text: "Vi chất tăng cường miễn dịch và kem bôi làm dịu da." }
  ],
  Ga: [
    { field: "Điện tử & Bán dẫn", text: "Chế tạo chip bán dẫn GaN (sạc nhanh), GaAs và đèn LED xanh/trắng." }
  ],
  Ge: [
    { field: "Điện tử & Bán dẫn", text: "Sợi quang viễn thông, ống kính hồng ngoại và cảm biến bán dẫn." }
  ],
  As: [
    { field: "Điện tử & Bán dẫn", text: "Hợp chất gali asenua (GaAs) trong mạch tần số vô tuyến (RF) và pin mặt trời vệ tinh." },
    { field: "Y tế", text: "Asen trioxit dùng trong phác đồ điều trị đặc hiệu bệnh bạch cầu tiền tủy bào cấp (APL)." }
  ],
  Se: [
    { field: "Công nghiệp", text: "Khử màu xanh lục do tạp chất sắt trong thủy tinh và chế tạo tế bào quang điện." },
    { field: "Y tế", text: "Vi khoáng chống oxy hóa và thành phần dầu gội trị gàu (selen sunfua)." }
  ],
  Br: [
    { field: "Công nghiệp", text: "Chất chống cháy brom hóa trong nhựa điện tử và hóa chất xử lý nước bể bơi." },
    { field: "Y tế", text: "Tiền chất tổng hợp nhiều loại dược phẩm và thuốc an thần chuyên dụng." }
  ],
  Kr: [
    { field: "Công nghiệp", text: "Bơm khí cách nhiệt hiệu suất cao trong cửa kính tiết kiệm năng lượng và đèn flash tốc độ cao." },
    { field: "Nghiên cứu khoa học", text: "Khí laser excimer KrF dùng trong quang khắc vi mạch." }
  ],
  Rb: [
    { field: "Điện tử & Bán dẫn", text: "Đồng hồ nguyên tử rubidi chuẩn hóa tần số cho mạng viễn thông 5G và định vị GPS." },
    { field: "Nghiên cứu khoa học", text: "Tạo ngưng tụ Bose-Einstein trong vật lý lượng tử lạnh." }
  ],
  Sr: [
    { field: "Đời sống & Năng lượng", text: "Tạo màu đỏ rực đặc trưng trong pháo hoa và pháo sáng cứu hộ." },
    { field: "Y tế", text: "Stronti clorua trong kem đánh răng giảm ê buốt và ⁸⁹Sr giảm đau di căn xương." }
  ],
  Y: [
    { field: "Điện tử & Bán dẫn", text: "Tinh thể laser YAG (Nd:YAG) và chất phát quang đỏ trong màn hình LED." },
    { field: "Y tế", text: "Vi cầu phóng xạ ⁹⁰Y điều trị ung thư gan nguyên phát." }
  ],
  Zr: [
    { field: "Đời sống & Năng lượng", text: "Vỏ bọc thanh nhiên liệu hạt nhân nhờ tiết diện hấp thụ neutron nhiệt cực thấp." },
    { field: "Y tế", text: "Gốm sứ zirconia siêu bền làm mão răng sứ và khớp háng nhân tạo." }
  ],
  Nb: [
    { field: "Công nghiệp", text: "Hợp kim thép cường độ cao trọng lượng nhẹ cho đường ống dẫn dầu khí và cầu treo." },
    { field: "Y tế", text: "Dây siêu dẫn NbTi và Nb3Sn trong cuộn nam châm máy MRI và máy gia tốc hạt." }
  ],
  Mo: [
    { field: "Công nghiệp", text: "Hợp kim thép chịu nhiệt chống ăn mòn và chất bôi trơn khô MoS2 chịu áp suất cao." },
    { field: "Y tế", text: "Đồng vị ⁹⁹Mo làm máy phát sản xuất ⁹⁹ᵐTc phục vụ chẩn đoán hình ảnh." }
  ],
  Tc: [
    { field: "Y tế", text: "Đồng vị ⁹⁹ᵐTc là dược chất phóng xạ phổ biến nhất thế giới trong chụp xạ hình SPECT." }
  ],
  Ru: [
    { field: "Điện tử & Bán dẫn", text: "Lớp phủ chống mài mòn tiếp điểm điện và lớp chắn khuếch tán đồng trên chip bán dẫn." },
    { field: "Công nghiệp", text: "Xúc tác hiệu suất cao trong tổng hợp hóa hữu cơ và điện phân sản xuất clo." }
  ],
  Rh: [
    { field: "Công nghiệp", text: "Bộ chuyển đổi xúc tác ba chiều khử khí độc NOx trên ô tô và mạ trang sức vàng trắng." }
  ],
  Pd: [
    { field: "Công nghiệp", text: "Bộ xúc tác khí thải ô tô, màng lọc tinh chế khí hydro và tụ điện gốm đa lớp (MLCC)." }
  ],
  Ag: [
    { field: "Điện tử & Bán dẫn", text: "Tiếp điểm điện dẫn điện cao nhất trong các kim loại và keo bạc trên pin mặt trời." },
    { field: "Y tế", text: "Nano bạc và băng gạc chứa ion bạc kháng khuẩn vết thương bỏng." }
  ],
  Cd: [
    { field: "Đời sống & Năng lượng", text: "Pin năng lượng mặt trời màng mỏng CdTe và thanh kiểm soát hấp thụ neutron hạt nhân." },
    { field: "Công nghiệp", text: "Lớp mạ chống ăn mòn chuyên dụng trong hàng không (đang hạn chế vì độc tính)." }
  ],
  In: [
    { field: "Điện tử & Bán dẫn", text: "Lớp phủ dẫn điện trong suốt ITO (Indium Tin Oxide) trên màn hình cảm ứng LCD/OLED." },
    { field: "Công nghiệp", text: "Hợp kim hàn nhiệt độ thấp và vật liệu làm kín chân không." }
  ],
  Sn: [
    { field: "Điện tử & Bán dẫn", text: "Hợp kim thiếc hàn không chì (Sn-Ag-Cu) gắn linh kiện trên bo mạch điện tử." },
    { field: "Công nghiệp", text: "Tráng thiếc chống gỉ cho vỏ hộp thực phẩm." }
  ],
  Sb: [
    { field: "Công nghiệp", text: "Hợp chất Sb2O3 phối hợp làm phụ gia chống cháy trong nhựa, dệt may và hợp kim chì ắc quy." },
    { field: "Điện tử & Bán dẫn", text: "Chất pha tạp bán dẫn loại n và vật liệu lưu trữ chuyển pha." }
  ],
  Te: [
    { field: "Điện tử & Bán dẫn", text: "Tấm pin mặt trời màng mỏng CdTe và vật liệu nhiệt điện Bi2Te3 làm lạnh bán dẫn." },
    { field: "Công nghiệp", text: "Phụ gia cải thiện khả năng gia công cắt gọt của thép và đồng." }
  ],
  I: [
    { field: "Y tế", text: "Dung dịch cồn iốt / povidone-iodine sát khuẩn và đồng vị ¹³¹I điều trị tuyến giáp." },
    { field: "Đời sống & Năng lượng", text: "Bổ sung vào muối ăn phòng bệnh bướu cổ." }
  ],
  Xe: [
    { field: "Công nghiệp", text: "Đèn pha xenon cường độ cao, đèn flash máy ảnh và động cơ đẩy ion cho vệ tinh vũ trụ." },
    { field: "Y tế", text: "Khí gây mê toàn thân bảo vệ thần kinh và chất tương phản chụp MRI phổi." }
  ],
  Cs: [
    { field: "Điện tử & Bán dẫn", text: "Đồng hồ nguyên tử cesi-133 định nghĩa chuẩn đơn vị giây (SI) quốc tế." },
    { field: "Công nghiệp", text: "Dung dịch khoan dầu khí tỷ trọng cao (cesi format) và tế bào quang điện." }
  ],
  Ba: [
    { field: "Y tế", text: "Bari sunfat (BaSO4) làm thuốc cản quang an toàn khi chụp X-quang dạ dày - ruột." },
    { field: "Công nghiệp", text: "Tạo màu xanh lục trong pháo hoa và phụ gia dung dịch khoan dầu khí." }
  ],
  La: [
    { field: "Điện tử & Bán dẫn", text: "Thủy tinh quang học chiết suất cao cho ống kính máy ảnh và kính thiên văn." },
    { field: "Đời sống & Năng lượng", text: "Hợp kim LaNi5 làm điện cực âm trong pin sạc NiMH của xe hybrid." }
  ],
  Ce: [
    { field: "Công nghiệp", text: "Bột đánh bóng thủy tinh quang học/màn hình (CeO2) và chất xúc tác lọc khí thải ô tô." },
    { field: "Đời sống & Năng lượng", text: "Hợp kim mischmetal đánh lửa trong đá bật lửa." }
  ],
  Pr: [
    { field: "Công nghiệp", text: "Hợp kim nam châm vĩnh cửu cường độ cao, kính bảo hộ thợ hàn và tạo màu vàng gốm sứ." }
  ],
  Nd: [
    { field: "Đời sống & Năng lượng", text: "Nam châm vĩnh cửu siêu mạnh NdFeB dùng trong động cơ xe điện, tua-bin gió và tai nghe." },
    { field: "Công nghiệp", text: "Tinh thể laser rắn Nd:YAG công suất cao cắt hàn kim loại." }
  ],
  Pm: [
    { field: "Nghiên cứu khoa học", text: "Nguồn phát tia beta trong pin hạt nhân thu nhỏ cho thiết bị không gian và cảm biến." }
  ],
  Sm: [
    { field: "Công nghiệp", text: "Nam châm samari-coban (SmCo) chịu nhiệt độ cao tới 350 °C trong động cơ hàng không." },
    { field: "Y tế", text: "Đồng vị ¹⁵³Sm giảm đau điều trị ung thư di căn xương." }
  ],
  Eu: [
    { field: "Điện tử & Bán dẫn", text: "Chất phát quang màu đỏ và xanh lam trong đèn huỳnh quang, màn hình và mực chống giả tiền giấy." }
  ],
  Gd: [
    { field: "Y tế", text: "Phức chất gadolini làm thuốc đối quang từ phổ biến nhất trong chụp cộng hưởng từ (MRI)." },
    { field: "Đời sống & Năng lượng", text: "Chất hấp thụ neutron trong lò phản ứng hạt nhân và vật liệu làm lạnh từ tính." }
  ],
  Tb: [
    { field: "Điện tử & Bán dẫn", text: "Chất phát quang màu xanh lục trong màn hình và hợp kim từ giảo Terfenol-D cho loa/cảm biến." }
  ],
  Dy: [
    { field: "Đời sống & Năng lượng", text: "Bổ sung vào nam châm NdFeB giúp giữ từ tính ở nhiệt độ cao trong động cơ xe điện." }
  ],
  Ho: [
    { field: "Y tế", text: "Laser phẫu thuật Ho:YAG tán sỏi thận và cắt đốt mô chính xác ít chảy máu." },
    { field: "Nghiên cứu khoa học", text: "Lõi tập trung từ trường mạnh nhất trong các nam châm siêu dẫn." }
  ],
  Er: [
    { field: "Điện tử & Bán dẫn", text: "Bộ khuếch đại quang sợi pha tạp erbi (EDFA) giúp truyền tín hiệu internet xuyên đại dương." },
    { field: "Y tế", text: "Laser Er:YAG dùng trong nha khoa và tái tạo bề mặt da thẩm mỹ." }
  ],
  Tm: [
    { field: "Y tế", text: "Nguồn phát tia X di động sau chiếu xạ neutron và laser phẫu thuật thuli." }
  ],
  Yb: [
    { field: "Công nghiệp", text: "Laser sợi quang công suất cao cắt khắc kim loại và đồng hồ nguyên tử mạng quang học." }
  ],
  Lu: [
    { field: "Y tế", text: "Đồng vị ¹⁷⁷Lu trong liệu pháp phóng xạ nhắm trúng đích điều trị ung thư tuyến tiền liệt và u thần kinh nội tiết." },
    { field: "Điện tử & Bán dẫn", text: "Tinh thể nhấp nháy LSO dùng trong đầu dò máy chụp PET y học." }
  ],
  Hf: [
    { field: "Điện tử & Bán dẫn", text: "Lớp điện môi hằng số cao (HfO2) giúp thu nhỏ bóng bán dẫn trong vi xử lý hiện đại." },
    { field: "Đời sống & Năng lượng", text: "Thanh điều khiển lò phản ứng hạt nhân tàu ngầm nhờ khả năng hấp thụ neutron mạnh." }
  ],
  Ta: [
    { field: "Điện tử & Bán dẫn", text: "Tụ điện tantan kích thước siêu nhỏ, độ tin cậy cao trong điện thoại thông minh và thiết bị vũ trụ." },
    { field: "Y tế", text: "Vật liệu cấy ghép xương sọ và lưới phẫu thuật hoàn toàn trơ với dịch cơ thể." }
  ],
  W: [
    { field: "Công nghiệp", text: "Dây tóc bóng đèn chịu nhiệt (nóng chảy 3,422 °C) và mũi khoan cacbua vonfram siêu cứng." }
  ],
  Re: [
    { field: "Công nghiệp", text: "Siêu hợp kim niken-reni chế tạo cánh tuabin động cơ phản lực chịu nhiệt độ cực cao." }
  ],
  Os: [
    { field: "Công nghiệp", text: "Hợp kim osmi-iridi siêu cứng dùng làm ngòi bút máy cao cấp, trục la bàn và tiếp điểm điện." }
  ],
  Ir: [
    { field: "Công nghiệp", text: "Điện cực bugi đánh lửa bền bỉ, nồi nấu tinh thể ở nhiệt độ trên 2,000 °C." },
    { field: "Y tế", text: "Đồng vị ¹⁹²Ir dùng trong xạ trị áp sát (brachytherapy) điều trị ung thư." }
  ],
  Pt: [
    { field: "Công nghiệp", text: "Bộ chuyển đổi xúc tác xử lý khí thải ô tô và pin nhiên liệu hydro." },
    { field: "Y tế", text: "Thuốc hóa trị ung thư chứa platin (cisplatin) và điện cực máy tạo nhịp tim." }
  ],
  Au: [
    { field: "Điện tử & Bán dẫn", text: "Mạ chân cắm, dây liên kết vi mạch chống oxy hóa tuyệt đối." },
    { field: "Y tế", text: "Hạt nano vàng trong xét nghiệm nhanh và vật liệu nha khoa." }
  ],
  Hg: [
    { field: "Công nghiệp", text: "Đèn huỳnh quang hơi thủy ngân và một số thiết bị đo áp suất chuyên dụng (đang dần thay thế vì độc tính)." }
  ],
  Tl: [
    { field: "Y tế", text: "Đồng vị ²⁰¹Tl dùng trong chụp xạ hình tưới máu cơ tim." },
    { field: "Điện tử & Bán dẫn", text: "Tinh thể nhấp nháy NaI(Tl) phát hiện bức xạ gamma và quang học hồng ngoại." }
  ],
  Pb: [
    { field: "Đời sống & Năng lượng", text: "Bản cực trong ắc quy chì-axit khởi động ô tô, xe máy." },
    { field: "Y tế", text: "Tấm chắn bức xạ tia X trong phòng chụp X-quang." }
  ],
  Bi: [
    { field: "Y tế", text: "Hợp chất bismuth subsalicylate điều trị viêm loét dạ dày và rối loạn tiêu hóa." },
    { field: "Công nghiệp", text: "Thay thế chì trong hợp kim hàn không độc hại, đạn săn thân thiện môi trường và mỹ phẩm." }
  ],
  Po: [
    { field: "Công nghiệp", text: "Chổi khử tĩnh điện trong công nghiệp dệt, giấy và nguồn nhiệt đồng vị trên tàu vũ trụ." }
  ],
  At: [
    { field: "Y tế", text: "Đồng vị ²¹¹At đang được thử nghiệm lâm sàng trong xạ trị alpha nhắm trúng đích tế bào ung thư." }
  ],
  Rn: [
    { field: "Nghiên cứu khoa học", text: "Chất đánh dấu tự nhiên theo dõi chuyển động khối khí, nước ngầm và dự báo địa chất." }
  ],
  Fr: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu cấu trúc nguyên tử và đo đạc vi phạm đối xứng chẵn lẻ trong vật lý cơ bản." }
  ],
  Ra: [
    { field: "Y tế", text: "Đồng vị ²²³Ra (radium-223 dichloride) dùng điều trị ung thư tuyến tiền liệt di căn xương." }
  ],
  Ac: [
    { field: "Y tế", text: "Đồng vị ²²⁵Ac là nguồn phát tia alpha triển vọng cao trong điều trị ung thư di căn." }
  ],
  Th: [
    { field: "Đời sống & Năng lượng", text: "Tiềm năng làm nhiên liệu hạt nhân thế hệ mới (lò phản ứng muối nóng chảy thori) và hợp kim chịu nhiệt." }
  ],
  Pa: [
    { field: "Nghiên cứu khoa học", text: "Định tuổi trầm tích đại dương sâu kết hợp với đồng vị thori (²³¹Pa/²³⁰Th)." }
  ],
  U: [
    { field: "Đời sống & Năng lượng", text: "Nhiên liệu ²³⁵U cho nhà máy điện hạt nhân phát điện không phát thải CO2." }
  ],
  Np: [
    { field: "Nghiên cứu khoa học", text: "Tiền chất chiếu xạ neutron để sản xuất ²³⁸Pu cung cấp năng lượng cho tàu thăm dò không gian sâu." }
  ],
  Pu: [
    { field: "Đời sống & Năng lượng", text: "Nhiên liệu hạt nhân (²³⁹Pu) và máy phát nhiệt đồng vị (²³⁸Pu) cho tàu vũ trụ Voyager, Curiosity." }
  ],
  Am: [
    { field: "Đời sống & Năng lượng", text: "Nguồn ion hóa ²⁴¹Am với hàm lượng vi lượng an toàn trong đầu báo khói gia đình." }
  ],
  Cm: [
    { field: "Nghiên cứu khoa học", text: "Nguồn phát tia alpha ²⁴⁴Cm trong phổ kế APXS phân tích thành phần đất đá trên sao Hỏa." }
  ],
  Bk: [
    { field: "Nghiên cứu khoa học", text: "Vật liệu bia bắn phá trong máy gia tốc để tổng hợp các nguyên tố siêu nặng như Tennessine (Z=117)." }
  ],
  Cf: [
    { field: "Công nghiệp", text: "Nguồn phát neutron ²⁵²Cf khởi động lò phản ứng hạt nhân, soi quặng mỏ và chụp ảnh neutron." },
    { field: "Y tế", text: "Xạ trị neutron điều trị một số khối u kháng tia X truyền thống." }
  ],
  Es: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu hóa học các nguyên tố actini nặng và tổng hợp nguyên tố Mendelevi (Z=101)." }
  ],
  Fm: [
    { field: "Nghiên cứu khoa học", text: "Chỉ phục vụ nghiên cứu vật lý hạt nhân cơ bản; là nguyên tố nặng nhất tạo được bằng bắt giữ neutron." }
  ],
  Md: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu tính chất hóa học dung dịch ở quy mô từng nguyên tử trong phòng thí nghiệm hạt nhân." }
  ],
  No: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu hiệu ứng tương đối tính lên cấu hình electron của họ Actini." }
  ],
  Lr: [
    { field: "Nghiên cứu khoa học", text: "Khảo sát năng lượng ion hóa thứ nhất và tính chất hóa học cuối họ Actini." }
  ],
  Rf: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo, chỉ dùng nghiên cứu cấu trúc hạt nhân và hóa học nhóm IVB." }
  ],
  Db: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo, phục vụ nghiên cứu vật lý hạt nhân trong phòng thí nghiệm." }
  ],
  Sg: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu hóa học pha khí của nguyên tố siêu nặng tương đồng với molypden và vonfram." }
  ],
  Bh: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo, chỉ tổng hợp được vài nguyên tử để nghiên cứu phân rã hạt nhân." }
  ],
  Hs: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu hợp chất tetroxit dễ bay hơi (HsO4) nhằm kiểm chứng định luật tuần hoàn ở số Z lớn." }
  ],
  Mt: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo, phục vụ nghiên cứu lý thuyết cấu trúc hạt nhân." }
  ],
  Ds: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo, chỉ tồn tại vài giây trong máy gia tốc ion nặng." }
  ],
  Rg: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo thuộc nhóm IB, phục vụ nghiên cứu vật lý hạt nhân cơ bản." }
  ],
  Cn: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu tính chất kim loại dễ bay hơi dưới tác động hiệu ứng tương đối tính mạnh." }
  ],
  Nh: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo đầu tiên được phát hiện tại châu Á (RIKEN, Nhật Bản)." }
  ],
  Fl: [
    { field: "Nghiên cứu khoa học", text: "Nghiên cứu vùng gần \"đảo bền vững\" hạt nhân (Z=114) và độ trơ hóa học tương tự khí hiếm." }
  ],
  Mc: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo nhóm VA, phục vụ nghiên cứu chuỗi phân rã alpha." }
  ],
  Lv: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo nhóm VIA, chỉ tồn tại vài chục mili-giây." }
  ],
  Ts: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố siêu nặng nhân tạo nhóm halogen, phục vụ nghiên cứu hạt nhân siêu nặng." }
  ],
  Og: [
    { field: "Nghiên cứu khoa học", text: "Nguyên tố nặng nhất trong bảng tuần hoàn hiện nay (Z=118), phục vụ nghiên cứu vật lý hạt nhân tiên tiến." }
  ]
};
/* Exported v2 */
