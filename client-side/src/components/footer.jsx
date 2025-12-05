import '../styles/footer/footer.css'
import { Link } from 'react-router'

function Footer(){
    const developers = [
        {
            id: 0,
            role: 'DevOps/Leader',
            name: 'Андрей',
            link: 'https:t.me\\Alweaziok'
        },
        {
            id: 1,
            role: 'Backend',
            name: 'Илья',
            link: 'https:t.me\\ilyakondrashev'
        },
        {
            id: 2,
            role: 'Frontend',
            name: 'Марк',
            link: 'https:\\t.me\\exchron0s'
        },
        {
            id: 3,
            role: 'Business logic',
            name: 'Даниил'
        }
    ]

    const devList = developers.map(person => 
        <a href={person.link}>
            <li key={person.id}>
                {person.role} - {person.name}
            </li>
        </a>
    )
    return (
        <div>
            <footer>
                <div>
                    <p>© 2025 Команда - "Монолит"</p>
                </div>
                <div>
                    <ul className='footer_list'>
                        <Link to='/' className='footerListElement'>Главная</Link>
                        <Link to='/about' className='footerListElement'>О чем-то</Link>
                        <Link to='/recipes' className='footerListElement'>Рецепты</Link>
                    </ul>
                </div>
                <div>
                    <h2>Состав:</h2>
                    <ul>
                        {devList}
                    </ul>
                </div>
            </footer>
            
        </div>
    )
}

export {Footer}