import {test} from 'node:test';
import assert from 'node:assert/strict';
import {create_doctor_service} from '../src/services/doctor_service.js';

test('UC13: lịch bác sĩ lọc theo thời gian và dùng tài khoản phiên', async () => {
    const calls=[];
    const service=create_doctor_service({list:async (...args)=>{calls.push(args);return [];}});
    assert.deepEqual(await service.list('42',{tu_ngay:'2027-02-01',den_ngay:'2027-02-07'}),{items:[]});
    assert.deepEqual(await service.list('42'),{items:[]});
    assert.deepEqual(calls,[['42',{tu_ngay:'2027-02-01',den_ngay:'2027-02-07'}],['42',{}]]);
});

test('UC13: từ chối bộ lọc sai trước khi truy vấn', async () => {
    let calls=0;
    const service=create_doctor_service({list:async ()=>{calls++;return [];}});
    for (const filter of [{tu_ngay:'2027-02-30'},{den_ngay:'abc'},{tu_ngay:'2027-02-08',den_ngay:'2027-02-01'},{bac_si_id:'99'}]) {
        await assert.rejects(service.list('42',filter),{status:400});
    }
    assert.equal(calls,0);
});
