import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/users/Home';
import Orders from './components/users/Orders';
import OrderDetails from './components/users/OrderDetails';
import UpdateOrder from './components/users/UpdateOrder';
import Products from './components/users/Products'
import CreateOrder from './components/users/CreateOrder';
import Layout from './components/Layout';
import './assets/css/styles.css'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="orders" element={<Orders />} />
          <Route path="create-order" element={<CreateOrder/>}/>
          <Route path="order-details/:id" element={<OrderDetails />} />
          <Route path="update-order/:id" element={<UpdateOrder />} />
          <Route path="products" element={<Products/>}/>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
