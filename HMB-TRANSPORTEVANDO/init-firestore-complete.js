// Script completo para inicializar o Firestore do HMB Track
// Execute no console do navegador após o Firebase estar inicializado

(async function initFirestoreComplete() {
  if (!window.$db || !window.$firebase) {
    console.error('❌ Firebase não inicializado. Aguarde o app carregar completamente.');
    return;
  }

  const { collection, addDoc, doc, setDoc, serverTimestamp, query, where, getDocs } = window.$firebase;

  try {
    console.log('🚀 Iniciando inicialização do Firestore...');

    // 1. Criar empresa HMB TRANSPORTES
    console.log('📋 Verificando/criando empresa HMB TRANSPORTES...');
    const qEmpresa = query(collection(window.$db, 'empresas'), where('codigoVinculacao', '==', 'HMB-ADMIN01'));
    const snapEmpresa = await getDocs(qEmpresa);

    let empresaId;
    if (snapEmpresa.empty) {
      const empresaRef = await addDoc(collection(window.$db, 'empresas'), {
        nomeEmpresa: 'HMB TRANSPORTES',
        codigoVinculacao: 'HMB-ADMIN01',
        adminUid: 'system',
        ativo: true,
        createdAt: serverTimestamp()
      });
      empresaId = empresaRef.id;
      console.log('✅ Empresa criada com ID:', empresaId);
    } else {
      empresaId = snapEmpresa.docs[0].id;
      console.log('✅ Empresa já existe com ID:', empresaId);
    }

    // 2. Verificar estrutura de coleções
    console.log('📊 Verificando estrutura de coleções...');
    
    const qUsers = query(collection(window.$db, 'users'), where('role', '==', 'admin'));
    const snapUsers = await getDocs(qUsers);
    
    if (snapUsers.empty) {
      console.log('ℹ️ Nenhum usuário admin encontrado. O sistema está pronto para uso.');
    } else {
      console.log(`✅ Encontrados ${snapUsers.docs.length} usuários admin`);
    }

    console.log('🎉 Inicialização do Firestore concluída com sucesso!');
    console.log('\n📋 Código de vinculação: HMB-ADMIN01');
    console.log('📋 Nome da empresa: HMB TRANSPORTES');
  } catch (error) {
    console.error('❌ Erro ao inicializar Firestore:', error);
  }
})();
