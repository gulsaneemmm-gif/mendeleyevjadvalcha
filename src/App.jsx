import React, { useState, useMemo } from 'react';
import { X, Search } from 'lucide-react';
import './App.css';

// Elementlar ma'lumotlari
const elementsData = [
// 1-davr
  { symbol: 'H', name: 'Vodorod', atomicNumber: 1, atomicMass: 1.008, category: 'nonmetal', row: 1, col: 1, description: 'Eng yengil va koinotda eng ko\'p tarqalgan element' },
  { symbol: 'He', name: 'Geliy', atomicNumber: 2, atomicMass: 4.003, category: 'noble-gas', row: 1, col: 18, description: 'Ikkinchi eng yengil element, inertsiz gaz' },
  
  // 2-davr
  { symbol: 'Li', name: 'Litiy', atomicNumber: 3, atomicMass: 6.941, category: 'alkali-metal', row: 2, col: 1, description: 'Eng yengil metall, batareyalarda ishlatiladi' },
  { symbol: 'Be', name: 'Berilliy', atomicNumber: 4, atomicMass: 9.012, category: 'alkaline-earth', row: 2, col: 2, description: 'Qattiq va yengil metall' },
  { symbol: 'B', name: 'Bor', atomicNumber: 5, atomicMass: 10.81, category: 'metalloid', row: 2, col: 13, description: 'Yarim o\'tkazgich element' },
  { symbol: 'C', name: 'Uglerod', atomicNumber: 6, atomicMass: 12.01, category: 'nonmetal', row: 2, col: 14, description: 'Hayot asosi, organik birikmalar negizi' },
  { symbol: 'N', name: 'Azot', atomicNumber: 7, atomicMass: 14.01, category: 'nonmetal', row: 2, col: 15, description: 'Havo tarkibining 78%, o\'g\'itlarda ishlatiladi' },
  { symbol: 'O', name: 'Kislorod', atomicNumber: 8, atomicMass: 16.00, category: 'nonmetal', row: 2, col: 16, description: 'Nafas olish uchun zarur, havo tarkibining 21%' },
  { symbol: 'F', name: 'Ftor', atomicNumber: 9, atomicMass: 19.00, category: 'halogen', row: 2, col: 17, description: 'Eng reaktiv element, tish pastasida ishlatiladi' },
  { symbol: 'Ne', name: 'Neon', atomicNumber: 10, atomicMass: 20.18, category: 'noble-gas', row: 2, col: 18, description: 'Inertsiz gaz, reklama lampalarida ishlatiladi' },
  
  // 3-davr
  { symbol: 'Na', name: 'Natriy', atomicNumber: 11, atomicMass: 22.99, category: 'alkali-metal', row: 3, col: 1, description: 'Tuz (NaCl) tarkibida' },
  { symbol: 'Mg', name: 'Magniy', atomicNumber: 12, atomicMass: 24.31, category: 'alkaline-earth', row: 3, col: 2, description: 'Yengil va mustahkam, qotishmalar uchun' },
  { symbol: 'Al', name: 'Alyuminiy', atomicNumber: 13, atomicMass: 26.98, category: 'post-transition', row: 3, col: 13, description: 'Yengil metall, idish-tovoqlar uchun' },
  { symbol: 'Si', name: 'Kremniy', atomicNumber: 14, atomicMass: 28.09, category: 'metalloid', row: 3, col: 14, description: 'Kompyuter chiplari va qum tarkibida' },
  { symbol: 'P', name: 'Fosfor', atomicNumber: 15, atomicMass: 30.97, category: 'nonmetal', row: 3, col: 15, description: 'DNK va o\'g\'itlar tarkibida' },
  { symbol: 'S', name: 'Oltingugurt', atomicNumber: 16, atomicMass: 32.07, category: 'nonmetal', row: 3, col: 16, description: 'Sariq kristall, vulkanizatsiyada ishlatiladi' },
  { symbol: 'Cl', name: 'Xlor', atomicNumber: 17, atomicMass: 35.45, category: 'halogen', row: 3, col: 17, description: 'Suv dezinfeksiyasi va tuz tarkibida' },
  { symbol: 'Ar', name: 'Argon', atomicNumber: 18, atomicMass: 39.95, category: 'noble-gas', row: 3, col: 18, description: 'Inertsiz gaz, payvandlashda ishlatiladi' },
  
  // 4-davr
  { symbol: 'K', name: 'Kaliy', atomicNumber: 19, atomicMass: 39.10, category: 'alkali-metal', row: 4, col: 1, description: 'O\'simliklar va inson tanasi uchun zarur' },
  { symbol: 'Ca', name: 'Kaltsiy', atomicNumber: 20, atomicMass: 40.08, category: 'alkaline-earth', row: 4, col: 2, description: 'Suyaklar va tishlar tarkibida' },
  { symbol: 'Sc', name: 'Skandiy', atomicNumber: 21, atomicMass: 44.96, category: 'transition-metal', row: 4, col: 3, description: 'Yengil qotishmalar uchun ishlatiladi' },
  { symbol: 'Ti', name: 'Titan', atomicNumber: 22, atomicMass: 47.87, category: 'transition-metal', row: 4, col: 4, description: 'Mustahkam va yengil, samolyotlarda ishlatiladi' },
  { symbol: 'V', name: 'Vanadiy', atomicNumber: 23, atomicMass: 50.94, category: 'transition-metal', row: 4, col: 5, description: 'Po\'lat qotishmalarini mustahkamlaydi' },
  { symbol: 'Cr', name: 'Xrom', atomicNumber: 24, atomicMass: 52.00, category: 'transition-metal', row: 4, col: 6, description: 'Metall qoplamalar uchun, zanglamaydigan po\'lat' },
  { symbol: 'Mn', name: 'Marganets', atomicNumber: 25, atomicMass: 54.94, category: 'transition-metal', row: 4, col: 7, description: 'Po\'lat ishlab chiqarishda ishlatiladi' },
  { symbol: 'Fe', name: 'Temir', atomicNumber: 26, atomicMass: 55.85, category: 'transition-metal', row: 4, col: 8, description: 'Eng ko\'p ishlatiladigan metall, po\'lat asosi' },
  { symbol: 'Co', name: 'Kobalt', atomicNumber: 27, atomicMass: 58.93, category: 'transition-metal', row: 4, col: 9, description: 'Magnitlar va batareyalarda ishlatiladi' },
  { symbol: 'Ni', name: 'Nikel', atomicNumber: 28, atomicMass: 58.69, category: 'transition-metal', row: 4, col: 10, description: 'Zanglamaydigan po\'lat va tangalar uchun' },
  { symbol: 'Cu', name: 'Mis', atomicNumber: 29, atomicMass: 63.55, category: 'transition-metal', row: 4, col: 11, description: 'Elektr o\'tkazgich, simlar va quvurlar uchun' },
  { symbol: 'Zn', name: 'Rux', atomicNumber: 30, atomicMass: 65.39, category: 'transition-metal', row: 4, col: 12, description: 'Korroziyadan himoya, qoplamalar uchun' },
  { symbol: 'Ga', name: 'Galliy', atomicNumber: 31, atomicMass: 69.72, category: 'post-transition', row: 4, col: 13, description: 'Past erish harorati, yarim o\'tkazgichlarda' },
  { symbol: 'Ge', name: 'Germaniy', atomicNumber: 32, atomicMass: 72.63, category: 'metalloid', row: 4, col: 14, description: 'Yarim o\'tkazgich, optik tolalar uchun' },
  { symbol: 'As', name: 'Mishyak', atomicNumber: 33, atomicMass: 74.92, category: 'metalloid', row: 4, col: 15, description: 'Yarim o\'tkazgich, zaharli element' },
  { symbol: 'Se', name: 'Selen', atomicNumber: 34, atomicMass: 78.97, category: 'nonmetal', row: 4, col: 16, description: 'Fotoelementlar va antioksidant' },
  { symbol: 'Br', name: 'Brom', atomicNumber: 35, atomicMass: 79.90, category: 'halogen', row: 4, col: 17, description: 'Suyuq galogen, farmatsevtikada ishlatiladi' },
  { symbol: 'Kr', name: 'Kripton', atomicNumber: 36, atomicMass: 83.80, category: 'noble-gas', row: 4, col: 18, description: 'Inertsiz gaz, chiroqlarda ishlatiladi' },
  
  // 5-davr
  { symbol: 'Rb', name: 'Rubidiy', atomicNumber: 37, atomicMass: 85.47, category: 'alkali-metal', row: 5, col: 1, description: 'Yuqori reaktiv ishqoriy metall' },
  { symbol: 'Sr', name: 'Stronsiy', atomicNumber: 38, atomicMass: 87.62, category: 'alkaline-earth', row: 5, col: 2, description: 'Feyer­verklar uchun qizil rang beradi' },
  { symbol: 'Y', name: 'Ittriy', atomicNumber: 39, atomicMass: 88.91, category: 'transition-metal', row: 5, col: 3, description: 'Lazerlar va supero\'tkazgichlarda' },
  { symbol: 'Zr', name: 'Tsirkoniy', atomicNumber: 40, atomicMass: 91.22, category: 'transition-metal', row: 5, col: 4, description: 'Korroziyaga chidamli, yadro reaktorlarida' },
  { symbol: 'Nb', name: 'Niobiy', atomicNumber: 41, atomicMass: 92.91, category: 'transition-metal', row: 5, col: 5, description: 'Supero\'tkazgich magnitlar uchun' },
  { symbol: 'Mo', name: 'Molibden', atomicNumber: 42, atomicMass: 95.95, category: 'transition-metal', row: 5, col: 6, description: 'Po\'latni mustahkamlash uchun' },
  { symbol: 'Tc', name: 'Texnetsiy', atomicNumber: 43, atomicMass: 98, category: 'transition-metal', row: 5, col: 7, description: 'Radioaktiv, tibbiy diagnostikada' },
  { symbol: 'Ru', name: 'Ruteniy', atomicNumber: 44, atomicMass: 101.07, category: 'transition-metal', row: 5, col: 8, description: 'Qattiq qotishmalar va katalizator' },
  { symbol: 'Rh', name: 'Rodiy', atomicNumber: 45, atomicMass: 102.91, category: 'transition-metal', row: 5, col: 9, description: 'Katalizator, oynalarga qoplama' },
  { symbol: 'Pd', name: 'Palladiy', atomicNumber: 46, atomicMass: 106.42, category: 'transition-metal', row: 5, col: 10, description: 'Katalizator, zargarlik buyumlari' },
  { symbol: 'Ag', name: 'Kumush', atomicNumber: 47, atomicMass: 107.87, category: 'transition-metal', row: 5, col: 11, description: 'Qimmatbaho metall, eng yaxshi o\'tkazgich' },
  { symbol: 'Cd', name: 'Kadmiy', atomicNumber: 48, atomicMass: 112.41, category: 'transition-metal', row: 5, col: 12, description: 'Batareyalar va qoplamalar uchun' },
  { symbol: 'In', name: 'Indiy', atomicNumber: 49, atomicMass: 114.82, category: 'post-transition', row: 5, col: 13, description: 'Sensorli ekranlar uchun' },
  { symbol: 'Sn', name: 'Qalay', atomicNumber: 50, atomicMass: 118.71, category: 'post-transition', row: 5, col: 14, description: 'Lehim va konserva idishlari uchun' },
  { symbol: 'Sb', name: 'Surma', atomicNumber: 51, atomicMass: 121.76, category: 'metalloid', row: 5, col: 15, description: 'Olov o\'chiruvchi materiallar uchun' },
  { symbol: 'Te', name: 'Tellur', atomicNumber: 52, atomicMass: 127.60, category: 'metalloid', row: 5, col: 16, description: 'Quyosh panellari va DVDlarda' },
  { symbol: 'I', name: 'Yod', atomicNumber: 53, atomicMass: 126.90, category: 'halogen', row: 5, col: 17, description: 'Antiseptik, qalqonsimon bez uchun zarur' },
  { symbol: 'Xe', name: 'Ksenon', atomicNumber: 54, atomicMass: 131.29, category: 'noble-gas', row: 5, col: 18, description: 'Inertsiz gaz, kuchli lampalar uchun' },
  
  // 6-davr
  { symbol: 'Cs', name: 'Seziy', atomicNumber: 55, atomicMass: 132.91, category: 'alkali-metal', row: 6, col: 1, description: 'Atom soatlari uchun ishlatiladi' },
  { symbol: 'Ba', name: 'Bariy', atomicNumber: 56, atomicMass: 137.33, category: 'alkaline-earth', row: 6, col: 2, description: 'Rentgen diagnostikasi uchun' },
  { symbol: 'La', name: 'Lantan', atomicNumber: 57, atomicMass: 138.91, category: 'lanthanide', row: 9, col: 3, description: 'Lantanoidlar boshlanishi' },
  { symbol: 'Ce', name: 'Seriy', atomicNumber: 58, atomicMass: 140.12, category: 'lanthanide', row: 9, col: 4, description: 'Katalizator va tozalash tizimlarida' },
  { symbol: 'Pr', name: 'Prazeodim', atomicNumber: 59, atomicMass: 140.91, category: 'lanthanide', row: 9, col: 5, description: 'Magnitlar va lazerlar uchun' },
  { symbol: 'Nd', name: 'Neodim', atomicNumber: 60, atomicMass: 144.24, category: 'lanthanide', row: 9, col: 6, description: 'Kuchli magnitlar ishlab chiqarish' },
  { symbol: 'Pm', name: 'Prometiy', atomicNumber: 61, atomicMass: 145, category: 'lanthanide', row: 9, col: 7, description: 'Radioaktiv, noyob element' },
  { symbol: 'Sm', name: 'Samariy', atomicNumber: 62, atomicMass: 150.36, category: 'lanthanide', row: 9, col: 8, description: 'Magnitlar va yadro reaktorlari' },
  { symbol: 'Eu', name: 'Evropiy', atomicNumber: 63, atomicMass: 151.96, category: 'lanthanide', row: 9, col: 9, description: 'Monitorlar uchun qizil fosfor' },
  { symbol: 'Gd', name: 'Gadoliniy', atomicNumber: 64, atomicMass: 157.25, category: 'lanthanide', row: 9, col: 10, description: 'MRI skanerlarida kontras agent' },
  { symbol: 'Tb', name: 'Terbiy', atomicNumber: 65, atomicMass: 158.93, category: 'lanthanide', row: 9, col: 11, description: 'Yashil fosfor va magnitlar' },
  { symbol: 'Dy', name: 'Disproziy', atomicNumber: 66, atomicMass: 162.50, category: 'lanthanide', row: 9, col: 12, description: 'Kuchli magnitlar uchun' },
  { symbol: 'Ho', name: 'Golmiy', atomicNumber: 67, atomicMass: 164.93, category: 'lanthanide', row: 9, col: 13, description: 'Eng kuchli magnit xususiyatlari' },
  { symbol: 'Er', name: 'Erbiy', atomicNumber: 68, atomicMass: 167.26, category: 'lanthanide', row: 9, col: 14, description: 'Optik tolalar va lazerlar' },
  { symbol: 'Tm', name: 'Tuliy', atomicNumber: 69, atomicMass: 168.93, category: 'lanthanide', row: 9, col: 15, description: 'Rentgen qurilmalari uchun' },
  { symbol: 'Yb', name: 'Itterbiy', atomicNumber: 70, atomicMass: 173.05, category: 'lanthanide', row: 9, col: 16, description: 'Po\'lat qotishmalari uchun' },
  { symbol: 'Lu', name: 'Lyutetsiy', atomicNumber: 71, atomicMass: 174.97, category: 'lanthanide', row: 9, col: 17, description: 'Eng qimmat noyob yer metali' },
  { symbol: 'Hf', name: 'Gafniy', atomicNumber: 72, atomicMass: 178.49, category: 'transition-metal', row: 6, col: 4, description: 'Yadro reaktorlari nazorat tayoqchalari' },
  { symbol: 'Ta', name: 'Tantal', atomicNumber: 73, atomicMass: 180.95, category: 'transition-metal', row: 6, col: 5, description: 'Korroziyaga chidamli, kondensatorlar' },
  { symbol: 'W', name: 'Volfram', atomicNumber: 74, atomicMass: 183.84, category: 'transition-metal', row: 6, col: 6, description: 'Eng yuqori erish harorati' },
  { symbol: 'Re', name: 'Reniy', atomicNumber: 75, atomicMass: 186.21, category: 'transition-metal', row: 6, col: 7, description: 'Samolyot dvigatellari uchun' },
  { symbol: 'Os', name: 'Osmiy', atomicNumber: 76, atomicMass: 190.23, category: 'transition-metal', row: 6, col: 8, description: 'Eng zich metall' },
  { symbol: 'Ir', name: 'Iridiy', atomicNumber: 77, atomicMass: 192.22, category: 'transition-metal', row: 6, col: 9, description: 'Korroziyaga eng chidamli metall' },
  { symbol: 'Pt', name: 'Platina', atomicNumber: 78, atomicMass: 195.08, category: 'transition-metal', row: 6, col: 10, description: 'Qimmatbaho metall, katalizator' },
  { symbol: 'Au', name: 'Oltin', atomicNumber: 79, atomicMass: 196.97, category: 'transition-metal', row: 6, col: 11, description: 'Qimmatbaho metall, zargarlik buyumlari' },
  { symbol: 'Hg', name: 'Simob', atomicNumber: 80, atomicMass: 200.59, category: 'transition-metal', row: 6, col: 12, description: 'Xona haroratida suyuq metall' },
  { symbol: 'Tl', name: 'Talliy', atomicNumber: 81, atomicMass: 204.38, category: 'post-transition', row: 6, col: 13, description: 'Yuqori darajada zaharli' },
  { symbol: 'Pb', name: 'Qo\'rg\'oshin', atomicNumber: 82, atomicMass: 207.2, category: 'post-transition', row: 6, col: 14, description: 'Og\'ir metall, radiatsiyadan himoya' },
  { symbol: 'Bi', name: 'Vismut', atomicNumber: 83, atomicMass: 208.98, category: 'post-transition', row: 6, col: 15, description: 'Past toksik metall, kosmetikada' },
  { symbol: 'Po', name: 'Poloniy', atomicNumber: 84, atomicMass: 209, category: 'post-transition', row: 6, col: 16, description: 'Radioaktiv, juda zaharli' },
  { symbol: 'At', name: 'Astatin', atomicNumber: 85, atomicMass: 210, category: 'halogen', row: 6, col: 17, description: 'Radioaktiv galogen, juda noyob' },
  { symbol: 'Rn', name: 'Radon', atomicNumber: 86, atomicMass: 222, category: 'noble-gas', row: 6, col: 18, description: 'Radioaktiv gaz, binolarda xavfli' },
  
  // 7-davr
];

