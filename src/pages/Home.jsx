import Header from "../components/Header";
import Card from "../components/Card";
import Footer from "../components/Footer";
import './Home.css'

export default function Home() {
    return (
        <div className='home'>
            <Header titulo="Aula 1 de React"
                descricao="Aula de componentização e props" >
            </Header>
            <main className='content'>
                <h1>Alunos da turma</h1>
                <div className="alunos">
                    <Card nome="João Claudio"
                        curso="desenvolvimento de sistemas" />

                    <Card nome="Ana Julia"
                        curso="Desenvolvimento de sistemas" />

                    <Card nome="Fulano de tal"
                        curso="Desenvolvimento de sistemas" />
                        <Card nome="João Claudio"
                        curso="desenvolvimento de sistemas" />

                    <Card nome="Ana Julia"
                        curso="Desenvolvimento de sistemas" />

                    <Card nome="Fulano de tal"
                        curso="Desenvolvimento de sistemas" />
                        <Card nome="João Claudio"
                        curso="desenvolvimento de sistemas" />

                    <Card nome="Ana Julia"
                        curso="Desenvolvimento de sistemas" />

                    <Card nome="Fulano de tal"
                        curso="Desenvolvimento de sistemas" />
                    <Card nome="Fulano de tal"
                        curso="Desenvolvimento de sistemas" />
                </div>

            </main>
            <Footer frase="Desenvolvido por Keliven Demarchi" />
        </div>
    )
}