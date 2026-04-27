import { type SubmitEvent, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { resetForm, setErrors, submitForm, updateField } from '../store/formSlice';
import RoleAwareField from '../components/RoleAwareField';

function validate(values: any) {
  const errors: Record<string, string> = {};

  if (!values.department) {
    errors.department = 'Phòng ban là bắt buộc.';
  }

  if (!values.accessType) {
    errors.accessType = 'Chọn loại truy cập.';
  }

  if (values.accessType === 'internal' && values.approval && !values.remark) {
    errors.remark = 'Ghi chú cần nhập khi mở nội bộ.';
  }

  if (values.salary) {
    const salaryValue = Number(values.salary);
    if (Number.isNaN(salaryValue) || salaryValue <= 0) {
      errors.salary = 'Lương phải là số lớn hơn 0.';
    }
  }

  return errors;
}

export default function EmployeeFormPage() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form);
  const user = useAppSelector((state) => state.user);

  const isApprovalVisible = form.current.accessType === 'internal';
  const isRemarkVisible = isApprovalVisible && form.current.approval;
  const isManagerNoteVisible = user.role === 'admin';
  const canEditSalary = user.role === 'admin' || user.role === 'manager';

  const isReadOnly = useMemo(
    () => ({
      salary: !canEditSalary,
      managerNote: user.role !== 'admin',
    }),
    [canEditSalary, user.role],
  );

  const handleFieldChange = (field: keyof typeof form.current, value: string | boolean) => {
    dispatch(updateField({ field, value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validate(form.current);
    if (Object.keys(errors).length > 0) {
      dispatch(setErrors(errors));
      return;
    }
    dispatch(setErrors({}));
    dispatch(submitForm());
  };

  return (
    <div className="page-card page-form">
      <div className="page-title">Form quản lý nhân viên</div>
      <p className="page-description">
        Biểu mẫu có các trường ẩn/hiện theo giá trị khác, và quyền đọc/ghi phụ thuộc vào vai trò.
      </p>

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label className="form-label">Phòng ban</label>
          <select
            className="form-input"
            value={form.current.department}
            onChange={(event) => handleFieldChange('department', event.target.value)}
          >
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Tech">Tech</option>
            <option value="Finance">Finance</option>
          </select>
          {form.errors.department ? <div className="error-text">{form.errors.department}</div> : null}
        </div>

        <div className="form-group">
          <label className="form-label">Loại truy cập</label>
          <div className="radio-group">
            {['internal', 'external'].map((type) => (
              <label key={type} className="radio-item">
                <input
                  type="radio"
                  name="accessType"
                  value={type}
                  checked={form.current.accessType === type}
                  onChange={(event) => handleFieldChange('accessType', event.target.value)}
                />
                {type === 'internal' ? 'Nội bộ' : 'Bên ngoài'}
              </label>
            ))}
          </div>
          {form.errors.accessType ? <div className="error-text">{form.errors.accessType}</div> : null}
        </div>

        <RoleAwareField
          label="Số lương"
          id="salary"
          type="number"
          value={form.current.salary}
          placeholder={canEditSalary ? 'Nhập lương' : 'Chỉ xem'}
          readOnly={!canEditSalary}
          disabled={!canEditSalary}
          error={form.errors.salary}
          help={canEditSalary ? 'Chỉ admin và manager có thể cập nhật.' : 'Bạn không có quyền chỉnh sửa.'}
          onChange={(value) => handleFieldChange('salary', value)}
        />

        <RoleAwareField
          label="Ghi chú quản lý"
          id="managerNote"
          type="textarea"
          value={form.current.managerNote}
          placeholder="Chỉ admin có thể sửa"
          readOnly={isReadOnly.managerNote}
          disabled={isReadOnly.managerNote}
          visible={isManagerNoteVisible}
          help="Trường chỉ hiển thị với admin."
          onChange={(value) => handleFieldChange('managerNote', value)}
        />

        <RoleAwareField
          label="Mở nội bộ"
          id="approval"
          type="checkbox"
          value={form.current.approval}
          placeholder="Đồng ý mở mã nội bộ"
          visible={isApprovalVisible}
          onChange={(value) => handleFieldChange('approval', value)}
        />

        <RoleAwareField
          label="Ghi chú nội bộ"
          id="remark"
          type="textarea"
          value={form.current.remark}
          placeholder="Nhập lý do/ghi chú"
          visible={isRemarkVisible}
          error={form.errors.remark}
          onChange={(value) => handleFieldChange('remark', value)}
        />

        <div className="form-actions full-width">
          <button type="submit" className="button button-primary">
            Gửi biểu mẫu
          </button>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => dispatch(resetForm())}
          >
            Đặt lại mẫu
          </button>
        </div>
      </form>

      {form.submitted ? (
        <div className="submission-box">
          <h3>Kết quả gửi</h3>
          <pre>{JSON.stringify(form.current, null, 2)}</pre>
        </div>
      ) : null}
    </div>
  );
}
