import { useAppDispatch, useAppSelector } from '../store';
import { resetForm } from '../store/formSlice';

export default function ReportsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const form = useAppSelector((state) => state.form);

  return (
    <div className="page-card">
      <div className="page-title">Báo cáo và theo dõi</div>
      <p className="page-description">
        Trang tổng hợp thể hiện trạng thái biểu mẫu và vai trò hiện tại của người dùng.
      </p>

      <div className="report-grid">
        <div className="report-card">
          <strong>Vai trò</strong>
          <span>{user.role}</span>
        </div>
        <div className="report-card">
          <strong>Phòng ban</strong>
          <span>{form.current.department}</span>
        </div>
        <div className="report-card">
          <strong>Loại truy cập</strong>
          <span>{form.current.accessType}</span>
        </div>
        <div className="report-card">
          <strong>Lương</strong>
          <span>{form.current.salary || 'Chưa có'}</span>
        </div>
      </div>

      <div className="report-actions">
        <button className="button button-primary" onClick={() => dispatch(resetForm())}>
          Đặt lại biểu mẫu
        </button>
      </div>
    </div>
  );
}
