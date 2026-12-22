import {test} from 'node:test';
import assert from 'node:assert/strict';
import {create_admin_service} from '../src/services/admin_service.js';

test('UC21: Admin lọc lịch theo ngày và không bắt buộc bộ lọc', async () => {
    const calls=[];
    const service=create_admin_service({appointments:async (filter)=>{calls.push(filter);return [];}});
    assert.deepEqual(await service.appointments({tu_ngay:'2027-02-01',den_ngay:'2027-02-28'}),{items:[]});
    assert.deepEqual(await service.appointments(),{items:[]});
    assert.deepEqual(calls,[{tu_ngay:'2027-02-01',den_ngay:'2027-02-28'},{}]);
});

test('UC21: từ chối khoảng thời gian không hợp lệ trước khi truy vấn', async () => {
    let calls=0;
    const service=create_admin_service({appointments:async ()=>{calls++;return [];}});
    for (const filter of [{tu_ngay:'2027-02-30'}, {den_ngay:'abc'}, {tu_ngay:'2027-02-05',den_ngay:'2027-02-01'}, {tu_ngay:'2027-01-01',unknown:'1'}]) {
        await assert.rejects(service.appointments(filter),{status:400});
    }
    assert.equal(calls,0);
});
