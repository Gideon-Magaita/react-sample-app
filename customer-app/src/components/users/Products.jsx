import React,{useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate,Link} from 'react-router-dom'
//datatable
import $ from 'jquery';
import 'datatables.net-bs4';
import 'datatables.net-responsive-bs4';



function Products(){
    const navigate = useNavigate();
    const placeOrder = () =>{
      navigate('/create-order');
    }
    const ViewOrders = () =>{
        navigate('/orders');
    }

    const[products,setProducts] = useState([]);
    const[error,setError] = useState('');
    const[loading,setLoading] = useState(true);

    useEffect(()=>{
      const listProducts = async () =>{
       try{
         const response = await axios.get('http://127.0.0.1:8000/list-product/');
         console.log(response.data);
         setProducts(response.data);
       }catch(error){
         console.error("Failed to fetch products list",error);
         setError("Failed to fetch products list")
       }finally{
        setLoading(false);
       }
      }
      listProducts();
    },[]);


    useEffect(() => {
        if (!loading && products.length > 0) {
          setTimeout(() => {
            $('#mytable').DataTable();  // Initialize after DOM update
          }, 100);  // Delay to ensure DOM is rendered
        }
      }, [loading, products]);


    if(loading){
      return<div><p className='text text-center'>Loading....</p></div>
    }

    return(
        <div className="content">
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">Products</h1>
        
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/">Dashboard</a></li>
                <li className="breadcrumb-item active">Products</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="row justify-content-center">
           <div className="col-md-8">
            <div className="card">
              <div className="card-header">
               <div className="row">
                <div className="col-md-6">
                   <h3>Products List</h3>
                </div>
                <div className="col-md-6">
                   <button onClick={ViewOrders} className='btn btn-primary float-end'>View Orders</button>
                </div>
               </div>
              </div>
              <div className="card-body">
                <table id="mytable" className="table table-bordered table-striped table-responsive nowrap" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Quantity</th>
                      <th>Descriptions</th>
                      <th>Price</th>
                      <th>Image</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((item) => (
                      <tr key={item.id}>
                        <td>{item.product_name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.descriptions}</td>
                        <td>{item.price}</td>
                        <td>
                            <img src={item.image} alt="image" width='150px' />
                        </td>
                        <td>
                        <span className={`badge ${item.status === 'Used' ? 'badge-warning' : 'badge-success'}`}>
                          {item.status}
                        </span>
                        </td>
                        <td>{item.date}</td>
                        <td className='btn d-flex'>
                          <button className='btn btn-secondary'>View</button>
                          <button onClick={placeOrder} className='btn btn-success float-end'>Place Order</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {error && <div className='text text-danger'>{error}</div>}
              </div>
            </div>
            </div>          
          </div>
        </div>
      </section>
    </div>
    );
}
export default Products;