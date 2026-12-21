import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read_theme, next_theme, save_theme } from '../../frontend/src/theme.js';

test('Chế độ mặc định sáng, khôi phục chế độ đã chọn và chuyển đổi hai chiều', () => {
    assert.equal(read_theme({getItem: () => null}), 'light');
    assert.equal(read_theme({getItem: () => 'dark'}), 'dark');
    assert.equal(read_theme({getItem: () => 'invalid'}), 'light');
    assert.equal(next_theme('light'), 'dark');
    assert.equal(next_theme('dark'), 'light');
});

test('Lưu lựa chọn và hoạt động khi trình duyệt chặn lưu trữ', () => {
    let saved;
    save_theme({setItem: (key, value) => { saved = [key, value]; }}, 'dark');
    assert.deepEqual(saved, ['medibook_theme', 'dark']);
    const blocked = {getItem: () => {throw new Error('blocked');}, setItem: () => {throw new Error('blocked');}};
    assert.equal(read_theme(blocked), 'light');
    assert.doesNotThrow(() => save_theme(blocked, 'dark'));
});
