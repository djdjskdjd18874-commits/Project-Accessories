
import { Button } from "bootstrap";
import { useFavorites } from "../hooks/useFavorites";

type props = {
   products: number
}

const FavButton: React.FC<props> = ({products})=>{

    const {isFavorite,toggleFavorite} = useFavorites();

    const favorite = isFavorite(products);

    return <>

    <button className="red"onClick={() => toggleFavorite(products)}>
            اضافه الي السله
          </button>

    </>
}



export default FavButton;

console.log(onclick);
console.log(Button);





