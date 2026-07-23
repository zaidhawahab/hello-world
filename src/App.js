import "./App.css";
import image from "./image/flower.jpg"

let name="Zaira"
console.log("React app started")
function App(){
  return (
  <div>
 <h1 className="greetingStyle">Welcome to React learning,{name}</h1>
 <div className="container">
 <div className="row">
   <div className="col"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSoKumLh1rFpAUUN1EEXz-u6Y0M4s1xECFIg&s" width="200" alt="mohanlal" className="img-fluid"></img></div>
    <div className="col"><img src={image} alt="flower" width="200" className="img-fluid"></img></div>
 </div>
 </div>
 <div className="container">
 <h2 className="footer">This is a card</h2>
 </div>
  </div>
  );
}
export default App;



