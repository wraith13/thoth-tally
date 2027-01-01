import * as UI from "./ui";
export const isDirty = () =>
{
    return UI.firstText.value !== "" || 0 < (UI.firstFileInput.files ?? []).length;
};
export const updateFirstInput = () =>
{
    document.body.classList.toggle("dirty", isDirty());
};
export const initialize = () =>
{
    UI.firstText.addEventListener("input", updateFirstInput);
    UI.firstText.addEventListener("change", updateFirstInput);
    UI.firstText.addEventListener("blur", updateFirstInput);
    UI.firstText.addEventListener("focus", updateFirstInput);
    UI.firstText.addEventListener("keydown", updateFirstInput);
    UI.firstFileButton.addEventListener("click", () => UI.firstFileInput.click());
    UI.firstFileInput.addEventListener("input", updateFirstInput);
    UI.firstFileInput.addEventListener("change", updateFirstInput);
    UI.firstFileInput.addEventListener("blur", updateFirstInput);
    UI.firstFileInput.addEventListener("focus", updateFirstInput);
    UI.firstFileInput.addEventListener("keydown", updateFirstInput);
};
