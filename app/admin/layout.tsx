import './admin.css';
import './admin-custom.css';

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="admin-wrap">{children}</div>;
}
