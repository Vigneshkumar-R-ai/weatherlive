import './App.css';
function App()
{
  return(
    <form>
      <h1>hello</h1>
      <h2>welcome tyo karur</h2>
    <div id='body'>
      <br></br>
      <h2 style={{marginLeft:"370px"}}>Student Application</h2><br></br><br></br>
     <label style={{marginLeft:"100px"}}> (1) roll number : <input type='number' placeholder='Enter Roll number' name="r.no" ></input></label><br></br>
     <br></br><label style={{marginLeft:"100Px"}}>(2)Student Name : <input type='text' placeholder='Enter Student Name' name="sname"></input></label>
    <br></br><br></br><label style={{marginLeft:"100px"}} >(3)Address :</label><br></br>
       <textarea id="txtarea" rows="10" cols="60" style={{marginLeft:"190px",marginTop:"-15px"}} name='address'></textarea>
       <br></br>
       <br></br><label style={{marginLeft:"100px"}}>(4)Phone Number : <input type='number' placeholder='Enter Your Phone Number' style={{width:"150px"}} name='phonenumber'></input> </label>
    <br></br><br></br><label style={{marginLeft:"100px"}}>(5)Gender :
      <input type="radio" id="male" name="gen" ></input>Male
      <input type="radio" id="female" name="gen" ></input>Female
      <input type="radio" id="others" name="gen" ></input>Others
    </label>
<br></br><br></br>
    <label style={{marginLeft:"100px"}} name="course">(6)Course :
      <input type="checkbox" id="C" name="C" ></input>C
      <input type="checkbox" id="C++" name="C++" ></input>C++
      <input type="checkbox" id="Java" name="Java" ></input>Java
      <input type="checkbox" id="Python" name="python" ></input>Python
      <input type="checkbox" id="others" name="none of above" ></input>Others  
    </label>
  <br></br><br></br>  
    <label style={{marginLeft:"100px"}}>(7)Favourite Food : veg food 
      <select style={{marginLeft:"10px"}}>
        <option>curd rice</option>
        <option>tomato rice</option>
        <option>lemo rice</option>
        <option>idli</option>
        <option>dosa</option>
      </select>
       </label>
       <label style={{marginLeft:"10px"}}>non-veg food 
      <select style={{marginLeft:"10px"}}>
        <option>chicken noodles</option>
        <option>mutton briyani</option>
        <option>chicken briyani</option>
        <option>fish fry</option>
        <option>chilli chicken</option>
      </select>
       </label>
      <br></br><br></br>
       <label style={{marginLeft:"100px"}}>(8)IT score level : <input type='range' min={"0"} max={"10"} value={"7"} name='range'></input></label>
   <br></br><br></br><br></br>    <input type='submit' value={"submit"} style={{marginLeft:"450px",fontSize:"25px",padding:"10px",width:"100px"}}></input>
    </div>
    
    </form>
  )
}
export default App