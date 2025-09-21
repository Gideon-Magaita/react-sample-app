import { Link, useLocation } from 'react-router-dom';


export default function Sidebar() {
  const location = useLocation();
  const SidebarDivider = () => (
  <hr style={{
    width: '100%',
    border: 'none',
    height: '2px',
    backgroundColor: '#ffff',
    margin: '0.5rem 0',
    padding:'0px'
  }} />
   );


  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      <a href="/" className="brand-link">
        <span className="brand-text">ONLINE ORDERING</span>
      </a>
      <div className="sidebar p-0">
        <nav className="mt-2">
          <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                <i className="nav-icon fas fa-tachometer-alt"></i>
                <p>Dashboard</p>
              </Link>
            </li>
            <SidebarDivider/>

            <li className="nav-item">
              <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}>
                <i className="nav-icon fas fa-copy"></i>
                <p>Products</p>
              </Link>
            </li>
            <SidebarDivider/>

            <li className="nav-item">
              <Link to="/orders" className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}>
                <i className="nav-icon fas fa-copy"></i>
                <p>Orders</p>
              </Link>
            </li>
            <SidebarDivider/>

            <li className="nav-item">
              <a href="/order-details" className={`nav-link ${location.pathname === '/order-details' ? 'active' : ''}`}>
               <i className="nav-icon fas fa-copy"></i>
                <p>Order Details</p>
              </a>
            </li>
            <SidebarDivider/>

            <li className="nav-item">
              <a href="" className={`nav-link ${location.pathname === '' ? 'active' : ''}`}>
                <i className="nav-icon fas fa-lock"></i>
                <p>Logout</p>
              </a>
            </li>
            <SidebarDivider/>
          </ul>
        </nav>
      </div>
    </aside>
  );
}
