const controls = document.querySelector("#typography-controls");
const trialSpecimen = document.querySelector("#trial-specimen");
const trialSurface = document.querySelector("#trial-surface");
const cssOutput = document.querySelector("#corresponding-css");
const copyButton = document.querySelector("#copy-css");
const copyStatus = document.querySelector("#copy-status");

const settings = [
  "font-size", "font-weight", "leading", "tracking", "column-width",
  "optical-size", "paragraph-spacing", "text-colour", "background-colour",
];
const inputs = Object.fromEntries(settings.map((name) => [name, controls.elements.namedItem(name)]));
const outputs = Object.fromEntries(settings.map((name) => [name, document.querySelector(`#${name}-value`)]));
const opticalAuto = document.querySelector("#optical-auto");
const presetButtons = controls.querySelectorAll("[data-preset]");

const presets = {
  A: { "font-size": "16", leading: "24", tracking: "-10" },
  B: { "font-size": "16", leading: "24", tracking: "-15" },
  C: { "font-size": "16", leading: "24", tracking: "-20" },
  D: { "font-size": "16", leading: "22", tracking: "-10" },
  E: { "font-size": "16", leading: "26", tracking: "-10" },
  "viking-body": {
    "font-size": "16",
    "font-weight": "460",
    leading: "26",
    tracking: "-6",
    "column-width": "600",
    "optical-auto": true,
    "paragraph-spacing": "16",
    "text-colour": "#666666",
    "background-colour": "#ffffff",
  },
};
const weightNames = {
  100: "Thin",
  200: "Extra Light",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "Semi Bold",
  700: "Bold",
  800: "Extra Bold",
  900: "Black",
};

function updateTrial() {
  const size = inputs["font-size"].valueAsNumber;
  const weight = inputs["font-weight"].valueAsNumber;
  const leading = inputs.leading.valueAsNumber;
  const tracking = inputs.tracking.valueAsNumber;
  const width = inputs["column-width"].valueAsNumber;
  const opticalSize = inputs["optical-size"].valueAsNumber;
  const paragraphSpacing = `${inputs["paragraph-spacing"].value}px`;
  const textColour = inputs["text-colour"].value;
  const backgroundColour = inputs["background-colour"].value;
  const automaticOpticalSize = opticalAuto.checked;

  const specimenStyles = {
    "font-family": '"Inter Variable", sans-serif',
    "font-size": `${size}px`,
    "font-weight": `${weight}`,
    "line-height": `${leading}px`,
    "letter-spacing": `${tracking / 1000}em`,
    "font-optical-sizing": automaticOpticalSize ? "auto" : "none",
    "font-variation-settings": automaticOpticalSize ? "normal" : `"opsz" ${opticalSize}`,
    "max-width": `${width}px`,
    color: textColour,
    "background-color": backgroundColour,
  };

  for (const [property, value] of Object.entries(specimenStyles)) {
    trialSpecimen.style.setProperty(property, value);
  }
  trialSpecimen.style.setProperty("--paragraph-spacing", paragraphSpacing);
  trialSurface.style.backgroundColor = backgroundColour;

  inputs["optical-size"].disabled = automaticOpticalSize;
  outputs["font-size"].value = specimenStyles["font-size"];
  outputs["font-weight"].value = weightNames[weight] ? `${weight} — ${weightNames[weight]}` : `${weight}`;
  outputs.leading.value = specimenStyles["line-height"];
  outputs.tracking.value = `${tracking > 0 ? "+" : ""}${tracking}`.replace("-", "−");
  outputs["column-width"].value = specimenStyles["max-width"];
  outputs["optical-size"].value = automaticOpticalSize ? "Auto" : `${opticalSize}`;
  outputs["paragraph-spacing"].value = paragraphSpacing;
  outputs["text-colour"].value = textColour.toUpperCase();
  outputs["background-colour"].value = backgroundColour.toUpperCase();

  for (const button of presetButtons) {
    const preset = presets[button.dataset.preset];
    const matchesPreset = Object.entries(preset).every(([name, value]) => {
      const input = controls.elements.namedItem(name);
      return (input.type === "checkbox" ? input.checked : input.value) === value;
    });
    button.setAttribute("aria-pressed", String(matchesPreset));
  }

  const declarations = Object.entries(specimenStyles)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join("\n");

  cssOutput.textContent = `.specimen {
${declarations}
}

.specimen p {
  margin: 0;
}

.specimen p + p {
  margin-block-start: ${paragraphSpacing};
}`;
  copyStatus.textContent = "";
}

for (const button of presetButtons) {
  button.addEventListener("click", () => {
    const preset = presets[button.dataset.preset];
    for (const [name, value] of Object.entries(preset)) {
      const input = controls.elements.namedItem(name);
      if (input.type === "checkbox") {
        input.checked = value;
      } else {
        input.value = value;
      }
    }
    updateTrial();
  });
}

controls.addEventListener("input", updateTrial);
controls.addEventListener("reset", () => requestAnimationFrame(updateTrial));

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssOutput.textContent);
    copyStatus.textContent = "CSS copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(cssOutput);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "CSS selected. Use your copy shortcut.";
  }
});

updateTrial();
