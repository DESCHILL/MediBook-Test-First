import test from 'node:test';
import assert from 'node:assert/strict';
import { create_doctor_service } from '../src/services/doctor_service.js';

test('DOC01: lưu và sửa nội dung trước khi yêu cầu hoàn tất riêng', async () => {
    const calls = [];
    const service = create_doctor_service({
        save_result: async (...args) => calls.push(['save', ...args]),
        mark_completed: async (...args) => calls.push(['complete', ...args]),
    });
    await service.save_result('12', '35', {noi_dung: ' Bản đầu '});
    await service.save_result('12', '35', {noi_dung: 'Bản sửa'});
    await service.mark_completed('12', '35');
    assert.deepEqual(calls, [['save','12','35','Bản đầu'], ['save','12','35','Bản sửa'], ['complete','12','35']]);
});

test('DOC02: từ chối cập nhật nếu lịch sai trạng thái', async () => {
    const service = create_doctor_service({save_result: async () => {throw Object.assign(new Error(), {number:51006});}});
    await assert.rejects(service.save_result('12','35',{noi_dung:'Bản sửa'}), {status:409});
});
