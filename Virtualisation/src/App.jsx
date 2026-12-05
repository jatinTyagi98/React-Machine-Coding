import React from 'react'
import { VirtualisedList } from './Components/VirtualisedList'

function App() {

  const data = Array.from({ length: 1000000 }, (_, index) => index + 1 );

  return (
    <>
      <VirtualisedList data={data} height={400} itemHeight={40}/>
    </>
  )
}

export default App
