// import './App.css';
// import Navbar from './componets/Navbar';
// import TextForm from './componets/TextForm';
// import About from './componets/About';
// import { useState } from 'react';
// import Alert from './componets/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";


// function App() {
//   const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
//   const [alert, setAlert] = useState(null);

//   const showAlert = (message, type) => {
//     setAlert({
//       msg: message,
//       type: type
//     });
//     setTimeout(() => {
//       setAlert(null);
//     }, 2000);
//   };

//   const toggleMode = () => {
//     if (mode === 'light') {
//       setMode('dark');
//       document.body.style.backgroundColor = 'gray';
//       showAlert("Dark mode has been enabled", "success");
//       document.title = 'my app - dark mode';


//        setInterval(() => {
//         document.title = 'my app is amazing';
//      }, 2000);
//       setTimeout(() => {
//         document.title = 'my app is amazing now';
//       }, 2000);
//     } else {
//       setMode('light');
//       document.body.style.backgroundColor = 'white';
//       showAlert("Light mode has been enabled", "success");
//       document.title = 'my app - light mode';
//     }
//   };

//   return (
//     <>
//     {/* <Navbar title="MyApp" aboutText="About MyApp" />
//     <Navbar/> */}

//     <Router>
//       <Navbar 
//         title="Jenil" 
//         aboutText="About Us" 
//         mode={mode} 
//         toggleMode={toggleMode} 
//       />

//       <Alert alert={alert} />

//       <div className="container my-3">
//         <switch>
//           <Route path='/about'>
//           <About/>
//           </Route>
//            <Route path='/'>
//         <TextForm heading="Enter your text here" mode={mode} showAlert={showAlert}/>

//           {/* <Home/> */}
//           </Route>
//         </switch>
//         {/* <About /> */}
//       </div>
//       </Router>
//     </>
//   );
// }

// export default App;

import './App.css';
import Navbar from './componets/Navbar';
import TextForm from './componets/TextForm';
// import About from './componets/About';
import { useState } from 'react';
import Alert from './componets/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = 'gray';
      showAlert("Dark mode has been enabled", "success");
      document.title = 'my app - dark mode';

      setInterval(() => {
        document.title = 'my app is amazing';
      }, 2000);

      setTimeout(() => {
        document.title = 'my app is amazing now';
      }, 2000);
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "success");
      document.title = 'my app - light mode';
    }
  };

  return (
    <>
      {/* <Router> */}
        <Navbar 
          title="Jenil" 
          aboutText="About Us" 
          mode={mode} 
          toggleMode={toggleMode} 
        />

        <Alert alert={alert} />

        <div className="container my-3">
          {/* <Routes> */}
            {/* <Route exact path="/about" element={<About />} /> */}
            {/* <Route exact path="/" element={ */}
              <TextForm heading="Enter your text here" mode={mode} showAlert={showAlert} />
              {/* } /> */}
          {/* </Routes> */}
        </div>
      {/* </Router> */}
    </>
  );
}

export default App;


