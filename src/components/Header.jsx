import './Header.css'

export default function Header({titulo, descricao}) {
    return (
        <header>
            <h2>{titulo}</h2>
            <p>{descricao}</p>
        </header>
    )
}