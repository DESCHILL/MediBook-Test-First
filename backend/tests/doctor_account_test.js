import {test} from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcrypt';
import {create_admin_service} from '../src/services/admin_service.js';

test('Admin tạo bác sĩ bằng mật khẩu, lưu hash và không yêu cầu kích hoạt email', async () => {
    let saved;
    const service = create_admin_service({create_doctor: async (data) => {saved = data; return {bac_si_id:'1'};}});
    const result = await service.create_doctor({ho_ten:'Bác sĩ thử', email:'doctor@example.test', chuyen_khoa_id:'1', phi_kham:100, mat_khau:'TestPassword123!'});
    assert.equal(result.bac_si_id, '1');
    assert.equal(await bcrypt.compare('TestPassword123!', saved.mat_khau_hash), true);
    assert.equal(saved.mat_khau, undefined);
    assert.equal(saved.verification, undefined);
});

test('Mật khẩu bác sĩ không hợp lệ bị từ chối trước khi ghi', async () => {
    let called = false;
    const service = create_admin_service({create_doctor: async () => {called = true;}});
    for (const mat_khau of ['short', 'a'.repeat(73), 'abcdefgh\0']) {
        await assert.rejects(service.create_doctor({ho_ten:'Bác sĩ thử', email:'doctor@example.test', chuyen_khoa_id:'1', phi_kham:100, mat_khau}), {status:400});
    }
    assert.equal(called, false);
});


test('UC19: Admin không thể tạo bác sĩ nếu thiếu mật khẩu', async () => {
    let called = false;
    const service = create_admin_service({create_doctor: async () => {called = true;}});
    await assert.rejects(service.create_doctor({ho_ten:'Bác sĩ thử', email:'doctor@example.test', chuyen_khoa_id:'1', phi_kham:100}), {status:400});
    assert.equal(called, false);
});
