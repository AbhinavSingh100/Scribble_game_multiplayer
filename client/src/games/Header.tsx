import React, { useEffect, useState } from 'react'
import Round from './Round'
import Timer from './Timer';

interface HeaderProps {
    word: string
}

const Header: React.FC<HeaderProps> = ({ word }) => {


    const [visibleWord, setVisibleWord] = useState("");


    useEffect(() => {
        getVisibleWord();
    }, [])

    const getVisibleWord = () => {
        let w = "";
        for(let i = 0;i < word.length; i++){
            w += "_";
            if(i!=word.length-1) w += " ";
        }
        setVisibleWord(w);
    }
  return (
    <div className='w-full p-4 flex items-center justify-center bg-amber-600'>
        <div className='w-full flex justify-between items-center'>
            <Round roundNo={1} totalRounds={3} />
            <div className='text-3xl text-black pr-12'>
                {visibleWord}
            </div>
            <div className='pl-12'>
                <Timer />
            </div>
        </div>
    </div>

  )
}

export default Header