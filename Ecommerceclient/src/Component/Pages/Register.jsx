import React, { useEffect } from "react";
import "./Pages.css";
import { useState } from "react";
import API from "../../Api";
export default function Register() {
  const [rdata, setrdata] = useState({
    fname: "",
    mail: "",
    phno: "",
    ppass: "",
    cpass: ""
  });
  const [err,seterr]=useState()
const handleChange=(Rdata)=>{
  setrdata({...rdata,[Rdata.target.name]:Rdata.target.value})
  seterr("")
}
  const handleSubmit = async (Rdata) => {
    Rdata.preventDefault();

    if(!rdata.fname || !rdata.mail || !rdata.phno || !rdata.ppass || !rdata.cpass){
      // alert("Please Fill The form")
      seterr("Please Fill The form")
    }
    else if(rdata.ppass!=rdata.cpass){
      alert("Passoword dosen't match")
    }
    else{
      alert("Registered Successfully....")
      console.log(rdata)
      setrdata({fname: "", mail: "",  phno: "", ppass: "", cpass: ""})
    }
    try{
        await API.post('/registerdata/',rdata)
        alert("Data saved in DB & BE")
    }
    catch(error){
      console.error(error,"data not sent to db & BE")
      alert("Data not send BE & DB")
    }
  }
const [UserData,setUserdata]=useState([])
const getuserData=async()=>{
  try{
    const userDatas=await API.get('/userdatas/')
    console.log(userDatas.data)
    setUserdata(userDatas.data)
  }
  catch(e){
    console.error(e,"Data Not Loading from BE")
  }
}
useEffect(()=>{
  getuserData()
},[])
  return (
    <>
      <section className="regsection">
        <div className="regform">
          <h2>Register Form Employee</h2>
          <form  onSubmit={handleSubmit}>
            <div className="inputs">
              <label htmlFor="rname">Full Name</label>
              <div>
                <input type="text" name="fname" placeholder="Enter your name" 
                onChange={handleChange} value={rdata.fname}/>
                {err && <p>{err}</p>}
              </div>
            </div>
            <div className="inputs">
              <label htmlFor="rname">Email</label>
              <div>
                <input
                  type="email"
                  name="mail"
                  placeholder="Enter your mail"
                  onChange={handleChange} value={rdata.mail}
                />
                {err && <p>{err}</p>}
              </div>
            </div>
            <div className="inputs">
              <label htmlFor="rname">Mobile</label>
              <div>
                <input type="tel" name="phno" placeholder="Enter your mobile" 
                onChange={handleChange} value={rdata.phno}/>
                {err && <p>{err}</p>}
              </div>
            </div>
            <div className="inputs">
              <label htmlFor="rname">Password</label>
              <div>
                <input
                  type="password"
                  name="ppass"
                  placeholder="Enter your password"
                  onChange={handleChange} value={rdata.ppass}
                />
                {err && <p>{err}</p>}
              </div>
            </div>
            <div className="inputs">
              <label htmlFor="rname">Confirm Password</label>
              <div>
                <input
                  type="password"
                  name="cpass"
                  placeholder="Enter your confirm password"
                  onChange={handleChange} value={rdata.cpass}
                />
                {err && <p>{err}</p>}
              </div>
            </div>
            <div className="inputs">
              <button type="submit">Save Data</button>
            </div>
          </form>
        </div>
        <div>
          <h2>user Datas</h2>
          {
            UserData.map((ud)=>
              <p keys={ud.id}>Name: {ud.fname} Mail: {ud.mail} Phone: {ud.phno}</p>
            )
          }
        </div>
      </section>
    </>
  );
}
