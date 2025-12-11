import { carregarGenerico } from "../_util/carregar-generico";
import ListaFrutas from "./_components/lista-frutas";

export default async function FrutasPage() {

    const fruits = await carregarGenerico("https://fruityvice.com/api/fruit/all") as Fruit[];

    return(

        <div>
            <ListaFrutas fruits={fruits} /> 
        </div>
    )

}