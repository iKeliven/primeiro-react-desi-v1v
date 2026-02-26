import './Card.css'

export default function Card({nome, curso}) {
    return (
        <article className='card'>
            <h3>{nome}</h3>
            <p>{curso}</p>
        </article>
    )
}