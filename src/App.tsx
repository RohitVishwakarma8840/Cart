import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import {Wrapper} from './App.styles.ts'
// import { Drawer } from '@mui/material'
import {LinearProgress} from '@mui/material'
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

  const getTotatItems = () => null;
  
  const handleAddToCart = () => null;

  const handleRemoveFromCart = () => null;

  if(isLoading) return <LinearProgress />;
  if(error) return <div>Something went wrong ... </div>

  return (
    <>
   
    </>
  )
}

export default App
