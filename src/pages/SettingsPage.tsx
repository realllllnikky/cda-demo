import { useAppDispatch, useAppSelector } from '../store';
import { setName, setRole } from '../store/userSlice';
import { useMemo } from 'react';

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  const roleLabel = useMemo(() => {
    if (user.role === 'admin') return 'Admin';
    if (user.role === 'manager') return 'Manager';
    return 'Viewer';
  }, [user.role]);

  return (
    <div className="page-card page-settings">
      <div className="page-title">Cài đặt người dùng</div>
      <p className="page-description">
        Thay đổi vai trò và thông tin người dùng để kiểm tra logic quyền đọc/ghi trong biểu mẫu.
      </p>

      <div className="form-grid small-grid">
        <div className="form-group">
          <label htmlFor="userName" className="form-label">
            Tên người dùng
          </label>
          <input
            id="userName"
            className="form-input"
            value={user.name}
            onChange={(event) => dispatch(setName(event.target.value))}
          />
        </div>

        <div className="form-group">
          <label htmlFor="userRole" className="form-label">
            Vai trò hiện tại
          </label>
          <select
            id="userRole"
            className="form-input"
            value={user.role}
            onChange={(event) => dispatch(setRole(event.target.value as 'admin' | 'manager' | 'viewer'))}
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>
      </div>

      <div className="settings-summary">
        <strong>Vai trò đang dùng:</strong> {roleLabel}
      </div>
    </div>
  );
}
