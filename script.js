const loadout = [];

function addToLoadout(title, description) {

  const alreadyExists = loadout.find(item => item.title === title);

  if (alreadyExists) {
    return;
  }

  loadout.push({ title, description });

  updateLoadoutUI();
}

function updateLoadoutUI() {

  const container = document.getElementById('loadout-items');
  const counter = document.getElementById('loadout-count');

  container.innerHTML = '';

  loadout.forEach(item => {

    const div = document.createElement('div');

    div.className = 'loadout-item';

    div.innerHTML = `
      <strong>${item.title}</strong>
      <p>${item.description}</p>
    `;

    container.appendChild(div);
  });

  counter.textContent = `${loadout.length} ABILITIES EQUIPPED`;
}

function scrollToSection() {

  document.getElementById('shortcut-section')
    .scrollIntoView({ behavior: 'smooth' });
}
