import {auth_error} from './auth_service.js';
export function parse_resource_id(value) {
    if(typeof value!=='string'||!/^[1-9]\d{0,18}$/.test(value)||BigInt(value)>9223372036854775807n)
        throw auth_error(400,'INVALID_ID','Mã dữ liệu không hợp lệ.');
    return value;
}


export function parse_date_filter(filter = {}) {
    if (!filter || typeof filter !== 'object' || Array.isArray(filter) || Object.keys(filter).some(key => !['tu_ngay','den_ngay'].includes(key))) {
        throw auth_error(400, 'INVALID_DATE_FILTER', 'Bộ lọc lịch hẹn không hợp lệ.');
    }
    for (const day of [filter.tu_ngay, filter.den_ngay]) {
        if (day !== undefined && (typeof day !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day)) || new Date(day).toISOString().slice(0,10) !== day)) {
            throw auth_error(400, 'INVALID_DATE_FILTER', 'Ngày lọc lịch hẹn không hợp lệ.');
        }
    }
    if (filter.tu_ngay && filter.den_ngay && filter.tu_ngay > filter.den_ngay) {
        throw auth_error(400, 'INVALID_DATE_FILTER', 'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    }
    return filter;
}
