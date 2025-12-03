import React, { useEffect, useState } from 'react'

import Test from './components/a'

const TesttWO = () => {
  const [num] = useState(1)

  useEffect(() => {}, [])

  return (
    <div>
      测试测试{num}
      <Test />
    </div>
  )
}

export default TesttWO
