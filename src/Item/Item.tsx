import { Button } from "@mui/material";

import type { CartItemType } from "../App";
import {Wrapper} from './Item.style';
import type React from "react";

type Props ={
    item: CartItemType;
    handleAddToCart: (clickedItem: CartItemType) => void;
}


const Item: React.FC<Props> = ({item,handleAddToCart}) => (

<Wrapper>
     <img src={item.image} alt="image" />
     <div>
        <h1>{item.title}</h1>
         <p>{item.description}</p>
         <h3>{item.price}</h3>
     </div>

     <Button onClick={()=>handleAddToCart(item)}></Button>


    </Wrapper>


);

export default Item;

