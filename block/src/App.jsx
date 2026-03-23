// App.jsx

import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Sample from './components/Sample2';
import Footer from './components/Footer';

// Hardcoded posts (you can later fetch them from an API)
function App(){
  return(
    <>
    <Navbar />
    <Home />
    <Sample />
    <Footer />
    </>

  )
}
export default App;