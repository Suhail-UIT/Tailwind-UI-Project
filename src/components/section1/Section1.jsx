import React from 'react'
import Navbar from './Navbar'
import PageOneContant from './PageOneContant'

const section1 = (props) => {
  return (
    <div>
      <Navbar></Navbar>
      <PageOneContant user={props.user}></PageOneContant>
    </div>
  )
}

export default section1;