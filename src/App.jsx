import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
const user=[
  {
    img:"https://images.unsplash.com/photo-1739967350392-7967c8f4ee0a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:'',
    tag:'Underbank',
    color:"royalblue"
  },
   {
    img:"https://images.unsplash.com/photo-1657727534676-cac1bb160d64?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:'',
    tag:'Tnderbank',
     color:"pink"

  },
   {
    img:"https://images.unsplash.com/photo-1669649803051-535705baecd0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:'',
    tag:'Snderbank',
     color:"yellow"
  },
   {
    img:"https://images.unsplash.com/photo-1595111633191-7a8c1b0f7f98?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:'',
    tag:'Lnderbank',
     color:"orange"
  },
   {
    img:"https://images.unsplash.com/photo-1573495627094-cbfef909a47b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MTB8NTk2NjcyOTB8fGVufDB8fHx8fA%3D%3D",
    intro:'',
    tag:'Pnderbank',
    color:"black"
  },
]

const App = () => {
  return (
    <div>
    <Section1 user={user}></Section1>
    <Section2></Section2>
    </div>
  )
}

export default App;