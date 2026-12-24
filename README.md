# Banco API Performance

## Introdução

Este projeto tem como objetivo realizar **testes de performance em APIs REST**, utilizando o [Grafana k6](https://grafana.com/docs/k6/latest/), uma ferramenta moderna de testes de carga e performance.

A suíte foi desenvolvida para avaliar o comportamento e a capacidade de resposta dos serviços da API bancária, simulando múltiplas requisições e usuários virtuais (Virtual Users – VUs).

Por meio dos cenários implementados, é possível analisar métricas importantes, como tempo de resposta, volume de requisições, taxa de falhas e estabilidade dos serviços durante diferentes condições de carga.

O projeto também permite acompanhar os resultados em tempo real por meio do dashboard nativo do k6, além de exportar os dados gerados para análises posteriores.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| JavaScript | Linguagem utilizada para implementação dos scripts de testes. |
| Grafana k6 | Ferramenta utilizada para execução dos testes de performance e geração de métricas. |
| HTTP | Protocolo utilizado na comunicação com os endpoints da API. |
| Git | Controle de versão do projeto. |
| GitHub | Hospedagem e gerenciamento do repositório. |

## Estrutura do repositório

```text
banco-api-performance/
│
├── config/
│
├── helpers/
│
├── tests/
│
├── utils/
│
├── .gitignore
│
└── README.md
```

### Objetivo de cada grupo de arquivos

**`config/`**

Diretório destinado ao armazenamento de configurações utilizadas pelos testes de performance, permitindo centralizar parâmetros e definições necessários para a execução dos cenários.

**`helpers/`**

Diretório responsável por armazenar funções auxiliares reutilizáveis pelos scripts de testes, evitando duplicação de código e facilitando a manutenção da suíte.

**`tests/`**

Diretório que contém os scripts responsáveis pela execução dos cenários de testes de performance.

Cada arquivo representa um cenário de teste específico, permitindo executar e avaliar individualmente diferentes operações disponibilizadas pela API.

**`utils/`**

Diretório destinado a funções utilitárias e recursos de apoio utilizados pelos testes, contribuindo para a reutilização de funcionalidades e organização do código.

**`.gitignore`**

Arquivo responsável por definir quais arquivos e diretórios devem ser ignorados pelo Git durante o controle de versão, evitando o versionamento de arquivos temporários, relatórios gerados e outros artefatos locais.

**`README.md`**

Documento responsável por apresentar o projeto, suas tecnologias, organização, requisitos e instruções de instalação e execução.

## Instalação e execução do projeto

### 1. Pré-requisitos

Antes de executar o projeto, é necessário possuir as seguintes ferramentas instaladas:

- **Git:** para clonar o repositório.
- **Grafana k6:** para executar os scripts de testes de performance.
- **API bancária:** aplicação que será utilizada como alvo dos testes, disponível e acessível por meio de uma URL.

Documentação oficial para instalação do k6:

https://grafana.com/docs/k6/latest/set-up/install-k6/

### 2. Clonando o repositório

Abra um terminal e execute o comando:

```bash
git clone https://github.com/ferochaz/banco-api-performance.git
```

Acesse o diretório do projeto:

```bash
cd banco-api-performance
```

### 3. Configuração da variável de ambiente

O projeto utiliza a variável de ambiente **`BASE_URL`** para definir o endereço-base da API que será utilizada durante a execução dos testes.

Essa variável permite executar os mesmos scripts em diferentes ambientes, sem a necessidade de alterar diretamente o código-fonte.

A variável deve ser informada durante a execução do k6 utilizando o parâmetro `-e` (ou `--env`).

Exemplo:

```bash
k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000
```

**Importante:** a variável `BASE_URL` deve ser informada em todas as execuções dos scripts que dependem dela. Substitua o endereço de exemplo pela URL do ambiente que deseja testar.

### 4. Executando os testes de performance

Com o k6 instalado, a API disponível e a variável `BASE_URL` informada no comando, os testes podem ser executados diretamente pelo terminal.

Exemplo de execução do cenário de transferências:

```bash
k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000
```

Durante a execução, o k6 apresenta informações sobre as requisições realizadas e, ao finalizar o teste, disponibiliza um resumo das principais métricas coletadas.

Entre as principais métricas disponíveis estão:

- **`http_req_duration`:** duração das requisições HTTP.
- **`http_req_failed`:** percentual de requisições que falharam.
- **`http_reqs`:** quantidade total de requisições realizadas.
- **`iterations`:** quantidade de iterações executadas.
- **`vus`:** quantidade de usuários virtuais ativos.
- **`checks`:** percentual de verificações aprovadas.

### 5. Monitoramento dos testes em tempo real

O k6 disponibiliza um dashboard web nativo que permite acompanhar a execução dos testes de performance em tempo real.

Para habilitar o dashboard e acompanhar os resultados durante a execução, utilize:

```bash
K6_WEB_DASHBOARD=true k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000
```

Após iniciar a execução, acesse o endereço abaixo no navegador:

```text
http://localhost:5665
```

O dashboard apresenta informações sobre o comportamento da aplicação durante o teste, permitindo acompanhar métricas como:

- Tempo de resposta das requisições.
- Quantidade de requisições realizadas.
- Taxa de requisições com falha.
- Usuários virtuais ativos.
- Throughput e comportamento da carga ao longo do tempo.

### 6. Exportação dos relatórios de performance

Além do acompanhamento em tempo real, o k6 permite exportar os resultados dos testes para arquivos que podem ser utilizados em análises posteriores.

#### 6.1. Exportação automática de relatório HTML

É possível habilitar o dashboard e configurar a exportação automática de um relatório HTML ao término da execução.

```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=reports/transferencias-report.html k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000
```

O relatório será gerado no diretório `reports/`, com o nome `transferencias-report.html`.

Caso o diretório ainda não exista, crie-o antes da execução:

```bash
mkdir reports
```

O arquivo HTML poderá ser aberto diretamente no navegador e utilizado para consultar os resultados do teste após sua finalização.

#### 6.2. Exportação dos resultados em JSON

Para exportar os dados coletados durante a execução em formato JSON, utilize:

```bash
k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000 --out json=reports/transferencias-results.json
```

#### 6.3. Exportação dos resultados em CSV

Também é possível exportar os dados em formato CSV:

```bash
k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000 --out csv=reports/transferencias-results.csv
```

Os arquivos JSON e CSV armazenam os pontos de dados coletados durante o teste, permitindo análises adicionais e utilização em outras ferramentas.

#### 6.4. Monitoramento em tempo real com exportação HTML

Para executar o teste com acompanhamento em tempo real e gerar automaticamente o relatório HTML ao término da execução, utilize:

```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=reports/transferencias-report.html k6 run tests/transferencias.test.js -e BASE_URL=http://localhost:3000
```

Dessa forma, é possível acompanhar os indicadores de performance durante a execução e manter um relatório HTML para consulta posterior.

### 7. Observações importantes

- Certifique-se de que a API esteja disponível antes de iniciar os testes.
- Informe sempre a variável `BASE_URL` com o endereço correto do ambiente que será testado.
- Utilize ambientes apropriados para testes de carga, evitando impactar aplicações produtivas sem autorização.
- Os resultados podem variar conforme a infraestrutura, capacidade de processamento, rede e condições do ambiente utilizado.
- Os relatórios gerados devem ser analisados considerando os objetivos e critérios de desempenho definidos para cada cenário.

---

**Desenvolvido para estudos e práticas de Quality Assurance (QA), Performance Testing e automação de testes de APIs.**
