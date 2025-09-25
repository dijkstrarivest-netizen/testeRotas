import { Link } from "react-router-dom";

export const produtos = [
    { id: 1, nome: 'Notebook Gamer', preco: 'R$ 5.000' },
    { id: 2, nome: 'Mouse sem fio', preco: 'R$ 150' },
    { id: 3, nome: 'Teclado mecânico', preco: 'R$ 350' },
    { id: 4, nome: 'Mousepad', preco: 'R$ 3.500' },
]

export default function Produtos() {

    return (
        <div className="page-container">
            <h1>Nossos produtos</h1>
            <ul className="product-list">
                {produtos.map( (prod) => (
                      <li key={prod.id}>
                        <Link to={`/produtos/${prod.id}`}>{prod.nome}</Link>
                      </li>  
                    ))
                }
            </ul>
        </div>
    );

}