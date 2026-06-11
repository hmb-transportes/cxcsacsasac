// Execute este código no console do navegador após o Firebase estar inicializado
// Para criar a empresa HMB TRANSPORTES no Firestore

(async function createEmpresa() {
  if (!window.$db || !window.$firebase) {
    console.error('Firebase não inicializado. Aguarde o app carregar completamente.');
    return;
  }

  const { collection, addDoc, serverTimestamp, query, where, getDocs } = window.$firebase;

  try {
    // Verificar se empresa já existe
    const q = query(collection(window.$db, 'empresas'), where('codigoVinculacao', '==', 'HMB-ADMIN01'));
    const snap = await getDocs(q);

    if (!snap.empty) {
      console.log('✅ Empresa HMB-ADMIN01 já existe no Firestore');
      const empresa = snap.docs[0].data();
      console.log('Nome:', empresa.nomeEmpresa);
      console.log('ID:', snap.docs[0].id);
      return;
    }

    // Criar empresa
    const empresaRef = await addDoc(collection(window.$db, 'empresas'), {
      nomeEmpresa: 'HMB TRANSPORTES',
      codigoVinculacao: 'HMB-ADMIN01',
      adminUid: 'admin-placeholder',
      ativo: true,
      createdAt: serverTimestamp()
    });

    console.log('✅ Empresa criada no Firestore!');
    console.log('ID:', empresaRef.id);
    console.log('Nome: HMB TRANSPORTES');
    console.log('Código de vinculação: HMB-ADMIN01');
    console.log('\nUse este código para vincular administradores e motoristas.');
  } catch (error) {
    console.error('❌ Erro ao criar empresa:', error);
  }
})();
