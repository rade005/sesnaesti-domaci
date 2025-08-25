export const LocalStorageEffect = (storageKey) => ({ setSelf, onSet }) => {
    const savedValues = localStorage.getItem(storageKey);

    if (savedValues !== null) {
        setSelf(JSON.parse(savedValues));
    }

    onSet((newValue) => {
        localStorage.setItem(storageKey, JSON.stringify(newValue));
    });
};