import React,{useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate,Link,useParams} from 'react-router-dom'


function UpdateOrder(){
    const navigate = useNavigate();
    const OrdersPage = () =>{
      navigate('/orders');
    }
    const {id} = useParams();
   const [products, setProducts] = useState([]); // for dropdown list
   const[product,setProduct] = useState('');
   const[quantity,setQuantity] = useState('');
   const[descriptions,setDescriptions] = useState('');
   const[phone_number,setPhone] = useState('');
   const[email,setEmail] = useState('');
   const[error,setError] = useState('');
   const[loading,setLoading] = useState(true);

   // Fetch product list
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/list-product/');
        setProducts(res.data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();
  }, []);

  //Fetch order for updating
  useEffect(()=>{
    const updateData = async () =>{
        try{
        const response = await axios.get(`http://127.0.0.1:8000/show-order/${id}`);
        const{product_id:product,
                quantity,
                descriptions,
                phone_number,
                email}=response.data;

            setProduct(product);
            setQuantity(quantity);
            setDescriptions(descriptions);
            setPhone(phone_number);
            setEmail(email);

        }catch(error){
            console.log("Failed to update order!",error);
            setError("Failed to update order!");

        }finally{
            setLoading(false)
        }
        
    };
    updateData();
  },[id])


  //Submit order
    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      try {
        const response = await axios.put(`http://127.0.0.1:8000/update-order/${id}`, {
          product_id: product,  // Changed from 'product' to 'product_id'
          quantity,
          descriptions,
          phone_number,
          email
        }, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log(response.data);
        navigate('/orders');
      } catch(error) {
        console.log("Failed to update order data", error);
        setError("Failed to create customer order!");
      } 
    };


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
                <li className="breadcrumb-item active">Create Orders</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="row justify-content-center">
           <div className="col-md-6">
            <div className="card">
              <div className="card-header">
               <div className="row">
                <div className="col-md-6">
                   <h3>Create Order</h3>
                </div>
                <div className="col-md-6">
                   <button onClick={OrdersPage} className='btn btn-primary float-end'>Go Back</button>
                </div>
               </div>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                    {/* Product Select */}
                    <div className="form-group">
                      <label htmlFor="product">Product Name:</label>
                      <select
                        className="form-control"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        required
                      >
                        <option value="">-- Select Product --</option>
                        {products.map((prod) => (
                          <option key={prod.id} value={prod.id}>
                            {prod.product_name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity:</label>
                        <input type="number" 
                        className='form-control' 
                        placeholder='Select quantity' 
                        value={quantity}
                        onChange={(e)=>setQuantity(e.target.value)}
                        required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="descriptions">Product Descriptions:</label>
                        <textarea name="descriptions" 
                        className='form-control' 
                        placeholder='Enter order descriptions'
                        value={descriptions}
                        onChange={(e)=>setDescriptions(e.target.value)}
                        required
                        >
                     
                        </textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone_number">Phone Number:</label>
                        <input type="text" 
                        className='form-control' 
                        placeholder='Enter phone number (+255)' 
                        value={phone_number}
                        onChange={(e)=>setPhone(e.target.value)}
                        required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="text" 
                        className='form-control' 
                        placeholder='Enter your email (sample@gmail.com)' 
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                        />
                    </div>
                    <div className="form-group">
                        <button type="submit" className='btn btn-secondary form-control'>Submit</button>
                    </div>
                </form>
                {error &&<div className='alert alert-danger'>{error}</div>}
              </div>
            </div>
            </div>          
          </div>
        </div>
      </section>
    </div>
    );
}
export default UpdateOrder;