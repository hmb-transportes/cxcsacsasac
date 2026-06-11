// Script para inicializar empresa no Firestore
// Execute este script no console do navegador após o Firebase estar inicializado

async function initEmpresa() {
  if (!window.$db || !window.$firebase) {
    console.error('Firebase não inicializado');
    return;
  }

  const { collection, addDoc, serverTimestamp, query, where, getDocs } = window.$firebase;

  try {
    // Verificar se empresa já existe
    const q = query(collection(window.$db, 'empresas'), where('codigoVinculacao', '==', 'HMB-ADMIN01'));
    const snap = await getDocs(q);

    if (!snap.empty) {
      console.log('Empresa HMB-ADMIN01 já existe no Firestore');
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

    console.log('✅ Empresa criada no Firestore com ID:', empresaRef.id);
    console.log('Código de vinculação: HMB-ADMIN01');
  } catch (error) {
    console.error('❌ Erro ao criar empresa:', error);
  }
}

// Para executar: initEmpresa();
