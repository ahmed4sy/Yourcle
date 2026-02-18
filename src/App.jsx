import './App.css'
import Homebar from './components/Home/HomeBar'
import HomeSL from './components/Home/HomesideL'
import HomeSR from './components/Home/HomesideR'
import Homecenter from './components/Home/HomeCenter'
function App() {

  return (
    <div className="App"> 
      <Homebar />
      <div className="content">
        <HomeSL/>
        <Homecenter />
        <HomeSR/>
      </div>
    </div>
  )
}

export default App
