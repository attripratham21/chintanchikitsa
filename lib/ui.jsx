export const Lead = ({ t }) => { const i = t.indexOf(":"); return i > 0 && i < 40 ? <><b>{t.slice(0, i + 1)}</b>{t.slice(i + 1)}</> : t; };
