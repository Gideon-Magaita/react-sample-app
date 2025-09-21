import React,{useState,useEffect} from 'react'
import {useNavigate,useParams} from 'react-router-dom'
import axios from 'axios'


function OrderDetails(){
    const navigate = useNavigate();

    const Orders = () =>{
        navigate('/orders');
    }

    const {id} = useParams();
    const[orders,setOrders] = useState(null);
    const[error,setError] = useState('');
    const[loading,setLoading] = useState(true);


    useEffect(()=>{
        const fetchData = async () =>{
            try{
             const response = await axios.get(`http://127.0.0.1:8000/show-order/${id}`);
             setOrders(response.data);
            }catch(error){
                console.log("Failed to fetch orders!",error);
                setError("Failed to fetch orders!")
            }finally{
                setLoading(false);
            }
        };
        fetchData();
    },[id])
    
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
              <h1 className="m-0">Order Details</h1>
        
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/">Dashboard</a></li>
                <li className="breadcrumb-item active">Order Details</li>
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
                   <h3>Order Details</h3>
                </div>
                <div className="col-md-6">
                   <button onClick={Orders} className='btn btn-primary float-end'>Go Back</button>
                </div>
               </div>
              </div>
              <div className="card-body">
                <p><strong>Product Name:</strong>{orders.product_data.product_name}</p>
                <p><strong>Quantity:</strong>{orders.quantity}</p>
                <p><strong>Descriptions:</strong>{orders.descriptions}</p>
                <p><strong>Phone Number:</strong>{orders.phone_number}</p>
                <p><strong>Email:</strong>{orders.email}</p>
                <p><strong>Status:</strong>{orders.status}</p>
                <p><strong>Date:</strong>{orders.date}</p>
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
export default OrderDetails;