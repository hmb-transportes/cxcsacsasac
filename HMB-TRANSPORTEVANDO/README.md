# Sistema de Códigos de Vinculação - HMB Track

## Configuração Inicial

### 1. Criar Empresa no Firestore

Abra o aplicativo no navegador, abra o console do desenvolvedor (F12), e copie e cole o conteúdo do arquivo `init-firestore.js` no console. Isso criará a empresa HMB TRANSPORTES no Firestore com o código de vinculação `HMB-ADMIN01`.

### 2. Códigos de Vinculação

**Código Principal:** HMB-ADMIN01
- Nome: HMB TRANSPORTES
- Status: Ativo

## Como Usar

### Para Administradores

1. Faça login como Administrador
2. O sistema pedirá o código de vinculação da empresa
3. Digite: `HMB-ADMIN01`
4. O sistema validará o código e vinculará sua conta à empresa

### Para Motoristas

1. Faça login como Motorista
2. No cadastro, digite o código de vinculação: `HMB-ADMIN01`
3. O sistema validará o código e vinculará sua conta à empresa
4. Ou use o botão "Vincular Empresa" no painel do motorista

## Adicionar Novas Empresas

Para adicionar uma nova empresa:

1. Edite o arquivo `empresas.json` na pasta `HMB-TRANSPORTEVANDO`
2. Adicione uma nova empresa com código único
3. Execute o script modificado no console do navegador para criar no Firestore

Exemplo de formato:
```json
{
  "codigo": "HMB-NOVA01",
  "nome": "NOME DA EMPRESA",
  "ativo": true,
  "dataCriacao": "2026-06-11T00:00:00.000Z",
  "dataAtivacao": "2026-06-11T00:00:00.000Z"
}
```

## Estrutura de Arquivos

- `HMB-TRANSPORTEVANDO/empresas.json` - Banco de dados local de empresas
- `empresa-codes.js` - Sistema de geração e validação de códigos
- `app.js` - Função `setupCompanyCode` para vinculação por código
