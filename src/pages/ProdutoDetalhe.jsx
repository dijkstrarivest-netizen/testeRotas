import { useParams } from "react-router-dom";

export default function ProdutoDetalhe() {

    const { id } = useParams();

    return (
        <h1>Detalhes do Produto {id}</h1>
    );

}