import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const user = "Gideon Magaita"; // Replace with actual logic
  const [counts, setCounts] = useState({ orders: 0, products: 0, pending: 0 });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          axios.get('http://127.0.0.1:8000/'),
          axios.get('http://127.0.0.1:8000/list-product/')
        ]);

        const totalOrders = ordersRes.data.length;
        const totalProducts = productsRes.data.length;
        const pendingOrders = ordersRes.data.filter(order => order.status === 'Pending').length;

        setCounts({
          orders: totalOrders,
          products: totalProducts,
          pending: pendingOrders
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="content">
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">Dashboard</h1>
              <p className="text text-success">Welcome, {user}</p>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item active">Dashboard</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section className="content">
        <div className="container-fluid">
          <div className="row">
            {/* Orders */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="info-box">
                <span className="info-box-icon bg-info elevation-1"><i className="fas fa-cog"></i></span>
                <div className="info-box-content">
                  <span className="info-box-text">Orders</span>
                  <span className="info-box-number"><strong>{counts.orders}</strong></span>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="info-box mb-3">
                <span className="info-box-icon bg-danger elevation-1"><i className="fas fa-box"></i></span>
                <div className="info-box-content">
                  <span className="info-box-text">Products</span>
                  <span className="info-box-number"><strong>{counts.products}</strong></span>
                </div>
              </div>
            </div>

            {/* Pending Orders */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="info-box mb-3">
                <span className="info-box-icon bg-warning elevation-1"><i className="fas fa-clock"></i></span>
                <div className="info-box-content">
                  <span className="info-box-text">Pending Orders</span>
                  <span className="info-box-number"><strong>{counts.pending}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
