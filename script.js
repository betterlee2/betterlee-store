const selectorButtons = document.querySelectorAll(".selector-card");
const panels = document.querySelectorAll(".content-panel");

function activatePanel(target) {
  selectorButtons.forEach((button) => {
    const isActive = button.dataset.target === target;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  panels.forEach((panel) => {
    const isActive = panel.id === `panel-${target}`;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
}

selectorButtons.forEach((button) => {
  button.addEventListener("click", () => activatePanel(button.dataset.target));

  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }

    const currentIndex = [...selectorButtons].indexOf(button);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (currentIndex + direction + selectorButtons.length) % selectorButtons.length;
    const nextButton = selectorButtons[nextIndex];

    nextButton.focus();
    activatePanel(nextButton.dataset.target);
  });
});
