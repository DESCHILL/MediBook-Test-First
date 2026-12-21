import test from 'node:test';
import assert from 'node:assert/strict';
import { create_schedule_service } from '../src/services/schedule_service.js';

test('SCH01: tạo lịch ngày theo bước 30 phút và chặn giờ lệch trước khi ghi', async () => {
    const saved = [];
    const service = create_schedule_service({create_day: async (id, input) => saved.push({id, ...input})});
    const body = {ngay: '2027-02-01', gio_bat_dau: '08:00', gio_ket_thuc: '09:00'};
    await service.create('12', body);
    await assert.rejects(service.create('12', {...body, gio_bat_dau: '08:15'}), {status: 400});
    assert.deepEqual(saved, [{id: '12', ...body}]);
});
