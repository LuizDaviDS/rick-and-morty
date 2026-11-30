'use client';

import { useState, useEffect, SubmitEvent } from 'react';
import Image from 'next/image';

interface Personagem {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

interface ListaPersonagemProps {
  name: string;
}
function ListaPersonagem({ name }: ListaPersonagemProps) {
  const [personagens, setPersonagens] = useState<Personagem[]>([]);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?name=${name}`)
      .then((resposta) => resposta.json())
      .then((dados) => {
        setPersonagens(dados.results || []);
      })
      .catch((erro) => console.error('Erro ao buscar dados:', erro));
  }, [name]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {personagens.map((personagem) => (
        <div key={personagem.id} className="border p-4 rounded shadow">
          <Image
            src={personagem.image}
            alt={personagem.name}
            width={300}
            height={300}
            className="w-full h-auto object-cover rounded mb-2"
          />
          <h3 className="font-bold text-lg">{personagem.name}</h3>
          <p className="text-sm text-gray-600">
          <p className={personagem.status == 'Alive' ? 'text-green-500' : personagem.status == 'Dead' ? 'text-red-500' : 'text-gray-500'} >
              {personagem.status} - {personagem.species}
            </p>
          </p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [textoDigitado, setTextoDigitado] = useState("");
  const [buscaConfirmada, setBuscaConfirmada] = useState("");

  function handleBuscar(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		setBuscaConfirmada(textoDigitado);
	}
  return (
    <>
      <header className="flex justify-between p-2 border-2">
        <h1 className="text-2xl">Rick & Morty</h1>
        <form action="" onSubmit={handleBuscar} className="flex gap-3">
          <input 
          type="search" 
          placeholder="Buscar personagem..."
          name="character" id="character" 
          value={textoDigitado}
          onChange={(e) => setTextoDigitado(e.target.value)}
          className="border-2 rounded p-1 bg-gray-200 text-black"
          />
          <input type="submit" value="Buscar" className='rounded bg-emerald-500 text-white p-2 font-bold' />
        </form>
      </header>
      <main>
        <section>
          <ListaPersonagem name={buscaConfirmada} />
        </section>
      </main>
    </>
  );
}
