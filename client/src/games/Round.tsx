import React from 'react'

interface RoundProps {
    roundNo : number,
    totalRounds : number
}

const Round: React.FC<RoundProps> = ({ roundNo, totalRounds }) => {
  return (
    <div className='p-2 text-black text-2xl text-bold ring-2 rounded'>
        Round - {roundNo}/{totalRounds}
    </div>
  )
}

export default Round