import * as UI from "./ui";
export const isDirty = () =>
{
    return UI.firstText.value !== "" || 0 < (UI.firstFileInput.files ?? []).length;
};
export const updateFirstInput = () =>
{
    document.body.classList.toggle("dirty", isDirty());
};
export const getThreshold = (): number | undefined =>
{
    const checkedElement = document.querySelector("input[name='threshold']:checked");
    if (checkedElement instanceof HTMLInputElement)
    {
        const value = checkedElement.value;
        if (undefined !== value)
        {
            const numberValue = Number(value);
            if (!isNaN(numberValue))
            {
                return numberValue;
            }
            else
            {
                console.error("🦋 FIXME: Threshold input value is not a number");
            }
        }
        else
        {
            console.error("🦋 FIXME: Threshold input value is undefined");
        }
    }
    return undefined;
};
export const resetThreshold = () =>
{
    const checkedElement = document.querySelector("input[name='threshold']:checked");
    if (checkedElement instanceof HTMLInputElement)
    {
        checkedElement.checked = false;
    }
};
export const getShares = (): number | undefined =>
{
    const checkedElement = document.querySelector("input[name='shares']:checked");
    if (checkedElement instanceof HTMLInputElement)
    {
        const value = checkedElement.value;
        if (undefined !== value)
        {
            const numberValue = Number(value);
            if (!isNaN(numberValue))
            {
                return numberValue;
            }
            else
            {
                console.error("🦋 FIXME: Shares input value is not a number");
            }
        }
        else
        {
            console.error("🦋 FIXME: Shares input value is undefined");
        }
    }
    return undefined;
};
export const resetShares = () =>
{
    const checkedElement = document.querySelector("input[name='shares']:checked");
    if (checkedElement instanceof HTMLInputElement)
    {
        checkedElement.checked = false;
    }
};
export const reset = () =>
{
    UI.firstText.value = "";
    UI.firstFileInput.value = "";
    resetThreshold();
    resetShares();
    updateFirstInput();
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
    UI.resetButton.addEventListener("click", reset);
};
