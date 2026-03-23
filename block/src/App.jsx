// App.jsx

import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Sample from './components/Sample2';

// Hardcoded posts (you can later fetch them from an API)
function App(){
  return(
    <>
    <Navbar />
    <Home />
    <Sample />
    </>

  )
}
export default App;