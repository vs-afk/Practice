import { Fragment } from 'react'
import './App.css'

// Import you component into parent component
import Counter from './component/Counter'
import Header from './component/Header/Header'
import Greet from './component/Greet'

let fVStore = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
]

const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist'
];


// component
function App() {

  return (
    // component can render only one element
    <>
      {/* we render using component mounting */}
      <Header />
      <Greet />
      <Counter />
      {/* <p>{JSON.stringify(fVStore)}</p> */}
      {fVStore.map((item, i) => {return <h1 key={i}>{item.name}</h1>})}
      <ul>
        {people.map((item, i) => <li key={i}>{item}</li>)}
      </ul>

    </>
  )
}

export default App
