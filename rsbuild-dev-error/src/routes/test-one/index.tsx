import React, { useState } from 'react'
//import { debounce } from 'lodash-es'

const TestOne = () => {
  const [num, setNum] = useState(1)
  const search = () => {
    setNum((num) => num + 1)
  }

  return (
    <div
      onClick={() => {
        search()
      }}
    >
      测试测试{num}
    </div>
  )
}

export default TestOne
