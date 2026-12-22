import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID as random_uuid} from 'node:crypto';
import sql from 'mssql/msnodesqlv8.js';
import {create_database} from '../src/config/database.js';
import {read_environment} from '../src/config/environment.js';
import {create_doctor_repository} from '../src/repositories/doctor_repository.js';

test('UC27: hoàn tất chờ khóa khung giờ để không chốt trong khi đang lưu kết quả', {skip:process.env.RUN_DATABASE_TESTS!=='true'}, async () => {
    const database=create_database(read_environment()), key=random_uuid();
    let pool, transaction, completion;
    try {
        pool=await database.get_pool();
        const fixture=(await pool.request().input('key',key).query(`
            INSERT dbo.ChuyenKhoa(ten_chuyen_khoa) VALUES(N'Khóa kết quả '+@key);
            DECLARE @specialty bigint=SCOPE_IDENTITY();
            INSERT dbo.TaiKhoan(email,ho_ten,mat_khau_hash,vai_tro) VALUES(@key+'d@example.test',N'Bác sĩ','fixture','BAC_SI');
            DECLARE @doctor_account bigint=SCOPE_IDENTITY();
            INSERT dbo.BacSi(tai_khoan_id,chuyen_khoa_id,phi_kham) VALUES(@doctor_account,@specialty,0);
            DECLARE @doctor bigint=SCOPE_IDENTITY();
            INSERT dbo.LichLamViec(bac_si_id,thu_trong_tuan,gio_bat_dau,gio_ket_thuc) VALUES(@doctor,2,'08:00','09:00');
            DECLARE @schedule bigint=SCOPE_IDENTITY(),@start datetime2(0)=DATEADD(day,2,SYSUTCDATETIME());
            INSERT dbo.KhungGioKham(lich_lam_viec_id,bac_si_id,bat_dau_luc,ket_thuc_luc) VALUES(@schedule,@doctor,@start,DATEADD(minute,30,@start));
            DECLARE @slot bigint=SCOPE_IDENTITY();
            INSERT dbo.TaiKhoan(email,ho_ten,mat_khau_hash,vai_tro) VALUES(@key+'p@example.test',N'Bệnh nhân','fixture','BENH_NHAN');
            DECLARE @patient bigint=SCOPE_IDENTITY();
            INSERT dbo.BenhNhan(tai_khoan_id) VALUES(@patient);
            DECLARE @patient_id bigint=SCOPE_IDENTITY();
            INSERT dbo.LichHen(benh_nhan_id,khung_gio_id,trang_thai) VALUES(@patient_id,@slot,N'Đã check in');
            DECLARE @appointment bigint=SCOPE_IDENTITY();
            INSERT dbo.KetQuaKham(lich_hen_id,noi_dung) VALUES(@appointment,N'Bản nháp');
            SELECT CONVERT(varchar(20),@slot) slot_id,CONVERT(varchar(20),@doctor_account) account_id,CONVERT(varchar(20),@appointment) appointment_id;
        `)).recordset[0];
        transaction=new sql.Transaction(pool);
        await transaction.begin();
        await new sql.Request(transaction).input('slot',fixture.slot_id).query('SELECT khung_gio_id FROM dbo.KhungGioKham WITH(UPDLOCK,HOLDLOCK) WHERE khung_gio_id=@slot;');
        completion=create_doctor_repository(database).mark_completed(fixture.account_id,fixture.appointment_id).then(()=>({done:true}),error=>({done:true,error}));
        const early=await Promise.race([completion,new Promise(resolve=>setTimeout(()=>resolve({done:false}),300))]);
        assert.equal(early.done,false,'Hoàn tất phải chờ thao tác lưu đang giữ khóa');
        await transaction.commit();transaction=null;
        const result=await completion;completion=null;
        if(result.error)throw result.error;
        const row=(await pool.request().input('id',fixture.appointment_id).query('SELECT trang_thai FROM dbo.LichHen WHERE lich_hen_id=@id;')).recordset[0];
        assert.equal(row.trang_thai,'Đã khám');
    } finally {
        if(transaction)await transaction.rollback();
        if(completion)await completion;
        if(pool)await pool.request().input('key',key).query(`
            DELETE q FROM dbo.KetQuaKham q JOIN dbo.LichHen h ON h.lich_hen_id=q.lich_hen_id JOIN dbo.KhungGioKham k ON k.khung_gio_id=h.khung_gio_id JOIN dbo.BacSi b ON b.bac_si_id=k.bac_si_id JOIN dbo.TaiKhoan a ON a.tai_khoan_id=b.tai_khoan_id WHERE a.email=@key+'d@example.test';
            DELETE h FROM dbo.LichHen h JOIN dbo.KhungGioKham k ON k.khung_gio_id=h.khung_gio_id JOIN dbo.BacSi b ON b.bac_si_id=k.bac_si_id JOIN dbo.TaiKhoan a ON a.tai_khoan_id=b.tai_khoan_id WHERE a.email=@key+'d@example.test';
            DELETE k FROM dbo.KhungGioKham k JOIN dbo.BacSi b ON b.bac_si_id=k.bac_si_id JOIN dbo.TaiKhoan a ON a.tai_khoan_id=b.tai_khoan_id WHERE a.email=@key+'d@example.test';
            DELETE l FROM dbo.LichLamViec l JOIN dbo.BacSi b ON b.bac_si_id=l.bac_si_id JOIN dbo.TaiKhoan a ON a.tai_khoan_id=b.tai_khoan_id WHERE a.email=@key+'d@example.test';
            DELETE b FROM dbo.BacSi b JOIN dbo.TaiKhoan a ON a.tai_khoan_id=b.tai_khoan_id WHERE a.email=@key+'d@example.test';
            DELETE p FROM dbo.BenhNhan p JOIN dbo.TaiKhoan a ON a.tai_khoan_id=p.tai_khoan_id WHERE a.email=@key+'p@example.test';
            DELETE dbo.TaiKhoan WHERE email IN(@key+'d@example.test',@key+'p@example.test');
            DELETE dbo.ChuyenKhoa WHERE ten_chuyen_khoa=N'Khóa kết quả '+@key;`);
        await database.close_pool();
    }
});
