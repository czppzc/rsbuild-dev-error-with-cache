import React, { useEffect } from 'react'
import { findLast } from 'lodash-es'

const Test = () => {
  useEffect(() => {
    findLast([1, 2, 3])
  })
  return (
    <>
      <div>里面的</div>
    </>
  )
}

export default Test
