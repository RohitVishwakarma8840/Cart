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
import Item from './Item/Item.tsx'
import {Grid} from '@mui/material'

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
  
  const handleAddToCart = (clickedItem:CartItemType) => null;

  const handleRemoveFromCart = () => null;

  if(isLoading) return <LinearProgress />;

  if(error) return <div>Something went wrong ... </div>

  return (
    <>
         <Wrapper>
        <Grid container spacing={3}>
          {data?.map(item =>
            <Grid item key={item.id} xs={12} sm={6} md={4} lg={3}> {/* <-- This is the key change! */}
              <Item item={item} handleAddToCart={handleAddToCart} />
            </Grid>
          )}
        </Grid>
      </Wrapper>

    {/* <Item item={data[0]} handleAddToCart={handleAddToCart}/> */}
    </>
  )
}

export default App
