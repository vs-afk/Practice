import React from 'react'

function Counter() {
    let count = 0
  return (
    <div>
        <button>+</button>
        <span>{count}</span>
        <button>-</button>
    </div>
  )
}

export default Counter