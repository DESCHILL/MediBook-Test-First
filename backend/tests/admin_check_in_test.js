import test from 'node:test';
import assert from 'node:assert/strict';
import { create_admin_service } from '../src/services/admin_service.js';

test('ADM01: check in chuyển đúng mã lịch, từ chối lặp nếu trạng thái đã đổi', async () => {
    let saved;
    const service = create_admin_service({check_in: async (account, id) => {
        if (saved) throw Object.assign(new Error(), {number: 51008});
        saved = {account, id};
    }});
    await service.check_in('14','32');
    assert.deepEqual(saved, {account:'14', id:'32'});
    await assert.rejects(service.check_in('14','32'), {status:409});
});

import { create_admin_repository } from '../src/repositories/admin_repository.js';

test('ADM01: repository cung cấp thao tác check in cho service', () => {
    assert.equal(typeof create_admin_repository({}).check_in, 'function');
});
