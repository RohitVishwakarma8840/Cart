import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import {Wrapper} from './App.styles.ts'
// import { Drawer } from '@mui/material'
// import {LinearProgress} from '@mui/material'
// // import {AddShoppingcartIcon} from '@mui/icons-material'
//   import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import {Grid} from '@mui/material'
// import {Badge} from '@mui/material'

export type CartItemType ={
  id:number;
  category:string;
  description:string;
  image:string;
  price:number;
  title:string;
  amound:number;

}

const getProducts  = async (): Promise<CartItemType[]> => 
   await (await fetch('https://fakestoreapi.com/products')).json()

function App() {
  const [count, setCount] = useState(0)
  const {data,isLoading,error} = useQuery<CartItemType[]>({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  console.log(data,isLoading,error);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}> 
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
