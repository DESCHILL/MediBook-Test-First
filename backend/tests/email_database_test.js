import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID as random_uuid} from 'node:crypto';
import {create_database} from '../src/config/database.js';
import {read_environment} from '../src/config/environment.js';
import {create_email_repository} from '../src/repositories/email_repository.js';

test('SQL email: chỉ một worker nhận thư đặt lịch và retry dùng đúng lease', {skip:process.env.RUN_DATABASE_TESTS!=='true'}, async () => {
    const database=create_database(read_environment()), email=`email_${random_uuid()}@example.test`;
    let pool;
    try {
        pool=await database.get_pool();
        const account=(await pool.request().input('email',email).query("INSERT dbo.TaiKhoan(email,ho_ten,mat_khau_hash,vai_tro) OUTPUT CONVERT(varchar(20),inserted.tai_khoan_id) id VALUES(@email,N'Kiểm thử','fixture','BENH_NHAN');")).recordset[0];
        await pool.request().input('id',account.id).query("INSERT dbo.HangDoiEmail(tai_khoan_id,loai,du_lieu,thu_lai_luc) VALUES(@id,'BOOKING',N'{}',DATEADD(SECOND,-2,SYSUTCDATETIME()));");
        const repo=create_email_repository(database);
        const claims=await Promise.all([repo.claim(account.id),repo.claim(account.id)]);
        assert.equal(claims.filter(Boolean).length,1);
        const claimed=claims.find(Boolean);
        await repo.finish({...claimed,ma_khoa:random_uuid()});
        assert.equal((await pool.request().input('id',claimed.email_id).query('SELECT trang_thai FROM dbo.HangDoiEmail WHERE email_id=@id;')).recordset[0].trang_thai,'SENDING');
        await repo.finish(claimed,'EAUTH');
        const failed=(await pool.request().input('id',claimed.email_id).query('SELECT trang_thai,du_lieu,ma_loi FROM dbo.HangDoiEmail WHERE email_id=@id;')).recordset[0];
        assert.equal(failed.trang_thai,'PENDING');
        assert.equal(failed.ma_loi,'EAUTH');
        assert.ok(failed.du_lieu);
        await pool.request().input('id',claimed.email_id).query('UPDATE dbo.HangDoiEmail SET thu_lai_luc=DATEADD(SECOND,-2,SYSUTCDATETIME()) WHERE email_id=@id;');
        const retry=await repo.claim(account.id);
        await repo.finish(retry);
        assert.equal((await pool.request().input('id',claimed.email_id).query('SELECT du_lieu FROM dbo.HangDoiEmail WHERE email_id=@id;')).recordset[0].du_lieu,null);
    } finally {
        if(pool)await pool.request().input('email',email).query('DELETE dbo.TaiKhoan WHERE email=@email;');
        await database.close_pool();
    }
});
