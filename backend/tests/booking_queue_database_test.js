import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID as random_uuid} from 'node:crypto';
import {create_database} from '../src/config/database.js';
import {read_environment} from '../src/config/environment.js';
import {create_email_repository} from '../src/repositories/email_repository.js';

test('Hàng đợi chỉ gửi BOOKING và giữ nguyên thư xác minh cũ', {skip:process.env.RUN_DATABASE_TESTS!=='true'}, async () => {
    const database=create_database(read_environment()), key=random_uuid(), email=`queue_${key}@example.test`;
    let pool;
    try {
        pool=await database.get_pool();
        const account=(await pool.request().input('email',email).query("INSERT dbo.TaiKhoan(email,ho_ten,mat_khau_hash,vai_tro) OUTPUT CONVERT(varchar(20),inserted.tai_khoan_id) id VALUES(@email,N'Kiểm thử','fixture','BENH_NHAN');")).recordset[0];
        await pool.request().input('id',account.id).input('token',key.replaceAll('-','').repeat(2)).query(`
            INSERT dbo.XacMinhEmail(token_hash,tai_khoan_id,muc_dich,het_han_luc) VALUES(@token,@id,'VERIFY',DATEADD(HOUR,1,SYSUTCDATETIME()));
            INSERT dbo.HangDoiEmail(tai_khoan_id,loai,du_lieu,thu_lai_luc) VALUES(@id,'VERIFY',N'{}',DATEADD(SECOND,-2,SYSUTCDATETIME())),(@id,'BOOKING',N'{}',DATEADD(SECOND,-2,SYSUTCDATETIME()));`);
        const repository=create_email_repository(database);
        const claimed=await repository.claim(account.id);
        assert.equal(claimed.loai,'BOOKING');
        await repository.finish(claimed);
        const remaining=(await pool.request().input('id',account.id).query("SELECT loai,trang_thai FROM dbo.HangDoiEmail WHERE tai_khoan_id=@id AND loai='VERIFY';")).recordset[0];
        assert.deepEqual(remaining,{loai:'VERIFY',trang_thai:'PENDING'});
        assert.equal(await repository.claim(account.id),undefined);
    } finally {
        if(pool)await pool.request().input('email',email).query('DELETE dbo.TaiKhoan WHERE email=@email;');
        await database.close_pool();
    }
});
