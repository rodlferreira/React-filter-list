import {useMemo, useState} from "react";

const initialUsers = [
    {id: 1, name: "Ana"},
    {id: 2, name: "Bruno"},
    {id: 3, name: "Carla"},
    {id: 4, name: "Daniel"},
]

export default function App() {

    const [search, setSearch] = useState("")

    const filteredUsers = useMemo(() => {
        const term = search.toLowerCase();
        return initialUsers.filter(
            (user) =>
                user.name.toLowerCase().includes(term))
    }, [search])



    return(
        <>
          <h2>Utilizadores</h2>
          <input
          placeholder="Pesquisar por nomes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          />

          <ul>
              {filteredUsers.map((user) => (
                  <li key={user.id}>{user.name}</li>
              ))}
          </ul>
        </>
    )
}