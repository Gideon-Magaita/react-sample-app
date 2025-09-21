import React,{useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate,Link} from 'react-router-dom'
//datatable
import $ from 'jquery';
import 'datatables.net-bs4';
import 'datatables.net-responsive-bs4';



function Orders(){
    const navigate = useNavigate();
    const placeOrder = () =>{
      navigate('/create-order');
    }

    const[order,setOrder] = useState([]);
    const[error,setError] = useState('');
    const[loading,setLoading] = useState(true);

    useEffect(()=>{
      const listOrders = async () =>{
       try{
         const response = await axios.get('http://127.0.0.1:8000/');
         console.log(response.data);
         setOrder(response.data);
       }catch(error){
         console.error("Failed to fetch orders list",error);
         setError("Failed to fetch orders list")
       }finally{
        setLoading(false);
       }
      }
      listOrders();
    },[]);

   //Datatable initialization
    useEffect(() => {
        if (!loading && order.length > 0) {
          setTimeout(() => {
            $('#mytable').DataTable();  // Initialize after DOM update
          }, 100);  // Delay to ensure DOM is rendered
        }
      }, [loading, order]);

  //Delete orders
  const deleteOrders = async (id) =>{
    const isConfirmed = window.confirm("Are you sure deleting this data?");
    if (!isConfirmed) return;
    try{
      await axios.delete(`http://127.0.0.1:8000/delete-order/${id}`);
      setOrder(order.filter(o=>o.id !==id));
    }catch(error){
      console.error("Failed to delete order!");
      setError("Failed to delete order!");
    }

  };
  

  //Loading 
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
              <h1 className="m-0">Orders</h1>
        
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/">Dashboard</a></li>
                <li className="breadcrumb-item active">Orders List</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="row justify-content-center">
           <div className="col-md-10">
            <div className="card">
              <div className="card-header">
               <div className="row">
                <div className="col-md-6">
                   <h3>Order List</h3>
                </div>
                <div className="col-md-6">
                   <button onClick={placeOrder} className='btn btn-primary float-end'>Place Order</button>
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
                      <th>Phone Number</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.map((item) => (
                      <tr key={item.id}>
                        <td>{item.product_data.product_name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.descriptions}</td>
                        <td>{item.phone_number}</td>
                        <td>{item.email}</td>
                        <td>
                        <span className={`badge ${item.status === 'Pending' ? 'badge-warning' : 'badge-success'}`}>
                          {item.status}
                        </span>
                        </td>
                        <td>{item.date}</td>
                        <td className='btn d-flex'>
                          <button onClick={()=>navigate(`/update-order/${item.id}`)} className='btn btn-success'>Update</button>
                          <button onClick={()=>deleteOrders(item.id)} className='btn btn-danger'>Delete</button>
                          <button onClick={()=>navigate(`/order-details/${item.id}`)} className='btn btn-secondary'>View</button>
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
export default Orders;