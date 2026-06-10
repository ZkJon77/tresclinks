import './Home.css'
import homeGif from '../assets/jane.gif'

function Home() {
  return (
    <div className="styles.home">
      <h1>Home</h1>
      <img src={homeGif} className ={Styles.gif} />
    </div>
  )
}

export default Home
