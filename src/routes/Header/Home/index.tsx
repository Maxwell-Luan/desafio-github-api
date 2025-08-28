import { Link } from 'react-router-dom';
import Button from '../../../components/Button'
import './styles.css'

const descricaoBotao = 'Começar';

export default function Home(){
    return(
        <main>
            <h1 className='mb-5'>Desafio Github API</h1>
            <h4 className='mb-30'>DevSuperior - Escola de programação</h4>
            <Link to="/search-page">
            <Button description={descricaoBotao}/>
            </Link>
        </main>
    )
}