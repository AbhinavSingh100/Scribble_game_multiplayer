import './App.css'
import Chat from './games/Chat'
import Scoreboard from './games/Scoreboard'
import Whiteboard from './games/Whiteboard'

function App() {

  return (
    <>
    <div className='flex gap-4 h-screen w-screen justify-evenly items-center'>
      <Scoreboard />
      <Whiteboard height={500} width={500} />
      <Chat />
    </div>
    
    </>
  )
}

export default App
