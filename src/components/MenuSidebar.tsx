import { NavLink } from 'react-router-dom';
import './MenuSidebar.css';

const menuSections = [
  {
    title: 'QUẢN LÝ',
    items: [
      { label: 'Dashboard', path: '/' },
      { label: 'Báo cáo', path: '/hr/reports' },
    ],
  },
  {
    title: 'NHÂN SỰ',
    items: [
      { label: 'Form nhân viên', path: '/hr/employee' },
    ],
  },
  {
    title: 'HỆ THỐNG',
    items: [
      { label: 'Cài đặt', path: '/system/settings' },
    ],
  },
];

export default function MenuSidebar() {
  return (
    <aside className="menu-sidebar">
      <div className="brand-block">
        <strong>Admin Portal</strong>
        <span>Quản lý nội bộ</span>
      </div>

      {menuSections.map((section) => (
        <div className="menu-section" key={section.title}>
          <div className="section-title">{section.title}</div>
          <div className="section-items">
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'menu-link active' : 'menu-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
}
