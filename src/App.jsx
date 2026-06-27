/*
import './App.css'
import One from './One'

function App() {
  
  return (
        
      <>
      <h1>
      <One kite={[" HTML" , " CSS "]} />
      </h1>
      </>
    
  )
} 
export default App  
2.........
import './App.css'
 function App() {
  let count=0;
  function c(){
    count++;
    console.log(count);
    return count;
  }
  return (
    <>
    <button onClick={c}>Click</button>
    </>
  )
}
export default App  
3..........
import './App.css'
import { useState } from 'react';
 function App(){
  const [theme,settheme]=useState("light")
  function c(){
    if(theme==="light"){
      settheme("dark");
    } else {
      settheme("light");
    }
  }
  return(
    <>
    {theme};
    <button onClick={c}>
     click</button>
  </>
  )
  }
 export default App 
 4.......... 
 import './App.css'
 function App(){
 
 function sub(e){
  e.preventDefault();
  alert("form submitted");

 }
 return(
  <>
  <form onSubmit={sub}>
    <input type="text"/>
    <button>Submit</button>
    </form></>
 )
}
export default App  
home task...............................................

import { useState } from "react";

function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    city: "",
    course: ""
  });

  const [data, setData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setData(form);

    setForm({
      name: "",
      email: "",
      age: "",
      phone: "",
      city: "",
      course: ""
    });
  };

  return (
    <div>
      <h2>Student Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        /><br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        /><br /><br />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        /><br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        /><br /><br />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        /><br /><br />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      {data && (
        <div>
          <h3>Submitted Details</h3>
          <p>Name: {data.name}</p>
          <p>Email: {data.email}</p>
          <p>Age: {data.age}</p>
          <p>Phone: {data.phone}</p>
          <p>City: {data.city}</p>
          <p>Course: {data.course}</p>
        </div>
      )}
    </div>
  );
}

export default StudentForm;   
5.............................................................................
import { useState } from "react";
function App(){
  const [show,setShow]=useState(false);
  return (
    <>
    <input type={show?"text":"password"}/>
    <button onClick={
      ()=>{setShow(!show)}
    }>{show?"Hide":"show"}</button>
    </>
  )
}
export default App   
6.............
 function App(){
  const s=["kite","call","lol"]
  return(
    <>{

      s.map((i,index)=>{
        <h2 key={index}>{index}-{i}</h2>
      }
      )
    }
    </>
  
}
export default App
7........................................................ */
import Header from "./Header";
import Footer from "./Footer";
import "./Product.css";
function App() {
  const products = [
    {
      id: 101,
      name: "Laptop",
      description: "Dell Inspiron i5",
      price: 55000,
    },
    {
      id: 102,
      name: "Mobile",
      description: "Samsung Galaxy",
      price: 25000,
    },
    {
      id: 103,
      name: "Headphones",
      description: "Wireless Bluetooth",
      price: 3000,
    },
    {
      id: 104,
      name: "Smart Watch",
      description: "Fitness Tracker",
      price: 5000,
    },
    {
      id: 104,
      name: "Laptop",
      description: "hp laptop",
      price: 55000,
    },
    {
      id: 105,
      name: "telivision",
      description: "samsung",
      price: 65000,
    },
    {
      id: 106,
      name: "Refrigrator",
      description: "LG",
      price: 95000,
    },
    {
      id: 107,
      name: "Mobile",
      description: "oneplus",
      price: 55000,
    },
    {
      id: 108,
      name: "Mobile",
      description: "realme",
      price: 35000,
    },
    {
      id: 109,
      name: "Mobile",
      description: "Redmi",
      price: 65000,
    },
    {
      id: 110,
      name: "Mobile",
      description: "iphone 15",
      price: 65000,
    },



  ];

  return (
    <>
      <Header />

      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <h2>{product.name}</h2>
            <p><b>Product ID:</b> {product.id}</p>
            <p><b>Description:</b> {product.description}</p>
            <p><b>Price:</b> ₹{product.price}</p>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
}

export default App;