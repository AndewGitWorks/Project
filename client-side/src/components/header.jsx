import '../styles/header/header.css'
import { Link } from 'react-router'
import FoodImage from '/public/vite.svg'

function Header(){
    return (
        <div>
            <header>
                <img src={FoodImage} alt="" />
                <nav>
                    <Link to='/' className={"headerNavElem"}>Главная</Link>
                    <Link to='/about' className={"headerNavElem"}>О чем-то</Link>
                    <Link to='/recipes' className={"headerNavElem"}>Рецепты</Link>
                </nav>
                <Link to='/appendRecipe' className={"headerAddRecipe"}>
                    Добавить рецепт
                    <img src="" alt="" />
                </Link>
            </header>
        </div>
    )
}

export {Header}