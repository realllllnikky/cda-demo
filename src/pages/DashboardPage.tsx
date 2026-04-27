import { useAppSelector } from '../store';

export default function DashboardPage() {
  const user = useAppSelector((state) => state.user);
  const form = useAppSelector((state) => state.form);

  return (
    <div className="page-card">
      <div className="page-title">Bảng điều khiển</div>
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-number">{user.role.toUpperCase()}</div>
          <div>Vai trò người dùng</div>
        </div>
        <div className="summary-card">
          <div className="summary-number">{form.current.department}</div>
          <div>Phòng ban mặc định</div>
        </div>
        <div className="summary-card">
          <div className="summary-number">{form.current.accessType}</div>
          <div>Loại quyền truy cập</div>
        </div>
      </div>
      <p className="page-description">
        Hệ thống quản lý cho phép thay đổi quyền người dùng, điều hướng menu và form có logic
        hiển thị theo từng trường.
      </p>
    </div>
  );
}
