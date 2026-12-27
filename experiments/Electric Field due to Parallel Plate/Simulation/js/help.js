// help.js — operating guide

import { $ } from './utils.js';

const TOPICS = [
  ['Using the supply and voltmeter', [
    'The green <strong>ON</strong> button on the supply switches the voltage on and off. The voltmeter shows the voltage in kilovolts.',
    '<strong>V −</strong> and <strong>V +</strong> change the voltage. Each press changes it by 0.5 kV, up to 30 kV. Hold a button to keep changing it. The Voltage slider in the right panel does the same.',
    '<strong>SWAP</strong>, or Reverse Wiring in the panel, interchanges the two leads. The plates change sign and the field reverses.'
  ]],
  ['Moving and rotating the foil', [
    'Drag the foil or its rod to move it. The rod is lifted over a plate when the plate is in the way.',
    'With the handle set to <strong>Rotate</strong>, drag the green ring to turn the foil. The Rotation φ slider gives exact angles.',
    'With the handle set to <strong>Move</strong>, drag an arrow to move the foil along one direction only.',
    'Drag empty space to look from another side. Use the mouse wheel to zoom.',
    'Tick <strong>Labels</strong> under Show to name the force arrows and the separation d.'
  ]],
  ['Charging the foil', [
    'Move the foil until it touches a plate. It takes charge of the same sign as that plate and is pushed away.',
    'The Foil charge q slider gives the foil a known charge without contact.',
    '<strong>Discharge Foil</strong> makes the foil neutral again.',
    'At a high voltage the foil may swing right across, touch the other plate, change its sign and keep bouncing.'
  ]],
  ['Studying the field', [
    'Field lines start on the positive plate and end on the negative plate. A line fades where the field is weak.',
    'Keep a fixed charge on the foil and move it from the middle to the outside. Watch the field, the force and the deflection fall.',
    'Turn the foil to 90°. The force is still there, but it now acts in the plane of the foil, which cannot bend that way.'
  ]],
  ['Studying the effect of area', [
    'With <strong>Fixed voltage</strong>, the supply holds V. A larger area draws more charge from the supply, but the central field V/d stays almost the same.',
    'With <strong>Fixed charge</strong>, the leads are unplugged and Q is fixed. A larger area now spreads the same charge out, so the field falls.'
  ]],
  ['Changing the plate material', [
    'Choose Aluminium, Copper, Iron or Silver under Plate Variables.',
    'The field, the plate charge and the force on the foil do not change. Charge moves freely in every metal, so each plate reaches a single potential whatever it is made of.'
  ]],
  ['Recording and calculating', [
    'Press <strong>Record Reading</strong> after the foil has come to rest. The row appears in the Observation section.',
    'Open Calculation to follow the steps with the live values, or type your own readings.'
  ]]
];

export function initHelp() {
  const overlay = $('helpOverlay'), list = $('faqQuestionList'), openButton = $('helpButton');
  list.innerHTML = TOPICS.map(([t], i) => `<button class="faq-q-item" type="button" data-topic="${i}">${t}</button>`).join('');
  const show = (i) => {
    list.querySelectorAll('button').forEach((b, k) => b.classList.toggle('is-active', k === i));
    const [title, steps] = TOPICS[i];
    $('faqProcedureContent').innerHTML = `<h3>${title}</h3><ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  };
  const close = () => { overlay.hidden = true; openButton.focus(); };
  list.addEventListener('click', (e) => { if (e.target.dataset.topic) show(Number(e.target.dataset.topic)); });
  openButton.addEventListener('click', () => { overlay.hidden = false; show(0); $('closeHelpButton').focus(); });
  $('closeHelpButton').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !overlay.hidden) close(); });
}
