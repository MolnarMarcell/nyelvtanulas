let words = [
  {hu: "alma", en: "apple"},
  {hu: "ház", en: "house"},
  {hu: "kutya", en: "dog"},
  {hu: "macska", en: "cat"},
  {hu: "iskola", en: "school"},
  {hu: "könyv", en: "book"},
  {hu: "szék", en: "chair"},
  {hu: "asztal", en: "table"},
  {hu: "ablak", en: "window"},
  {hu: "autó", en: "car"},
  {hu: "bicikli", en: "bicycle"},
  {hu: "piros", en: "red"},
  {hu: "kék", en: "blue"},
  {hu: "zöld", en: "green"},
  {hu: "sárga", en: "yellow"},
  {hu: "fekete", en: "black"},
  {hu: "fehér", en: "white"},
  {hu: "barna", en: "brown"},
  {hu: "narancs", en: "orange"},
  {hu: "rózsaszín", en: "pink"},
  {hu: "fa", en: "tree"},
  {hu: "virág", en: "flower"},
  {hu: "víz", en: "water"},
  {hu: "kenyér", en: "bread"},
  {hu: "tej", en: "milk"},
  {hu: "hús", en: "meat"},
  {hu: "tojás", en: "egg"},
  {hu: "hal", en: "fish"},
  {hu: "alma", en: "apple"},
  {hu: "narancs", en: "orange"},
  {hu: "banán", en: "banana"},
  {hu: "szőlő", en: "grape"},
  {hu: "citrom", en: "lemon"},
  {hu: "hétfő", en: "Monday"},
  {hu: "kedd", en: "Tuesday"},
  {hu: "szerda", en: "Wednesday"},
  {hu: "csütörtök", en: "Thursday"},
  {hu: "péntek", en: "Friday"},
  {hu: "szombat", en: "Saturday"},
  {hu: "vasárnap", en: "Sunday"},
  {hu: "egy", en: "one"},
  {hu: "kettő", en: "two"},
  {hu: "három", en: "three"},
  {hu: "négy", en: "four"},
  {hu: "öt", en: "five"},
  {hu: "hat", en: "six"},
  {hu: "hét", en: "seven"},
  {hu: "nyolc", en: "eight"},
  {hu: "kilenc", en: "nine"},
  {hu: "tíz", en: "ten"},
  {hu: "reggel", en: "morning"},
  {hu: "dél", en: "noon"},
  {hu: "délután", en: "afternoon"},
  {hu: "este", en: "evening"},
  {hu: "éjszaka", en: "night"},
  {hu: "játék", en: "game"},
  {hu: "labda", en: "ball"},
  {hu: "óra", en: "clock"},
  {hu: "zene", en: "music"},
  {hu: "film", en: "movie"},
  {hu: "ceruza", en: "pencil"},
  {hu: "toll", en: "pen"},
  {hu: "papír", en: "paper"},
  {hu: "füzet", en: "notebook"},
  {hu: "kalap", en: "hat"},
  {hu: "cipő", en: "shoe"},
  {hu: "kabát", en: "coat"},
  {hu: "póló", en: "shirt"},
  {hu: "nadrág", en: "pants"},
  {hu: "eső", en: "rain"},
  {hu: "hó", en: "snow"},
  {hu: "nap", en: "sun"},
  {hu: "felhő", en: "cloud"},
  {hu: "szél", en: "wind"},
  {hu: "föld", en: "earth"},
  {hu: "tenger", en: "sea"},
  {hu: "hóember", en: "snowman"},
  {hu: "állat", en: "animal"},
  {hu: "madár", en: "bird"},
  {hu: "ló", en: "horse"},
  {hu: "tehén", en: "cow"},
  {hu: "disznó", en: "pig"},
  {hu: "csirke", en: "chicken"},
  {hu: "hal", en: "fish"},
  {hu: "elefánt", en: "elephant"},
  {hu: "hajó", en: "boat"},
  {hu: "repülő", en: "plane"},
  {hu: "vonat", en: "train"},
  {hu: "busz", en: "bus"},
  {hu: "park", en: "park"},
  {hu: "kert", en: "garden"},
  {hu: "erdő", en: "forest"},
  {hu: "hegy", en: "mountain"},
  {hu: "tó", en: "lake"},
  {hu: "barát", en: "friend"},
  {hu: "család", en: "family"},
  {hu: "testvér", en: "sibling"},
  {hu: "anya", en: "mother"},
  {hu: "apa", en: "father"},
  {hu: "gyerek", en: "child"},
  {hu: "felnőtt", en: "adult"}
];

