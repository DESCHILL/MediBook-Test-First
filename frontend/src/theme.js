export function read_theme(storage) {
    try { return storage.getItem('medibook_theme') === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
}

export function next_theme(theme) {
    return theme === 'dark' ? 'light' : 'dark';
}

export function save_theme(storage, theme) {
    try { storage.setItem('medibook_theme', theme); } catch { /* Lựa chọn vẫn áp dụng trong phiên hiện tại. */ }
}