// Kategoriya ranglari
const categoryColors = {
  'nonmetal': 'nonmetal',
  'noble-gas': 'noble-gas',
  'alkali-metal': 'alkali-metal',
  'alkaline-earth': 'alkaline-earth',
  'metalloid': 'metalloid',
  'halogen': 'halogen',
  'post-transition': 'post-transition',
  'transition-metal': 'transition-metal',
  'lanthanide': 'lanthanide',
  'actinide': 'actinide',
  'unknown': 'unknown'
};

const categoryNames = {
  'nonmetal': 'Nometall',
  'noble-gas': 'Inertsiz gaz',
  'alkali-metal': 'Ishqoriy metall',
  'alkaline-earth': 'Ishqoriy-yer metall',
  'metalloid': 'Yarim metall',
  'halogen': 'Galogen',
  'post-transition': 'O\'tish keyingi metall',
  'transition-metal': 'O\'tish metall',
  'lanthanide': 'Lantanoid',
  'actinide': 'Aktinoid',
  'unknown': 'Noma\'lum'
};

function App() {
  const [selectedElement, setSelectedElement] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredElements = useMemo(() => {
    if (!searchQuery) return elementsData;
    const query = searchQuery.toLowerCase();
    return elementsData.filter(
      el =>
        el.name.toLowerCase().includes(query) ||
        el.symbol.toLowerCase().includes(query) ||
        el.atomicNumber.toString().includes(query)
    );
  }, [searchQuery]);

  const getGridPosition = (element) => {
    return {
      gridRow: element.row,
      gridColumn: element.col,
    };
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <h1 className="main-title">
          Interaktiv Davriy Jadval
        </h1>

        {/* Qidiruv */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Nomi, belgisi yoki atom raqami bo'yicha qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Davriy jadval */}
        <div className="periodic-table-wrapper">
          <div className="periodic-table-grid">
            {filteredElements.map((element) => (
              <div
                key={element.symbol}
                style={getGridPosition(element)}
                onClick={() => setSelectedElement(element)}
                className={`element-card ${categoryColors[element.category]}`}
              >
                <div className="atomic-number">
                  {element.atomicNumber}
                </div>
                <div className="element-symbol">
                  {element.symbol}
                </div>
                <div className="element-name">
                  {element.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kategoriya legendasi */}
        <div className="legend-container">
          <h3 className="legend-title">Element turlari:</h3>
          <div className="legend-grid">
            {Object.entries(categoryColors).map(([key, value]) => (
              <div key={key} className="legend-item">
                <div className={`legend-color ${value}`}></div>
                <span className="legend-text">{categoryNames[key]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal oyna */}
      {selectedElement && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedElement(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedElement(null)}
              className="modal-close"
            >
              <X size={24} />
            </button>

            <div className="modal-header">
              <div className={`modal-element-display ${categoryColors[selectedElement.category]}`}>
                <div className="modal-atomic-number">
                  {selectedElement.atomicNumber}
                </div>
                <div className="modal-symbol">
                  {selectedElement.symbol}
                </div>
                <div className="modal-name">
                  {selectedElement.name}
                </div>
              </div>
            </div>

            <div className="modal-info">
              <div className="info-box">
                <div className="info-label">Atom raqami</div>
                <div className="info-value">
                  {selectedElement.atomicNumber}
                </div>
              </div>

              <div className="info-box">
                <div className="info-label">Atom massasi</div>
                <div className="info-value">
                  {selectedElement.atomicMass} u
                </div>
              </div>

              <div className="info-box">
                <div className="info-label">Kategoriya</div>
                <div className="info-category">
                  {categoryNames[selectedElement.category]}
                </div>
              </div>

              <div className="info-box">
                <div className="info-label">Tavsif</div>
                <div className="info-description">
                  {selectedElement.description}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;