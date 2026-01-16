import { useEffect, useState } from "react";
import { buscarMinhaLista } from "../service/ListaService";
import CriarItemModal from "../components/CriarItemModal";

export default function MinhaLista() {
    const [itens, setItens] = useState<any[]>([]);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        carregar();
    }, []);

    async function carregar() {
        try {
            const { data } = await buscarMinhaLista();
            setItens(data);
        } catch (e) {
            alert("Erro ao carregar sua lista. Faça login novamente.");
        }
    }

    return (
        <div>
            <h1>Minha Lista</h1>

            <button onClick={() => setShowForm(!showForm)}>
                Criar Lista
            </button>

            {showForm && <CriarItemModal onSuccess={carregar} />}

            <ul>
                {itens.map(item => (
                    <li key={item.id}>
                        <strong>{item.tipo}</strong> - {item.genero} ⭐ {item.avaliacao}
                    </li>
                ))}
            </ul>
        </div>
    );
}
