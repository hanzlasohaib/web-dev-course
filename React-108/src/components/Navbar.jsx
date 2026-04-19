import React, {useEffect} from 'react'

const Navbar = (props) => {
// useEffect(() => {
//   alert("Color was Changed.")
// }, [props.color])

// Case 1: Run on every render.
  useEffect(() => {
  alert("Hey I will run on every render.")
  })

  // Case 2: Run only on first render.
    useEffect(() => {
    alert("Hey welcome to my page, I will run only on first render.");
  }, [])

  // Case 3: Run only when certain value changes.
  useEffect(() => {
    alert("Hey I am running because color was changed.");
  }, [props.color])

  return (
    <div>
      This is Navbar of {props.color} color...
    </div>
  )
}

export default Navbar
  