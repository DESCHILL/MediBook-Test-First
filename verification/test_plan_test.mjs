import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cases = JSON.parse(readFileSync(new URL('./test_cases.json', import.meta.url)));
test('Đặc tả có mã duy nhất, đủ tám đợt, vai trò, điều kiện, bước thử và kết quả', () => {
    assert.equal(new Set(cases.map(item => item.id)).size, cases.length);
    assert.deepEqual([...new Set(cases.map(item => item.dot))].sort(), [1, 2, 3, 4, 5, 6, 7, 8]);
    for (const item of cases) {
        for (const key of ['id', 'vai_tro', 'dieu_kien', 'thao_tac', 'ky_vong']) {
            assert.ok(item[key]?.trim(), `${item.id} thiếu ${key}`);
        }
    }
});