function startGame() {
  // Töröljük az előző tartalmat
  document.body.innerHTML = "";

  let pairs = [];
  let used = [];
  while (pairs.length < 10) {
    let i = Math.floor(Math.random() * words.length);
    if (!used.includes(i)) {
      pairs.push(words[i]);
      used.push(i);
    }
  }

  let huWords = pairs.map(w => w.hu).sort(() => Math.random() - 0.5);
  let enWords = pairs.map(w => w.en).sort(() => Math.random() - 0.5);

  let success = 0;
  let fail = 0;

  let info = document.createElement('div');
  info.textContent = `Jó párosítás: ${success} | Rossz párosítás: ${fail}`;
  info.style.margin = "16px 0";
  info.style.fontWeight = "bold";
  info.style.display = "block";
  info.style.margin = "0 auto";
  document.body.appendChild(info);

  let table = document.createElement('table');
  table.style.borderCollapse = "collapse";
  table.style.margin = "auto";
  let header = document.createElement('tr');
  header.innerHTML = "<th style='padding:8px;border:1px solid #ddd;'>Magyar</th><th style='padding:8px;border:1px solid #ddd;'>Angol</th>";
  table.appendChild(header);

  let selectedHu = null;
  let selectedEn = null;

  for (let i = 0; i < 10; i++) {
    let row = document.createElement('tr');

    let huCell = document.createElement('td');
    let huBtn = document.createElement('button');
    huBtn.textContent = huWords[i];
    huBtn.style.width = '100%';
    huBtn.style.padding = '8px';
    huBtn.style.border = '1px solid #ddd';
    huBtn.style.background = '';
    huBtn.disabled = false;
    huCell.appendChild(huBtn);

    let enCell = document.createElement('td');
    let enBtn = document.createElement('button');
    enBtn.textContent = enWords[i];
    enBtn.style.width = '100%';
    enBtn.style.padding = '8px';
    enBtn.style.border = '1px solid #ddd';
    enBtn.style.background = '';
    enBtn.disabled = false;
    enCell.appendChild(enBtn);

    row.appendChild(huCell);
    row.appendChild(enCell);
    table.appendChild(row);

    huBtn.onclick = () => {
      if (huBtn.disabled) return;
      if (selectedHu) selectedHu.style.background = '';
      selectedHu = huBtn;
      huBtn.style.background = '#e0e0e0';
      check();
    };

    enBtn.onclick = () => {
      if (enBtn.disabled) return;
      if (selectedEn) selectedEn.style.background = '';
      selectedEn = enBtn;
      enBtn.style.background = '#e0e0e0';
      check();
    };

    function check() {
      if (selectedHu && selectedEn) {
        let hu = selectedHu.textContent;
        let en = selectedEn.textContent;
        let ok = pairs.some(p => p.hu === hu && p.en === en);
        if (ok) {
          selectedHu.style.background = 'lightgreen';
          selectedEn.style.background = 'lightgreen';
          selectedHu.disabled = true;
          selectedEn.disabled = true;
          success++;
        } else {
          selectedHu.style.background = 'red';
          selectedEn.style.background = 'red';
          fail++;
          setTimeout(() => {
            selectedHu.style.background = '';
            selectedEn.style.background = '';
          }, 1000);
        }
        info.textContent = `Jó párosítás: ${success} | Rossz párosítás: ${fail}`;
        if (success == 10) {
          info.textContent = `Gratulálok! Sikeresen párosítottad az összes szót!`;
        }
        selectedHu = null;
        selectedEn = null;
      }
    }
  }

  document.body.appendChild(table);
}