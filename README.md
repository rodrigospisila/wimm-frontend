'''
# Wimm - Frontend

Este é o frontend do aplicativo **Wimm**, desenvolvido com **React** para simular uma experiência de aplicativo mobile. Ele se conecta ao backend do Wimm para fornecer uma interface de usuário rica e interativa para gerenciamento financeiro.

## Visão Geral

O frontend do Wimm foi projetado com foco na usabilidade e na experiência do usuário. Ele utiliza componentes modernos e uma arquitetura baseada em componentes para garantir a manutenibilidade e a escalabilidade.

### Tecnologias Utilizadas

- **React**: Biblioteca principal para a construção da interface de usuário.
- **Vite**: Ferramenta de build e desenvolvimento rápido.
- **Tailwind CSS**: Framework de CSS para estilização rápida e responsiva.
- **shadcn/ui**: Coleção de componentes de UI reutilizáveis.
- **React Router**: Para o gerenciamento de rotas da aplicação.
- **Axios**: Para realizar requisições HTTP para a API do backend.
- **Recharts**: Para a criação de gráficos e visualizações de dados.

## Como Executar o Projeto

Para executar o projeto em um ambiente de desenvolvimento, siga os passos abaixo.

### Pré-requisitos

- Node.js 16+
- pnpm (ou npm/yarn)

### Instalação e Execução

1.  **Clone o repositório**:

    ```bash
    git clone https://github.com/manus-team/wimm-frontend.git
    cd wimm-frontend
    ```

2.  **Instale as dependências**:

    ```bash
    pnpm install
    ```

3.  **Configure o proxy da API**:

    No arquivo `vite.config.js`, a configuração de proxy já está definida para redirecionar as requisições de `/api` para o servidor backend em `http://localhost:5000`.

4.  **Inicie o servidor de desenvolvimento**:

    ```bash
    pnpm run dev
    ```

    A aplicação estará disponível em `http://localhost:5173`.

## Estrutura do Projeto

O projeto segue uma estrutura organizada para facilitar o desenvolvimento e a manutenção:

```
src/
├── assets/         # Imagens e outros assets estáticos
├── components/     # Componentes React reutilizáveis
│   ├── ui/         # Componentes do shadcn/ui
│   └── ...
├── contexts/       # Contextos React (ex: AuthContext)
├── hooks/          # Hooks personalizados
├── lib/            # Funções utilitárias e configuração de API
├── pages/          # Componentes de página (rotas)
├── App.jsx         # Componente principal da aplicação
├── main.jsx        # Ponto de entrada da aplicação
└── ...
```

## Contribuição

Contribuições são bem-vindas! Se você deseja melhorar o projeto, por favor, abra uma issue ou envie um pull request.

## Licença

Este projeto está licenciado sob a Licença MIT.
'''
