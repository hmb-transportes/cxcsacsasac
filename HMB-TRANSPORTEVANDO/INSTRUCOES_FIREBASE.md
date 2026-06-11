# Instruções para Configurar o Firebase

## Problema: Database '(default)' not found

O erro "Database '(default)' not found" indica que o banco de dados Firestore não foi criado no seu projeto Firebase.

## Solução

### Passo 1: Acessar o Firebase Console
1. Acesse: https://console.firebase.google.com/
2. Faça login com sua conta Google
3. Selecione o projeto: hmb-transportes

### Passo 2: Criar Banco de Dados Firestore
1. No menu lateral, clique em **"Build"** > **"Firestore Database"**
2. Clique em **"Create database"** (Criar banco de dados)
3. Selecione o local mais próximo do seu público (ex: southamerica-east1)
4. Escolha **"Start in Test mode"** (Iniciar em modo de teste)
5. Clique em **"Enable"** (Ativar)

### Passo 3: Configurar Regras de Segurança (Opcional)
Após criar o banco de dados, você pode configurar as regras de segurança:
1. Clique na aba **"Rules"** (Regras)
2. Para desenvolvimento, use:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
3. Clique em **"Publish"** (Publicar)

## Correções Aplicadas

1. **Versão do Firebase alterada**: De 12.13.0 para 10.7.1 (mais estável)
2. **Service Worker desabilitado**: Removido erro 404 do sw.js
3. **Auth corrigido**: Removido setPersistence que causava erro

## Após Configurar o Firebase

1. Recarregue a página
2. O app deve funcionar normalmente
3. Execute o script `init-firestore-complete.js` no console para criar a empresa
