import React, { useState } from 'react'

export const VirtualisedList = ({ data, itemHeight, height }) => {

    const overScanCount = 5; // upar neeche ke liye 5 extra items render karenge
    const visibleItemsCount = Math.ceil(height / itemHeight); // kitne items ek time pe dikhenge
    const [indeces, setIndeces] = useState([0, visibleItemsCount]); // startIndex aur endIndex ko state me store karenge

    const visibleList = data.slice(indeces[0], indeces[1]); // visible items ko calculate karenge

    const handleScroll = (e) => { // scroll hone par startIndex aur endIndex ko update karenge
        const { scrollTop } = e.target;
        const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight)-overScanCount); // kitna px scroll hua divided by itemHeight se startIndex milega aur overScanCount minus karenge 
        // jisse agar user upar scroll kre to bhi kuch extra items render ho jaye, min lenge kyuki startIndex 0 se kam na ho jaye
        const endIndex = Math.min(data.length, startIndex + visibleItemsCount+ overScanCount); // endIndex ko calculate karenge jisse visibleItemsCount aur overScanCount add karenge
        setIndeces([startIndex, endIndex]);
    }

  return (

    <div 
        style={{
            height: height, // container ki height set karenge
            overflowY: 'auto', // scrollable container
            backgroundColor: 'lightgray',
        }}
        onScroll={handleScroll} 
    >
        <div style={{
            height: data.length * itemHeight, // total height of the list, hum utni space bna k rkhege lekin items limited hi render honge
            borderBottom: '1px solid black',
        }}>
            <div style={{
                transform: `translateY(${indeces[0] * itemHeight}px)`, // visible items ko position karenge, jitna startIndex ka height hoga utna translate karenge isse ek hi scrollable container me items render honge aur upar neeche ke liye extra space bna k rkha hoga
            }}>
                {visibleList.map((item) => (
                    <p key={item} style={{ height: itemHeight, borderBottom: '1px solid black' }}> Item-{item}</p>
                ))}
            </div>
        </div>
    </div>
  )
}
