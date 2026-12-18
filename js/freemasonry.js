const workingTools = document.querySelector('.working-tools');
const toolsOverview = workingTools.querySelector('.working-tools__overview');

for (const trigger of toolsOverview.querySelectorAll('.working-tools__trigger')) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));

  trigger.addEventListener('click', () => {
    panel.show();
    panel.scrollTop = 0;
    toolsOverview.inert = true;

    const visibleTarget = panel.offsetHeight <= document.documentElement.clientHeight
      ? panel
      : panel.querySelector('.working-tools__close');
    visibleTarget.scrollIntoView({ block: 'nearest' });
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') panel.close();
  });

  panel.addEventListener('close', () => {
    toolsOverview.inert = false;
    trigger.focus();
  });
}
