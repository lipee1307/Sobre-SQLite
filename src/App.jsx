import { useState } from 'react'
import './App.css'

export default function App() {
  return (
    <>
    <main>
      <header>
        <div className="titulo">SQLite</div>
        <nav>
            <a href="https://sqlite.org/">Home</a>
            <a href="https://sqlite.org/about.html">About</a>
            <a href="https://sqlite.org/docs.html">Documentation</a>
        </nav>
    </header>
    <h1>SQLite</h1>
    <p>O SQLite é um sistema de gerenciamento de banco de dados relacional (SGBDR) leve, embutido e sem servidor (serverless). Ele armazena todo o banco de dados em um único arquivo no disco, sendo amplamente utilizado em aplicativos móveis, navegadores web e sistemas embarcados pela sua alta portabilidade, gratuidade e facilidade de configuração. </p>
    </main>
    </>
  )
}

