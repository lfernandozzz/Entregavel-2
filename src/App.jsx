import { useState } from "react";

import Button from "./components/Button/Button";
import Badge from "./components/Badge/Badge";
import Input from "./components/Input/Input";
import Card from "./components/Card/Card";
import Alert from "./components/Alert/Alert";

function App() {
  const [nome, setNome] = useState("");

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-700 text-white p-8 text-center shadow-lg">
        <h1 className="text-3xl font-bold">
          Minha Biblioteca UI
        </h1>
        <p className="mt-2 text-blue-100">
          Componentes reutilizaveis com React e Tailwind CSS
        </p>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            1. Botoes
          </h2>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="secondary">Secondary</Button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            2. Badges
          </h2>

          <div className="flex flex-wrap gap-3">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            3. Input
          </h2>

          <div className="bg-white p-6 rounded-xl shadow-md max-w-lg">
            <Input
              label="Seu nome"
              placeholder="Digite seu nome..."
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <p className="mt-4 text-gray-600">
              Nome digitado: {nome || "Nenhum nome informado"}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            4. Card reutilizavel
          </h2>

          <div className="max-w-lg">
            <Card
              titulo="Componente Card"
              descricao="Este Card foi estilizado com Tailwind CSS e recebe informacoes por props."
            >
              <Badge variant="success">Componente ativo</Badge>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            5. Alertas
          </h2>

          <div className="space-y-3 max-w-lg">
            <Alert variant="success">
              Sucesso! Operacao realizada corretamente.
            </Alert>

            <Alert variant="error">
              Erro! Ocorreu um problema na operacao.
            </Alert>

            <Alert variant="warning">
              Atencao! Verifique as informacoes.
            </Alert>
          </div>
        </section>

      </main>

      <footer className="bg-gray-800 text-white text-center p-6 mt-10">
        <p>Projeto desenvolvido com React e Tailwind CSS - 2026</p>
      </footer>

    </div>
  );
}

export default App;
