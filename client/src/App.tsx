import './App.css'
import Chat from './games/Chat'
import Header from './games/Header'
import Scoreboard from './games/Scoreboard'
import Whiteboard from './games/Whiteboard'

function App() {

  return (
    <>
    <div className='h-screen w-screen p-4'>
      <Header word='bhosadi' />
      <div className='flex h-[500px] gap-4 justify-evenly items-stretch'>
        <Scoreboard />
        <Whiteboard height={500} width={500} />
        <Chat />
      </div>
    </div>
    </>
  )
}

export default App
