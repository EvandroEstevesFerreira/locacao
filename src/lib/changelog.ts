// Histórico de versões do Loca (fonte única, client-safe).
// Ao concluir qualquer alteração: bump APP_VERSION, adicione um Release no topo
// de CHANGELOG e replique um resumo em CHANGELOG.md + package.json (ver AGENTS.md).

export type TipoMudanca = "novo" | "melhoria" | "correcao" | "seguranca";

export type Mudanca = { tipo: TipoMudanca; texto: string };

export type Release = {
  versao: string; // SemVer, ex.: "0.6.0"
  data: string; // ISO 'yyyy-mm-dd'
  titulo: string;
  mudancas: Mudanca[];
};

/** Versão atual do sistema (mantenha em sincronia com package.json). */
export const APP_VERSION = "0.121.2";

export const TIPO_MUDANCA_INFO: Record<
  TipoMudanca,
  { label: string; variant: "default" | "secondary" | "outline" | "destructive" }
> = {
  novo: { label: "Novo", variant: "default" },
  melhoria: { label: "Melhoria", variant: "secondary" },
  correcao: { label: "Correção", variant: "outline" },
  seguranca: { label: "Segurança", variant: "destructive" },
};

/** Releases, do mais recente para o mais antigo. */
export const CHANGELOG: Release[] = [
  {
    versao: "0.121.2",
    data: "2026-12-14",
    titulo: "Novo endereço do Mega",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "A consulta de pagamentos no Mega passou a usar o novo endereço do ERP, que mudou de servidor. Sem isso, a seção \"No Mega\" e a fila de conciliação deixariam de ser atualizadas.",
      },
    ],
  },
  {
    versao: "0.121.1",
    data: "2026-11-30",
    titulo: "Os e-mails automáticos estão pausados",
    mudancas: [
      {
        tipo: "melhoria",
        texto:
          "Os avisos de imóveis também deixaram de ser enviados por e-mail. Por ora, o Loca não envia nenhum e-mail automático; os vencimentos continuam aparecendo nas telas.",
      },
    ],
  },
  {
    versao: "0.121.0",
    data: "2026-10-23",
    titulo: "Por ora, só os avisos de imóveis saem por e-mail",
    mudancas: [
      {
        tipo: "melhoria",
        texto:
          "Dos sete tipos de aviso, apenas os três de imóveis continuam sendo enviados: fim de contrato, reajuste e imóvel sem contrato vigente. Devolução, fim de contrato de equipamento, pagamento, certificado e renovação de serviço seguem aparecendo nas telas, mas não geram e-mail.",
      },
      {
        tipo: "melhoria",
        texto:
          "O relatório diário, o aviso semanal de avanço e os indicadores quinzenais deixaram de ser enviados automaticamente.",
      },
    ],
  },
  {
    versao: "0.120.2",
    data: "2026-10-23",
    titulo: "A cobrança automática de assinatura foi pausada",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "O aviso diário de termos sem assinatura estava disparando dezenas de e-mails por manhã, porque 94 termos venceram o prazo ao mesmo tempo. A cobrança automática foi pausada até a fila ser resolvida — a tela de termos continua mostrando quais estão pendentes.",
      },
    ],
  },
  {
    versao: "0.120.1",
    data: "2026-09-23",
    titulo: "A busca do Ctrl+K deixa de chamar todo centro de custo de “Obra”",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Na busca rápida (Ctrl+K), departamentos e grupos apareciam sob o rótulo “Obras”. Agora cada resultado diz o que é: Obra, Departamento ou Grupo.",
      },
    ],
  },
  {
    versao: "0.120.0",
    data: "2026-09-17",
    titulo: "Servi\u00e7os e licen\u00e7as de TI, com rateio por centro de custo",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "Nova tela Servi\u00e7os e licen\u00e7as, no grupo TI: assinaturas, licen\u00e7as de software, link de internet e antiv\u00edrus \u2014 tudo que a empresa paga todo m\u00eas e n\u00e3o \u00e9 equipamento.",
      },
      {
        tipo: "novo",
        texto:
          "Cada licen\u00e7a \u00e9 atribu\u00edda a uma pessoa, e o custo cai no centro de custo em que ela est\u00e1 lotada. Se a pessoa muda de departamento, o custo acompanha sozinho.",
      },
      {
        tipo: "novo",
        texto:
          "As licen\u00e7as que ningu\u00e9m usa aparecem numa linha pr\u00f3pria, em destaque, com quanto custam por m\u00eas. Elas n\u00e3o s\u00e3o diluídas entre os departamentos \u2014 diluídas, ningu\u00e9m as veria.",
      },
      {
        tipo: "novo",
        texto:
          "O aviso semanal por e-mail passa a incluir renova\u00e7\u00e3o de servi\u00e7o. Quando o contrato renova automaticamente, ele avisa para voc\u00ea decidir se cancela; quando n\u00e3o renova, avisa para voc\u00ea decidir se renova.",
      },
      {
        tipo: "melhoria",
        texto:
          "A tela mostra quando foi a \u00faltima confer\u00eancia contra o provedor e avisa depois de 90 dias. Um n\u00famero de licen\u00e7as ociosas desatualizado \u00e9 pior que nenhum \u2014 algu\u00e9m cancela assinatura em cima dele.",
      },
      {
        tipo: "novo",
        texto:
          "Trilha de treinamento nova, com cinco aulas e question\u00e1rio, cobrindo desde o cadastro at\u00e9 a leitura do rateio.",
      },
    ],
  },
  {
    versao: "0.119.0",
    data: "2026-09-17",
    titulo: "Os departamentos entram, e o Loca passa a falar a lingua do Mega",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "A tela de Obras agora se chama Centros de custo e aceita os departamentos da empresa \u2014 Diretoria, Engenharia, Comercial, Dep\u00f3sito e Administra\u00e7\u00e3o \u2014, al\u00e9m das obras.",
      },
      {
        tipo: "novo",
        texto:
          "As 11 \u201cfrentes de servi\u00e7o\u201d que estavam dentro da obra 800 viram departamentos de verdade, agrupadas nos 6 centros de custo que a folha usa. Nenhum cadastro foi perdido.",
      },
      {
        tipo: "novo",
        texto:
          "Obras e departamentos passam a ficar sob os tr\u00eas grupos do Mega: Sistenge, Custo Direto Operacional e Contratos de Manuten\u00e7\u00e3o. A lista mostra cada um recuado sob o seu grupo.",
      },
      {
        tipo: "novo",
        texto:
          "Cada centro de custo guarda o n\u00famero do projeto e o do centro de custo do Mega em campos separados \u2014 s\u00e3o duas classifica\u00e7\u00f5es diferentes l\u00e1, e agora s\u00e3o duas aqui tamb\u00e9m.",
      },
      {
        tipo: "novo",
        texto:
          "Equipamento, contrato, termo de responsabilidade, im\u00f3vel, estoque e lan\u00e7amento financeiro j\u00e1 podem ser vinculados a um departamento. O notebook do RH finalmente tem onde ficar.",
      },
      {
        tipo: "melhoria",
        texto:
          "Departamento n\u00e3o tem prazo, avan\u00e7o f\u00edsico, frente de servi\u00e7o, or\u00e7amento nem fechamento mensal \u2014 esses campos n\u00e3o aparecem para ele, e o sistema n\u00e3o os aceita por nenhum caminho.",
      },
      {
        tipo: "melhoria",
        texto:
          "O aviso semanal de avan\u00e7o por e-mail passa a cobrar apenas as obras. Antes, um departamento cadastrado como obra receberia cobran\u00e7a de percentual toda semana.",
      },
      {
        tipo: "melhoria",
        texto:
          "Quem tinha o link antigo continua chegando: /obras segue funcionando, e /centros-custo leva para a mesma tela.",
      },
    ],
  },
  {
    versao: "0.118.0",
    data: "2026-09-17",
    titulo: "O Ctrl+K agora acha registro, não só página",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "A busca rápida (Ctrl+K) passa a encontrar obras, fornecedores, equipamentos, funcionários, contratos e imóveis pelo nome ou pelo código, além das páginas e ações de sempre.",
      },
      {
        tipo: "novo",
        texto:
          "Buscar sem acento funciona: digitar “joao” encontra “João”, e “imovel” encontra “Imóvel”.",
      },
      {
        tipo: "novo",
        texto:
          "O equipamento é encontrado por patrimônio, número de série, service tag e também pelo modelo — procurar “betoneira” traz as betoneiras.",
      },
      {
        tipo: "seguranca",
        texto:
          "A busca só mostra o que você já poderia ver navegando: respeita a sua obra, a sua organização e os módulos liberados para o seu perfil.",
      },
    ],
  },
  {
    versao: "0.117.0",
    data: "2026-09-17",
    titulo: "Departamentos entram no sistema, ao lado das obras",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "A tela de Obras agora se chama Centros de custo e aceita os departamentos da empresa — Engenharia, Comercial, Financeiro, RH, TI e os demais —, além das obras. Cada um tem sua própria coluna Tipo na lista.",
      },
      {
        tipo: "melhoria",
        texto:
          "“800 — Administração” e “686 — CPQ03 Manutenção” passam a constar como departamentos: nenhum dos dois é obra com prazo, e os campos de avanço físico e fechamento mensal deixam de aparecer para eles.",
      },
      {
        tipo: "novo",
        texto:
          "Um departamento pode ficar abaixo de outro (o RH dentro do Administrativo, por exemplo), e a lista mostra o setor recuado sob o seu departamento.",
      },
      {
        tipo: "novo",
        texto:
          "Equipamento, contrato, termo de responsabilidade, imóvel, movimento de estoque e lançamento financeiro já podem ser vinculados a um departamento. O notebook do RH finalmente tem onde ficar.",
      },
      {
        tipo: "melhoria",
        texto:
          "Departamento não tem prazo, avanço físico, frente de serviço, orçamento de locação nem fechamento mensal — esses campos simplesmente não aparecem para ele, e o sistema não os aceita por nenhum caminho.",
      },
      {
        tipo: "melhoria",
        texto:
          "O aviso semanal de avanço por e-mail passa a cobrar apenas as obras. Antes, um departamento cadastrado como obra receberia cobrança de percentual toda semana.",
      },
      {
        tipo: "melhoria",
        texto:
          "Quem tinha o link antigo continua chegando: /obras segue funcionando, e /centros-custo leva para a mesma tela.",
      },
    ],
  },
  {
    versao: "0.116.2",
    data: "2026-09-17",
    titulo: "O título da tela de entrada volta a aparecer",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Para quem usa o computador em modo escuro, o nome “Loca” sumia no topo da tela de entrada: ficava branco sobre o fundo claro. Agora aparece para todo mundo.",
      },
    ],
  },
  {
    versao: "0.116.1",
    data: "2026-09-17",
    titulo: "A tela de entrada volta a ser clara",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Para quem usa o computador em modo escuro, a tela de entrada aparecia escura, com o subtítulo e o rodapé quase ilegíveis. Ela volta a ser clara para todo mundo, como foi desenhada.",
      },
    ],
  },
  {
    versao: "0.116.0",
    data: "2026-09-16",
    titulo: "A movimentação da peça, revisada de ponta a ponta",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Encerrar ou cancelar um termo deixa de amarrar a volta da peça ao documento que acabou de perder a validade — era o que produzia termo encerrado com a peça ainda constando em aberto.",
      },
      {
        tipo: "correcao",
        texto:
          "Entregar uma peça que estava com uma pessoa direto para uma obra não registra mais uma passagem de menos de um dia pelo almoxarifado, que nunca aconteceu.",
      },
      {
        tipo: "melhoria",
        texto:
          "O card \"Situação da peça\" passa a oferecer só o que uma pessoa decide: baixar, marcar como perdida e desfazer. \"Em manutenção\" agora vem de mandar a peça ao fornecedor pelo card \"Movimentar\", e não mais de digitar.",
      },
      {
        tipo: "melhoria",
        texto:
          "A peça consertada pode voltar da oficina direto para a obra, num movimento só. E quando a movimentação é recusada, a mensagem diz o que fazer em vez de falar de um termo que você não mencionou.",
      },
      {
        tipo: "melhoria",
        texto:
          "A pergunta \"como ela volta\" (disponível, baixada ou perdida) aparece em toda devolução ao almoxarifado, e não só quando a peça vinha de uma pessoa.",
      },
    ],
  },
  {
    versao: "0.115.0",
    data: "2026-09-16",
    titulo: "O card Movimentar vira a porta única",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "O card \"Movimentar\", na ficha da peça, ganha o destino Funcionário e a devolução assinada — antes espalhados em três lugares diferentes.",
      },
      {
        tipo: "melhoria",
        texto:
          "A tela antiga de transferência de peça foi desativada — todo movimento agora passa pelo card \"Movimentar\", inclusive pelas mesmas verificações de segurança.",
      },
      {
        tipo: "melhoria",
        texto:
          "Na ficha da peça, o campo Observações avisa quando o texto pode vir da carga inicial da planilha e lembra que o histórico de custódia é a fonte atual.",
      },
    ],
  },
  {
    versao: "0.114.0",
    data: "2026-09-16",
    titulo: "A devolução deixa de apontar para o termo da entrega",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Devolver uma peça não amarra mais a posse dela no almoxarifado ao termo que estava sendo encerrado, o que deixava o termo marcado como encerrado com a posse ainda aberta.",
      },
    ],
  },
  {
    versao: "0.113.1",
    data: "2026-09-16",
    titulo: "Ajustes na conciliação com o Mega",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Confirmar uma baixa pela conciliação não altera mais o número da nota fiscal do lançamento. O número que vem do Mega costuma ser genérico e apagava o que tinha sido digitado à mão.",
      },
      {
        tipo: "correcao",
        texto:
          "A fila de conciliação podia aparecer sempre vazia, sem aviso nenhum, por causa de como os valores chegavam do banco.",
      },
      {
        tipo: "melhoria",
        texto:
          "A conciliação ganhou entrada no menu e um botão na tela do Financeiro — antes só dava para chegar nela pelo endereço.",
      },
      {
        tipo: "melhoria",
        texto:
          "Uma falha ao propor as sugestões não interrompe mais a sincronização diária com o Mega das demais organizações.",
      },
    ],
  },
  {
    versao: "0.113.0",
    data: "2026-09-16",
    titulo: "Conciliação da baixa com o Mega",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "O Loca agora mostra o que o Mega já pagou e ainda não tem baixa no sistema, com uma sugestão de qual lançamento cada pagamento resolve.",
      },
      {
        tipo: "novo",
        texto:
          "Cada sugestão vem com o motivo do sistema ter apontado aquele lançamento, e mostra a diferença quando o valor pago não bate com o esperado — para você saber se é multa, juro ou desconto.",
      },
      {
        tipo: "novo",
        texto:
          "Nada é baixado sozinho: você confirma ou recusa cada sugestão com um clique. Recusou por engano? A sugestão volta para a fila pelo botão Devolver à fila.",
      },
    ],
  },
  {
    versao: "0.112.2",
    data: "2026-09-11",
    titulo: "Documentação do Mega alinhada ao que foi medido",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Ajustes internos na documentação da integração com o Mega. Nada muda no que você vê nas telas.",
      },
    ],
  },
  {
    versao: "0.112.1",
    data: "2026-09-11",
    titulo: "A conexão com o Mega ficou mais resistente",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "A conexão com o Mega passou a respeitar o prazo de validade que o próprio ERP informa, em vez de supor duas horas. Isso evita falhas intermitentes no fim da sincronização da manhã.",
      },
      {
        tipo: "melhoria",
        texto:
          "Consulta ao Mega que demore demais agora é interrompida em 30 segundos, para que uma rota lenta não consuma a sincronização inteira.",
      },
    ],
  },
  {
    versao: "0.112.0",
    data: "2026-09-11",
    titulo: "O Mega passa a dizer QUANDO a conta foi paga",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "Na seção \"No Mega\", o título já quitado mostra o dia do pagamento, e não mais só a etiqueta \"Pago\". A data é a de prorrogação do ERP, que é a que o financeiro usa para pagar.",
      },
      {
        tipo: "melhoria",
        texto:
          "Título ainda em aberto continua mostrando \"pagar em\", com a data prevista — antes as duas situações usavam o mesmo texto.",
      },
    ],
  },
  {
    versao: "0.111.1",
    data: "2026-09-11",
    titulo: "Contratos do ERP na tela do contrato",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "A tela do contrato mostra os contratos que o Mega tem com aquele fornecedor naquela obra: quanto foi contratado, quanto já foi medido e quanto sobra de saldo.",
      },
    ],
  },
  {
    versao: "0.110.0",
    data: "2026-09-11",
    titulo: "Códigos das contas de consumo",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "O imóvel passou a ter os códigos das contas de consumo — a instalação da luz, o RGI da água, o contrato da internet. É por eles que o Loca reconhece a conta paga no Mega.",
      },
      {
        tipo: "novo",
        texto:
          "Conta de consumo paga no Mega passa a aparecer ligada ao imóvel certo, sem depender de valor nem de data.",
      },
    ],
  },
  {
    versao: "0.109.0",
    data: "2026-09-11",
    titulo: "Imobiliária que recebe por vários imóveis",
    mudancas: [
      {
        tipo: "correcao",
        texto:
          "Quando o mesmo locador recebe o aluguel de vários imóveis, a seção “No Mega” agora avisa e mostra por quantos ele recebe — antes os títulos de todos iam parar num imóvel só.",
      },
    ],
  },
  {
    versao: "0.108.1",
    data: "2026-09-10",
    titulo: "Aluguel de imóvel no Mega",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "A tela do imóvel ganhou a seção “No Mega”, com os pagamentos do aluguel: o que já foi pago, o que está em aberto e o que está atrasado.",
      },
      {
        tipo: "novo",
        texto:
          "O cadastro do imóvel passou a ter o CPF ou CNPJ do locador. É por ele que o Loca encontra os pagamentos no Mega, com um botão que faz a busca.",
      },
      {
        tipo: "melhoria",
        texto:
          "A busca diária no Mega ficou muito mais leve: passou de 74 consultas por dia para 2.",
      },
      {
        tipo: "correcao",
        texto:
          "Excluir um imóvel passou a encerrar os contratos dele. Contratos de imóveis excluídos estavam somando R$ 8.500/mês de aluguel que não existe.",
      },
    ],
  },
  {
    versao: "0.107.0",
    data: "2026-09-10",
    titulo: "A data de pagar é a prorrogada",
    mudancas: [
      {
        tipo: "melhoria",
        texto:
          "Na seção “No Mega”, cada título mostra a data em que deve ser pago — a prorrogada, quando o financeiro renegociou. A data original aparece embaixo, só quando houve adiamento.",
      },
      {
        tipo: "novo",
        texto:
          "O total atrasado ganhou destaque próprio, e cada título diz se está pago, a vencer, vencendo hoje ou atrasado.",
      },
    ],
  },
  {
    versao: "0.106.1",
    data: "2026-09-10",
    titulo: "O Loca passa a ver os pagamentos do Mega",
    mudancas: [
      {
        tipo: "novo",
        texto:
          "Na tela do contrato, a seção “No Mega” mostra os títulos a pagar do fornecedor no ERP: o que já foi pago, o que segue em aberto e quando o dado foi copiado.",
      },
      {
        tipo: "novo",
        texto:
          "Os dados do Mega são atualizados sozinhos todo dia às 7h30.",
      },
      {
        tipo: "correcao",
        texto:
          "A primeira busca no Mega voltou vazia porque o ERP não aceita consulta de mais de dois anos. A busca passou a ser feita em duas partes.",
      },
    ],
  },
  {
    versao: "0.105.2",
    data: "2026-09-10",
    titulo: "Consulta de pagamentos no Mega",
    mudancas: [
      {
        tipo: "melhoria",
        texto:
          "Agora dá para conferir no Mega, pelo código do fornecedor, quais parcelas de uma locação já foram pagas e quais seguem em aberto.",
      },
    ],
  },
  {
    versao: "0.105.1",
    data: "2026-09-10",
    titulo: "O valor do contrato agora salva",
    mudancas: [
      { tipo: "correcao", texto: "Salvar o contrato com o valor total preenchido devolvia “Invalid input”, com o campo digitado corretamente. O sistema recusava o próprio dado depois de convertê-lo." },
      { tipo: "seguranca", texto: "A varredura que existia justamente para pegar esse tipo de erro não cobria o campo novo. Agora cobre — e foi ela que apontou o defeito antes do conserto." },
    ],
  },
  {
    versao: "0.105.0",
    data: "2026-09-10",
    titulo: "O contrato confere consigo mesmo",
    mudancas: [
      { tipo: "novo", texto: "O contrato ganhou o campo do valor total previsto, digitado do documento. Com ele, a tela mostra três números: o contratado, o comprometido pelos itens até o fim do contrato, e o que já correu até hoje." },
      { tipo: "novo", texto: "O sistema avisa quando os itens cadastrados não somam o valor do contrato — para mais ou para menos, com a diferença em reais. Cadastrar seis aparelhos onde o contrato prevê sete passava despercebido até alguém conferir no papel." },
      { tipo: "melhoria", texto: "O valor unitário aceita quatro casas decimais. Contrato de locação usa três (R$ 156,667 no 1726), e com duas o total do cadastro divergia do documento por centavos — o suficiente para a conferência acusar todo contrato e ninguém mais olhar para ela." },
      { tipo: "melhoria", texto: "A lista de itens do contrato vem agrupada por categoria. Vinte e nove itens soltos numa lista fazem procurar; agrupados, você cai na seção certa de olho." },
      { tipo: "melhoria", texto: "A tela de Itens abre com os grupos recolhidos, como a Frota. Buscar ou filtrar por tipo abre sozinho; escolher categoria no menu não, porque ali é navegação e não busca." },
    ],
  },
  {
    versao: "0.104.0",
    data: "2026-09-10",
    titulo: "Vários contatos por fornecedor",
    mudancas: [
      { tipo: "novo", texto: "O fornecedor passa a ter quantos contatos precisar, cada um com cargo e telefone, e um marcado como principal. Fornecedor de verdade tem o comercial, o do faturamento e o do galpão — e quem liga precisa saber para qual dos três." },
      { tipo: "novo", texto: "O telefone aparece sempre no mesmo formato: +55 (11) 94707-1104. O que estava gravado foi convertido, inclusive os que vieram sem o código do país." },
      { tipo: "melhoria", texto: "A tela de edição mostra o nome do fornecedor no título, com “Editar fornecedor” embaixo. Quem abre a tela já sabe que veio editar; o que precisa confirmar é de quem é o cadastro." },
      { tipo: "melhoria", texto: "O contato que já estava cadastrado virou o primeiro da lista, marcado como principal. Ninguém precisa redigitar nada." },
      { tipo: "seguranca", texto: "O e-mail que recebe romaneio e termo de devolução continua sendo o da empresa, e não o de uma pessoa. Amarrá-lo a um contato faria o documento parar de chegar no dia em que essa pessoa saísse." },
    ],
  },
  {
    versao: "0.103.1",
    data: "2026-09-10",
    titulo: "Os 37 fornecedores com código do Mega",
    mudancas: [
      { tipo: "correcao", texto: "Todos os 37 fornecedores estão com o código do Mega preenchido. Dois tiveram razão social e CNPJ corrigidos a partir do próprio Mega: “Voke SA” era SUPRISUL LOCACAO E SERVICO LTDA, e “A2 WORKS” era WORKS INFORMATICA COMERCIAL LTDA." },
    ],
  },
  {
    versao: "0.103.0",
    data: "2026-09-10",
    titulo: "O código do fornecedor no Mega",
    mudancas: [
      { tipo: "novo", texto: "O cadastro de fornecedor ganhou o campo Código no Mega. É por ele que a nota daqui encontra o título de lá — o nome da empresa não serve, porque muda de grafia entre os dois sistemas." },
      { tipo: "novo", texto: "34 dos 38 fornecedores já estão com o código preenchido, buscado no próprio Mega pelo CNPJ. A lista mostra a coluna e a busca aceita o número." },
      { tipo: "seguranca", texto: "Dois cadastros não podem apontar para o mesmo código do Mega: seriam a mesma empresa duas vezes, e a conciliação somaria dois fornecedores num título só. Ao contrário do CNPJ, que apenas avisa, aqui o sistema recusa e explica o que fazer." },
    ],
  },
  {
    versao: "0.102.1",
    data: "2026-09-10",
    titulo: "O histórico de custódia volta a caber numa tela",
    mudancas: [
      { tipo: "melhoria", texto: "O histórico de custódia recolhe as posses de termos cancelados. Elas continuam no sistema, a um clique — mas saem da primeira leitura, onde viraram ruído depois do mutirão de regularização." },
      { tipo: "seguranca", texto: "A posse ABERTA nunca é recolhida, mesmo vinda de termo cancelado. Escondê-la seria a pior falha possível dessa tela: a peça está com alguém, e o histórico diria que não está com ninguém." },
    ],
  },
  {
    versao: "0.102.0",
    data: "2026-09-10",
    titulo: "Transferir custódia de uma pessoa para outra",
    mudancas: [
      { tipo: "novo", texto: "Novo botão “Transferir custódia” na página da peça, quando ela está com alguém. Ele registra a devolução de quem entrega e leva direto ao termo de quem recebe, já preenchido. Antes era preciso caçar o termo ativo na lista de Termos." },
      { tipo: "novo", texto: "A devolução pode ser registrada sem assinatura, com o motivo escrito — quem foi desligado não volta para assinar, e era justamente esse o caso que ficava sem registro. O documento mostra que não foi assinado." },
      { tipo: "novo", texto: "Ao informar para quem a peça vai, ela guarda o lembrete “entrega pendente” com um botão que retoma de onde parou. Não é reserva: se outra pessoa levar antes, o lembrete some sozinho." },
      { tipo: "melhoria", texto: "O número do termo no histórico de custódia virou link. Quem precisava do termo tinha de ir procurá-lo na lista com o número na cabeça." },
    ],
  },
  {
    versao: "0.101.0",
    data: "2026-09-10",
    titulo: "Quem vê o parque de máquinas",
    mudancas: [
      { tipo: "seguranca", texto: "O módulo Frota passou a ser conferido também na hora de GRAVAR. Antes só a navegação era barrada: quem tivesse a Frota desmarcada e uma aba aberta continuava movimentando peça, lançando certificado e excluindo ordem de reparo." },
      { tipo: "seguranca", texto: "Três relatórios listam patrimônio da frota, com o número da peça. Eles somem para quem não tem o módulo — na tela, no PDF e no Excel. Restringir a tela e deixar a mesma informação sair por um arquivo seria proteger a porta e esquecer a janela." },
      { tipo: "seguranca", texto: "A Frota nega quando não consegue conferir. O resto do sistema continua deixando passar em caso de falha de leitura — para não trancar ninguém à toa —, mas um módulo que existe para ser restrito não pode abrir por um soluço de rede." },
      { tipo: "melhoria", texto: "No cadastro do usuário, os módulos agora vêm agrupados por assunto, com marcar e desmarcar o grupo inteiro num clique. Frota, Itens e Termos ficam juntos: são onde a peça está, o catálogo dela e quem assinou por ela." },
    ],
  },
  {
    versao: "0.100.0",
    data: "2026-09-09",
    titulo: "A planilha de coleta volta para dentro do sistema",
    mudancas: [
      { tipo: "novo", texto: "A planilha de coleta preenchida pela obra ou por Suprimentos agora entra no sistema de uma vez: contrato, equipamentos, valores e o PDF do contrato anexado ao registro. Antes a planilha voltava preenchida e alguem digitava contrato por contrato na tela." },
      { tipo: "novo", texto: "A locação de ar-condicionado da obra 691 — Racional Garoa entrou pelo caminho novo: contrato 1726 da 5I, 9 aparelhos, R$ 2.038,56 por mês, com o contrato em PDF anexado." },
      { tipo: "seguranca", texto: "A importação recusa a planilha inteira quando o valor da locação está em branco ou a data de retirada está no futuro, em vez de gravar o que pode. Valor em branco entraria como locação de graça e a obra fecharia o custo com o número errado; retirada no futuro faria constar como não entregue um equipamento que está em campo. A primeira planilha recebida tinha o segundo caso nas duas linhas." },
      { tipo: "melhoria", texto: "Quando o fornecedor cobra com mais casas decimais do que o sistema guarda, a importação avisa quanto a linha vai divergir da fatura. No contrato 1726 são três centavos por mês — pequenos, mas quem conferisse o relatório contra a fatura iria procurar o erro no lugar errado." },
    ],
  },
  {
    versao: "0.99.2",
    data: "2026-09-09",
    titulo: "Saber qual versao esta no ar",
    mudancas: [
      { tipo: "melhoria", texto: "Uma consulta de serviço passa a responder qual versão e qual commit estão rodando em produção. Três investigações se perderam hoje na mesma pergunta — o conserto não aparecia porque o deploy ainda não tinha propagado, e descobrir isso dependia de alguém olhar o rodapé da tela." },
    ],
  },
  {
    versao: "0.99.1",
    data: "2026-09-09",
    titulo: "O nome de quem está com a peça, ao lado do modelo",
    mudancas: [
      { tipo: "melhoria", texto: "O nome de quem está com o equipamento saiu da ponta direita e foi para junto do modelo — que é como se lê a linha: este patrimônio, deste modelo, está com fulano. Antes o modelo esticava, abria um vazio no meio e jogava o nome longe do equipamento a que se refere." },
      { tipo: "melhoria", texto: "Com quem está e onde está viraram duas colunas fixas. Antes eram a mesma coluna alternando conforme a categoria, e por isso Todas e TI mostravam o mesmo conjunto com informações diferentes." },
    ],
  },
  {
    versao: "0.99.0",
    data: "2026-09-09",
    titulo: "A Frota abre recolhida",
    mudancas: [
      { tipo: "melhoria", texto: "Os grupos de equipamento na Frota abrem recolhidos, mostrando só o cabeçalho com as contagens. Com 96 notebooks num grupo, a tela abria numa parede de linhas e o segundo grupo ficava fora da primeira dobra." },
      { tipo: "melhoria", texto: "Buscar ou filtrar abre os grupos sozinho. Recolhido com busca ativa esconderia justamente o que se procurou. Escolher uma categoria no menu não abre — ali é navegação, não busca." },
      { tipo: "melhoria", texto: "Uma seta no cabeçalho mostra que o grupo abre e fecha. Sem ela, cabeçalho recolhido parece linha morta." },
    ],
  },
  {
    versao: "0.98.1",
    data: "2026-09-09",
    titulo: "Tres consertos no mutirao, e a limpeza dos duplicados",
    mudancas: [
      { tipo: "correcao", texto: "O mutirão reemitia as mesmas peças a cada clique, porque a tela não limpava a seleção entre rodadas. Isso gerou 48 termos duplicados — uma peça chegou a ter quatro. Os 48 foram cancelados, com o motivo registrado, e a custódia das 95 peças ficou intacta." },
      { tipo: "correcao", texto: "A tela dizia que os e-mails foram para a caixa de teste sem ter base para isso. Agora ela conta o que aconteceu: quantos termos saíram, quantas peças foram ignoradas por já terem dono, e o motivo exato quando a via por e-mail não sai." },
      { tipo: "correcao", texto: "O nome de quem está com a peça aparece na lista da Frota em qualquer categoria, inclusive em Todas. Antes ele só surgia depois de clicar numa categoria — e como todas as peças são de TI, as duas telas mostravam o mesmo conjunto com informações diferentes." },
      { tipo: "seguranca", texto: "Peça que já tem dono registrado não entra numa nova emissão, agora conferido no servidor. É a segunda barreira contra o duplicado: a primeira é a tela limpar a seleção." },
    ],
  },
  {
    versao: "0.98.0",
    data: "2026-09-09",
    titulo: "Regularizar a custódia emitindo os termos",
    mudancas: [
      { tipo: "novo", texto: "O mutirão de custódia passa a emitir os termos de responsabilidade. Cada funcionário recebe um termo com as peças dele, a via em PDF e o link para assinar — e é a emissão que registra quem está com cada máquina." },
      { tipo: "novo", texto: "Um termo por pessoa, não por peça. Quem levou três máquinas no mesmo dia recebe um documento, não três." },
      { tipo: "seguranca", texto: "A emissão em lote só funciona com o modo de teste de e-mail ligado, e o servidor recusa se estiver desligado. Emitir 50 termos manda 50 e-mails a 50 pessoas, e e-mail enviado não volta — a trava não depende de alguém ter conferido a configuração antes de clicar." },
      { tipo: "melhoria", texto: "Doze peças por rodada, com o contador de quantas faltam. Cada termo gera um PDF, e cinquenta de uma vez estourariam o tempo do servidor deixando metade emitida sem ninguém saber quais." },
      { tipo: "melhoria", texto: "A obra só entra no termo quando todas as peças da pessoa estão na mesma obra. Escolher uma das duas poria no documento uma obra que não vale para metade dos itens." },
    ],
  },
  {
    versao: "0.97.1",
    data: "2026-09-09",
    titulo: "A tela de custódia parou de prometer o que não fazia",
    mudancas: [
      { tipo: "correcao", texto: "O botão “Registrar custódias” falhava em todas as peças, com uma mensagem que não dizia por quê. O motivo é de projeto: quem está com o equipamento se registra emitindo o termo de responsabilidade, porque é o termo que responde por quem recebeu a máquina." },
      { tipo: "melhoria", texto: "A tela passa a ser de conferência e diz isso com clareza. A lista de casamentos entre a planilha e o cadastro continua ali — é ela que a emissão dos termos vai usar." },
      { tipo: "seguranca", texto: "Um teste passa a impedir que qualquer tela volte a tentar registrar posse de funcionário sem termo. O banco já recusava; agora a reprovação acontece antes de publicar, e não na frente do usuário." },
    ],
  },
  {
    versao: "0.97.0",
    data: "2026-09-09",
    titulo: "Com quem está cada máquina",
    mudancas: [
      { tipo: "novo", texto: "A lista da Frota mostra o nome de quem está com o equipamento, ao lado do modelo. A coluna já existia reservada para isso e dizia “sem responsável” porque o sistema não sabia: 2 das 95 peças em uso tinham dono registrado." },
      { tipo: "novo", texto: "Nova tela “Regularizar custódia” lê o nome que ficou na planilha de coleta, propõe o funcionário do cadastro e espera sua confirmação. Das 95 peças, 89 casam automaticamente, 5 têm mais de um candidato e 1 precisa ser escolhida à mão." },
      { tipo: "seguranca", texto: "O casamento de nomes nunca adivinha. “Lui” não casa com “Luis”, e primeiro nome sozinho não casa com ninguém — num cadastro de 509 pessoas, atribuir equipamento por palpite é cobrar alguém por algo que nunca recebeu." },
      { tipo: "melhoria", texto: "A proposta automática vem marcada; a ambígua e a que não casou vêm em branco. Confirmar o que não se leu é o mesmo que adivinhar." },
      { tipo: "melhoria", texto: "O aviso “peças em uso sem termo assinado” ganhou o botão Regularizar. Antes ele mostrava o problema e deixava você procurando onde arrumar." },
      { tipo: "correcao", texto: "Duas fichas do mesmo funcionário aparecem com CPF e e-mail ao escolher, para dar para distinguir uma da outra. Há 8 nomes duplicados no cadastro, com 16 fichas." },
    ],
  },
  {
    versao: "0.96.0",
    data: "2026-09-09",
    titulo: "Emitir agora, assinar depois",
    mudancas: [
      { tipo: "novo", texto: "A assinatura do funcionário passou a ser opcional na emissão. O equipamento sai hoje e o traço vem depois — antes era impossível emitir sem a assinatura na tela." },
      { tipo: "novo", texto: "Emitindo sem assinatura, o funcionário recebe a via em PDF com o link para assinar pelo celular no mesmo e-mail. E o e-mail muda de tom: em vez de “guarde a sua cópia”, ele pede a assinatura." },
      { tipo: "novo", texto: "O sistema cobra a cada 3 dias até assinar, com um link novo em cada aviso — e revogando o anterior, para nunca haver dois links válidos e a dúvida de qual usar." },
      { tipo: "novo", texto: "Um resumo periódico lista todos os termos sem assinatura, dizendo em cada linha se a cobrança saiu ou o que falta no cadastro (e-mail não conferido, CPF ausente). É a lista de quem você precisa cobrar pessoalmente." },
      { tipo: "novo", texto: "Termo emitido sem assinatura aparece com o selo “Sem assinatura” na lista, e o PDF sai com tarja dizendo que a assinatura do funcionário ainda não foi colhida." },
      { tipo: "seguranca", texto: "Um termo não pode mais receber duas assinaturas da mesma pessoa no mesmo momento. Sem isso, dois links usados ao mesmo tempo deixariam o PDF com duas linhas para uma pessoa, e quem confere não saberia qual traço vale." },
      { tipo: "melhoria", texto: "Emitir sem assinatura avisa antes, na tela, o que vai acontecer: o termo vale, as peças passam para “em uso”, e a cobrança começa." },
    ],
  },
  {
    versao: "0.95.0",
    data: "2026-09-09",
    titulo: "De quem é a peça locada",
    mudancas: [
      { tipo: "novo", texto: "A peça de terceiro ganhou a seção Locação: mostra a empresa responsável e o contrato sob o qual ela está na obra, com link. Antes o dono vivia em texto livre nas observações." },
      { tipo: "novo", texto: "Dá para amarrar a peça ao contrato pela tela dela. O seletor só oferece contrato que tenha linha em aberto do mesmo item sem peça vinculada — e, quando não houver nenhuma, diz o que falta em vez de mostrar lista vazia." },
      { tipo: "novo", texto: "Enquanto o contrato não existir no Loca, você informa a empresa à mão e a tela mostra “(informado no cadastro, sem contrato)”. Ao amarrar o contrato, essa informação é substituída — e o aviso diz de quem era, se divergia." },
      { tipo: "seguranca", texto: "A mesma peça não pode mais constar em dois contratos em aberto ao mesmo tempo. O banco permitia, e o sistema passaria a ter duas respostas para “de quem é este equipamento”, as duas plausíveis." },
      { tipo: "melhoria", texto: "Se o contrato amarrado não tiver fornecedor cadastrado, a tela diz isso e aponta onde se corrige — em vez de mostrar um travessão que manda procurar no lugar errado." },
    ],
  },
  {
    versao: "0.94.0",
    data: "2026-09-09",
    titulo: "O protocolo do fornecedor na vistoria",
    mudancas: [
      { tipo: "novo", texto: "A vistoria tem onde guardar o documento que a contraparte traz: protocolo de retirada, ordem de serviço. Aceita PDF e foto — protocolo fotografado no celular na obra é o caso comum." },
      { tipo: "novo", texto: "Cada documento anexado é classificado como protocolo, ordem de serviço ou outro, com um campo para o número. Protocolo e OS que chegam no mesmo dia continuam distinguíveis seis meses depois." },
      { tipo: "melhoria", texto: "O relatório de vistoria traz o logotipo no alto à direita, como o relatório gerencial já fazia. Os dois documentos do sistema passam a ter o mesmo cabeçalho." },
      { tipo: "melhoria", texto: "O cabeçalho do relatório passa a dizer “SISTENGE · LOCAÇÕES”." },
      { tipo: "novo", texto: "O relatório de vistoria mostra a empresa locadora do equipamento, em linha própria — razão social não cabe em coluna estreita." },
      { tipo: "correcao", texto: "Excluir uma vistoria agora apaga também os documentos anexados do armazenamento. Antes só as fotos eram removidas, e o protocolo ficava ocupando espaço sem aparecer em lugar nenhum." },
    ],
  },
  {
    versao: "0.93.0",
    data: "2026-09-09",
    titulo: "Toda tela com a largura do seu tipo",
    mudancas: [
      { tipo: "melhoria", texto: "As telas de lista usam a largura da tela. A de contratos estava limitada a 1.152 px e mostrava barra de rolagem horizontal numa janela de 1.920 px, com espaço vazio dos dois lados — e o mesmo valia para financeiro, imóveis, recebimentos, devoluções, reparos, vistorias, obras, fornecedores, itens e relatórios." },
      { tipo: "melhoria", texto: "Larguras iguais para telas do mesmo tipo. O sistema tinha oito larguras diferentes espalhadas por 67 telas: duas listas do mesmo tipo saíam com tamanhos distintos, e dois formulários de cadastro também. Agora são três, uma por tipo de tela: cadastro, leitura e lista." },
      { tipo: "melhoria", texto: "Tela nova não inventa mais uma nona largura: um teste confere as 67 telas e reprova quem não declarar de que tipo é." },
      { tipo: "correcao", texto: "Quatro telas com tabela estavam com largura de tela de leitura — usuários, auditoria, imóvel e treinamentos pendentes — e três cadastros estavam com largura de leitura. Cada uma foi para a largura do seu tipo." },
    ],
  },
  {
    versao: "0.92.0",
    data: "2026-09-09",
    titulo: "Editar o item locado",
    mudancas: [
      { tipo: "novo", texto: "O item locado agora se edita. Botão de lápis na linha, ao lado do excluir: abre os mesmos campos do cadastro, já preenchidos. Antes, corrigir um valor ou um número de série significava excluir a linha e cadastrar de novo." },
      { tipo: "novo", texto: "Mudar a data de retirada avisa que o custo estimado é refeito desde o início, porque é dela que sai a contagem de períodos. E lembra que, se o equipamento entrou por um recebimento fechado, a data de lá é a que vale como fato." },
      { tipo: "novo", texto: "Quantidade não desce abaixo do que já foi devolvido — o formulário mostra o mínimo em vez de deixar o saldo negativo." },
      { tipo: "novo", texto: "Item que já teve devolução não troca de equipamento: a devolução guardou fotos e movimentação daquele equipamento. Os outros campos seguem editáveis, inclusive o número de série." },
      { tipo: "correcao", texto: "Aumentar a quantidade de um item marcado como devolvido reabre o item. Sem isso ele ficaria devolvido com saldo em aberto — devolvido e em uso ao mesmo tempo, com o custo correndo." },
      { tipo: "melhoria", texto: "Toda edição de item fica registrada em Configurações → Auditoria, com o antes e o depois." },
    ],
  },
  {
    versao: "0.91.0",
    data: "2026-09-09",
    titulo: "A marca em todo documento",
    mudancas: [
      { tipo: "novo", texto: "O relatório de vistoria sai com o logotipo da Sistenge. Era o único documento do sistema sem ele — e é dos que mais saem da empresa, porque vira anexo de contrato e prova do estado do equipamento." },
      { tipo: "correcao", texto: "O logotipo dos PDFs passa a usar o preto institucional. O wordmark vinha num tom azulado que não está na paleta de três cores do Manual de Identidade Visual, e o próprio manual reprova cor não institucional na marca." },
      { tipo: "melhoria", texto: "Documento novo não nasce mais sem a marca: um teste confere os quatro modelos de documento do sistema e falha se algum sair sem logotipo. Antes isso dependia de alguém abrir o PDF e notar." },
    ],
  },
  {
    versao: "0.90.3",
    data: "2026-09-09",
    titulo: "O aviso de fechamento não promete mais o que não vai acontecer",
    mudancas: [
      { tipo: "correcao", texto: "Com o modo de teste de e-mail ligado, o painel de fechamento do recebimento continuava anunciando o endereço do fornecedor — enquanto o e-mail ia, na verdade, para a caixa de teste. Agora ele mostra o destino real e diz quem não vai receber." },
      { tipo: "correcao", texto: "Se o modo de teste estiver ligado sem caixa de destino, o painel avisa antes que nenhum e-mail vai sair. O recebimento fecha igual, e isso não volta atrás — dava para confirmar contando com um aviso que nunca chegaria ao fornecedor." },
      { tipo: "correcao", texto: "O mesmo conserto no fechamento da devolução, que tinha a frase e o defeito idênticos." },
      { tipo: "melhoria", texto: "A tela do contrato usa a largura da tela. A tabela de itens locados pede cerca de 1.420 px e a página estava limitada a 1.024 px: numa tela de 1.920 px sobravam ~400 px vazios de cada lado e a tabela rolava na horizontal, com as colunas Devolver e a de excluir fora de alcance. Em telas menores a rolagem volta, porque ali o conteúdo realmente não cabe." },
    ],
  },
  {
    versao: "0.90.2",
    data: "2026-09-07",
    titulo: "O e-mail deduzido que bloqueava o dono verdadeiro",
    mudancas: [
      { tipo: "correcao", texto: "Um endereço de e-mail deduzido antes da integração, parado numa linha ainda não conciliada, derrubava a sincronização inteira — porque o dono verdadeiro daquele endereço vinha na mesma rodada." },
      { tipo: "seguranca", texto: "Quando o People diz que um e-mail é de uma pessoa, nenhuma outra linha do Loca continua segurando aquele endereço. E-mail corporativo não é compartilhado, e mantê-lo faria o termo de uma pessoa chegar na caixa de outra." },
    ],
  },
  {
    versao: "0.90.1",
    data: "2026-09-07",
    titulo: "A primeira sincronização de verdade",
    mudancas: [
      { tipo: "correcao", texto: "A primeira sincronização com o People não gravava nada. Dois defeitos, os dois só visíveis com a base real: um índice que o banco não conseguia usar para atualizar, e cinco cadastros duplicados do People que trazem o mesmo CPF." },
      { tipo: "seguranca", texto: "Cadastro duplicado no People deixa de derrubar a rodada inteira. As duas linhas entram — uma delas pode ser por onde alguém está com equipamento — e o CPF repetido fica com o cadastro atualizado mais recentemente." },
    ],
  },
  {
    versao: "0.90.0",
    data: "2026-09-07",
    titulo: "Equipamento com quem já saiu da empresa",
    mudancas: [
      { tipo: "novo", texto: "A Frota avisa quando uma peça está com alguém já desligado da empresa, e o aviso leva direto à lista dessas peças. É a pergunta que motivou trazer os desligados do People, e que o sistema não sabia responder." },
      { tipo: "melhoria", texto: "Afastado e desligado deixam de ser a mesma coisa. Quem está de licença continua respondendo pelo equipamento que levou; quem saiu, não volta — e o aviso separa os dois." },
      { tipo: "seguranca", texto: "Uma vez por semana a sincronização confere a base inteira, e não só quem mudou. É assim que o sistema percebe alguém que desapareceu do People — por exemplo quando dois cadastros duplicados são unificados lá." },
      { tipo: "seguranca", texto: "Quem sumiu é marcado, nunca apagado: a linha guarda o histórico de equipamento de alguém que talvez ainda esteja com ele. A tela de Funcionários mostra quantos são." },
    ],
  },
  {
    versao: "0.89.0",
    data: "2026-09-07",
    titulo: "Conciliar os funcionários com o Sistenge People",
    mudancas: [
      { tipo: "novo", texto: "Nova tela “Conciliar com o People”: liga cada funcionário já cadastrado no Loca à pessoa correspondente no Sistenge People, mostrando os candidatos lado a lado com situação, cargo e matrícula." },
      { tipo: "novo", texto: "Quem tem um único candidato possível é vinculado em lote, com um botão só. O resto vem um a um, porque escolher entre dois “Tiago Silva” é decisão de quem conhece as pessoas." },
      { tipo: "melhoria", texto: "O cruzamento de nomes passou a aceitar nome do meio: “Andre Piva” encontra “Andre Piva Correa”. A regra anterior comparava só primeiro e último nome e perdia esses casos." },
      { tipo: "seguranca", texto: "A conciliação vem ANTES de ligar a sincronização, e a tela de Funcionários avisa quantos faltam. Sincronizar com gente ainda não vinculada criaria uma segunda linha para cada pessoa que já estava cadastrada." },
      { tipo: "novo", texto: "As obras passaram a conhecer o código do centro de resultado do People. São sete, e o código é o mesmo dos dois lados — com isso 422 das 483 pessoas chegam com a obra certa preenchida." },
      { tipo: "seguranca", texto: "Duas linhas do Loca que apontem para a mesma pessoa saem do vínculo automático e vão para decisão humana — uma delas é cadastro duplicado e precisa ser resolvida antes." },
    ],
  },
  {
    versao: "0.88.0",
    data: "2026-09-07",
    titulo: "A base de pessoas passa a vir do Sistenge People",
    mudancas: [
      { tipo: "novo", texto: "A base de pessoas passa a vir do Sistenge People. O Loca deixa de manter cadastro próprio de funcionário e lê de lá — 483 pessoas, incluindo desligados de 2026, que entram porque podem estar com equipamento na mão." },
      { tipo: "novo", texto: "Sincronização automática todo dia às 7h30, meia hora antes dos alertas de vencimento saírem — e um botão “Sincronizar agora” na tela de Funcionários, para quem foi contratado de manhã e recebe o notebook à tarde." },
      { tipo: "novo", texto: "O sistema passa a distinguir afastado de desligado. São coisas diferentes para quem está com equipamento: de um se cobra a devolução hoje, do outro não." },
      { tipo: "seguranca", texto: "A CNH continua sendo do Loca e a sincronização nunca a sobrescreve — o People não guarda esse dado. Duas travas automáticas impedem que uma alteração futura apague categoria e validade sem ninguém perceber." },
      { tipo: "seguranca", texto: "Se o People devolver algo fora do combinado, a sincronização para inteira em vez de gravar meia verdade. Meio cadastro gravado aparece depois como termo emitido com o nome de quem recebe em branco." },
      { tipo: "melhoria", texto: "A obra da pessoa vem do código do centro de resultado, por uma correspondência que você preenche na tela da obra. Sem correspondência, a obra fica em branco — nunca chutada." },
    ],
  },
  {
    versao: "0.87.0",
    data: "2026-09-07",
    titulo: "O termo que nasce na peça já sabe qual é a peça",
    mudancas: [
      { tipo: "melhoria", texto: "Ao clicar em “Registrar quem está com ela” ou “Entregar a funcionário” na página de uma peça, o termo abre com o equipamento já preenchido no passo “O que sai”. Antes ele pedia para escolher o equipamento de novo, depois de você já tê-lo escolhido na Frota." },
      { tipo: "melhoria", texto: "A obra da peça também vem preenchida, pelo mesmo motivo." },
      { tipo: "melhoria", texto: "O equipamento pré-selecionado continua editável e pode ser removido: termo com duas peças para a mesma pessoa — o notebook e o celular saindo juntos — é caso corriqueiro." },
      { tipo: "seguranca", texto: "A peça que chega pelo endereço da página só é aceita se estiver realmente livre. Sem essa conferência, um endereço editado à mão poderia gerar dois termos assinados sobre o mesmo patrimônio." },
    ],
  },
  {
    versao: "0.86.1",
    data: "2026-09-07",
    titulo: "O seletor de item do termo estava vazio",
    mudancas: [
      { tipo: "correcao", texto: "A lista de itens do termo de responsabilidade vinha vazia, com 27 itens cadastrados no catálogo. A consulta filtrava por uma coluna que essa tabela não tem — o banco recusava a busca inteira e a tela mostrava a lista vazia, sem erro nenhum. Era por isso que nunca se conseguiu emitir um termo." },
      { tipo: "correcao", texto: "O mesmo defeito estava em duas consultas da tela de Estoque." },
      { tipo: "novo", texto: "Catálogo vazio agora diz o que fazer, com um link “Cadastre aqui” — em vez de oferecer um botão que abre um seletor sem nenhuma opção." },
      { tipo: "seguranca", texto: "Uma varredura automática passa a reprovar qualquer consulta que filtre por coluna que a tabela não tem — o tipo de erro que deixa a tela vazia sem avisar ninguém." },
      { tipo: "melhoria", texto: "Sem item no catálogo, o botão Acrescentar item fica desabilitado: ele só produzia a linha vazia que ninguém consegue preencher." },
    ],
  },
  {
    versao: "0.85.0",
    data: "2026-09-07",
    titulo: "As 95 máquinas destravadas, e o botão Editar que nunca funcionou",
    mudancas: [
      { tipo: "correcao", texto: "Não havia onde registrar quem está com as 95 máquinas importadas. Elas constavam “Em uso”, e a tela só oferecia entregar peça “Disponível” — mas para ficar disponível era preciso uma devolução registrada num termo que não existia. Impasse fechado." },
      { tipo: "novo", texto: "A tela da peça passa a oferecer “Registrar quem está com ela” quando a peça consta em uso mas ninguém assinou por ela." },
      { tipo: "correcao", texto: "O botão Editar na tela da peça não fazia nada. Ele existia desde 03/09 e nunca funcionou: era um link do Next para uma âncora na mesma página, e a rolagem do Next competia com a do navegador." },
      { tipo: "seguranca", texto: "A proteção contra dois termos sobre o mesmo patrimônio continua, e ficou mais correta: ela pergunta se alguém JÁ ASSINOU pela peça, e não qual a situação dela." },
    ],
  },
  {
    versao: "0.84.0",
    data: "2026-09-07",
    titulo: "A tela de Frota ganhou a forma do catálogo",
    mudancas: [
      { tipo: "novo", texto: "As categorias viraram um trilho fixo à esquerda da Frota, igual ao da tela de Itens — e cada uma mostra quantas peças tem, inclusive as que você não está olhando. Quem aprende uma tela sabe a outra." },
      { tipo: "novo", texto: "As peças aparecem agrupadas por tipo, cada seção com quantas são, quantas em uso, quantas livres e quantas locadas." },
      { tipo: "novo", texto: "Uma faixa vermelha no topo avisa o que precisa de ação naquela categoria — hoje, as 95 máquinas em uso sem termo assinado — e some sozinha quando não há pendência. Clicar nela isola as peças." },
      { tipo: "melhoria", texto: "Saiu a coluna Categoria, que repetia a mesma palavra nas 128 linhas: agora ela é o trilho. A obra continua como filtro." },
      { tipo: "melhoria", texto: "A coluna do meio muda conforme a categoria: em TI e veículos ela diz com quem a peça está; em equipamento de obra, em qual obra." },
      { tipo: "melhoria", texto: "Equipamento sem tipo definido ganha uma seção própria, sempre por último — é lacuna de cadastro, não uma família." },
    ],
  },
  {
    versao: "0.83.1",
    data: "2026-09-07",
    titulo: "O que foi excluído volta a ficar escondido",
    mudancas: [
      { tipo: "correcao", texto: "Registro excluído continuava aparecendo para quem tem permissão de operar — em oito telas, entre elas medida disciplinar, entrega ao ocupante, recebimento e ordem de reparo. Excluir escondia de uns e não de outros." },
      { tipo: "seguranca", texto: "A causa era uma regra de permissão que valia para “todas as operações” — e “todas” inclui a leitura. Ela abria uma segunda porta que não conferia se o registro tinha sido excluído." },
      { tipo: "melhoria", texto: "Uma trava automática impede o padrão de voltar: a próxima tabela com exclusão suave reprova nos testes se nascer com o mesmo furo." },
      { tipo: "melhoria", texto: "Três regras de permissão antigas reavaliavam a sessão a cada linha examinada, em vez de uma vez por consulta. Afetava toda tela que mostra o nome de quem fez alguma coisa." },
      { tipo: "melhoria", texto: "A tela de certificados de uma peça ficou mais rápida de abrir, e excluir uma peça com muitos certificados deixou de varrer a tabela inteira." },
    ],
  },
  {
    versao: "0.82.3",
    data: "2026-09-07",
    titulo: "Faxina de segurança nas funções do banco",
    mudancas: [
      { tipo: "seguranca", texto: "As funções que excluem devolução, recebimento e ordem de reparo não são mais alcançáveis por quem não está autenticado. Não havia brecha — as três já recusavam sem sessão —, mas função com privilégio elevado não deve ficar exposta a quem não entrou." },
      { tipo: "seguranca", texto: "Cinco funções internas de gatilho saíram da interface pública do banco. Elas nunca puderam ser chamadas de fora, mas apareciam no relatório de segurança — e um relatório cheio de apontamentos inócuos é um relatório que ninguém lê no dia em que aparecer um de verdade." },
      { tipo: "seguranca", texto: "As funções que NÃO podem ser fechadas ganharam uma trava automática: se alguém tentar “limpar o apontamento do relatório” numa migration futura, os testes reprovam explicando o que aquilo quebraria." },
      { tipo: "melhoria", texto: "Ficou escrito nas próprias migrations quais funções NÃO devem ser mexidas e por quê: tirar o acesso de “current_org_id” quebraria 136 regras de permissão e derrubaria a assinatura de termo pelo celular." },
    ],
  },
  {
    versao: "0.82.1",
    data: "2026-09-07",
    titulo: "Conferir os e-mails deduzidos, de uma vez",
    mudancas: [
      { tipo: "novo", texto: "Nova tela em Funcionários → Conferir e-mails: os endereços deduzidos do nome, nome e e-mail lado a lado, com uma caixa por linha. Antes isso só existia um funcionário por vez — para 97 pessoas eram 97 navegações." },
      { tipo: "novo", texto: "O botão de conferir só aparece quando há o que conferir, e mostra quantos são." },
      { tipo: "melhoria", texto: "A tela lista só quem tem endereço DEDUZIDO. Quem digitou o próprio e-mail já conferiu ao digitar, e não aparece — uma lista com linhas em que não há nada a fazer é uma lista que ninguém confere." },
      { tipo: "seguranca", texto: "Não existe “marcar todos”, de propósito. A regra existe para que alguém olhe endereço por endereço; um botão que marca 97 de uma vez a transformaria em formalidade, e o primeiro endereço errado mandaria um documento assinável para fora." },
      { tipo: "correcao", texto: "O contador do botão e a lista da tela passam a usar a MESMA regra. Nasceram como duas cópias, e duas cópias divergem — apareceria como um botão dizendo “conferir 97” abrindo uma tela com 94 linhas." },
      { tipo: "seguranca", texto: "A confirmação em lote só LIGA, nunca desliga: o que não foi marcado é “ainda não conferi”, e não “está errado”. E não envia nada — o convite de assinatura continua sendo outro botão." },
    ],
  },
  {
    versao: "0.81.1",
    data: "2026-09-06",
    titulo: "Placa e chassi, no cadastro do veículo",
    mudancas: [
      { tipo: "melhoria", texto: "No cadastro de um veículo, os campos passam a se chamar Placa e Chassi. São as mesmas colunas de patrimônio e número de série — mas ninguém que cadastra um carro procura o campo “número de série”." },
    ],
  },
  {
    versao: "0.81.0",
    data: "2026-09-06",
    titulo: "O medidor passou a ter unidade",
    mudancas: [
      { tipo: "novo", texto: "A revisão preventiva do tipo agora pergunta a unidade: horímetro em horas, ou hodômetro em quilômetros. CARRO e CAMINHONETE já nascem com 10.000 km." },
      { tipo: "melhoria", texto: "A tela da peça segue a unidade do tipo. Onde dizia “h” fixo, um carro com 48.000 km agora mostra quilômetros — antes apareceria como 48.000 horas, que são cinco anos e meio de motor ligado sem parar." },
      { tipo: "seguranca", texto: "Intervalo e unidade só entram juntos. Um número sem unidade ninguém sabe ler: 250 pode ser horas de gerador ou quilômetros de nada, e a conta de revisão escolheria sozinha." },
      { tipo: "melhoria", texto: "“Sem leitura do horímetro” virou “Sem leitura do medidor”, porque carro não tem horímetro." },
    ],
  },
  {
    versao: "0.80.0",
    data: "2026-09-06",
    titulo: "A frota ganhou veículos",
    mudancas: [
      { tipo: "novo", texto: "Nasceu a categoria Veículos, com os tipos CARRO, CAMINHONETE e CAMINHÃO. A tela se chamava Frota e não tinha um único carro dentro." },
      { tipo: "novo", texto: "A ficha do veículo pede renavam, combustível, câmbio e cor — e a do caminhão acrescenta capacidade de carga e eixos. A placa é o patrimônio e o chassi é o número de série, então não se digitam duas vezes." },
      { tipo: "novo", texto: "Licenciamento e Seguro entraram como espécies de certificado, e todo tipo de veículo já nasce exigindo os dois, anuais. Vencendo, o aviso sai no mesmo e-mail de vencimentos que você já recebe." },
      { tipo: "novo", texto: "O funcionário passa a ter CNH, categoria e validade. Dirigir com a habilitação vencida há mais de 30 dias é infração gravíssima — e com o carro da empresa, a autuação vem para a empresa." },
      { tipo: "seguranca", texto: "Número de CNH e validade só entram juntos. Número sem validade faria a tela dizer “habilitado” sem saber até quando, que é pior que não ter nada." },
    ],
  },
  {
    versao: "0.79.0",
    data: "2026-09-06",
    titulo: "A revisão preventiva zera a contagem",
    mudancas: [
      { tipo: "novo", texto: "A leitura do horímetro ganhou a caixa “Revisão preventiva feita nesta leitura”. Marcar ali reinicia a contagem para a próxima — e a leitura marcada aparece com um selo Revisão no histórico da peça." },
      { tipo: "novo", texto: "A revisão é marcada na leitura, e não numa ordem de reparo. Troca de óleo preventiva quase nunca abre ordem: quem revisa já lança o horímetro do dia, e marcar uma caixa nessa leitura é o menor esforço possível." },
      { tipo: "correcao", texto: "A contagem para a próxima revisão nunca recomeçava. Um gerador de intervalo 250 h com o horímetro em 1.200 aparecia como “revisão vencida em 950 h” — e continuava assim depois de revisado, e da revisão seguinte. Um alarme que grita sempre é um alarme que ninguém lê." },
      { tipo: "correcao", texto: "Máquina cadastrada com horímetro já rodado não nasce mais vencida. Toda peça usada que a planilha de coleta trouxer entraria no sistema em vermelho no primeiro dia." },
      { tipo: "melhoria", texto: "Trocar o horímetro não atrapalha a conta: o que vale são as horas rodadas desde a revisão, não o número do mostrador. O mostrador novo começa em zero, e isso deixou de ser um caso especial." },
      { tipo: "correcao", texto: "A peça sem nenhuma leitura dizia “sem intervalo definido” mesmo com o intervalo preenchido no tipo. O sistema mandava procurar um campo que já estava certo; agora ele diz o que de fato falta, que é a leitura." },
      { tipo: "melhoria", texto: "No relatório de uso, o estado da revisão é sobre a máquina hoje. Filtrar por mês não faz mais uma escavadeira revisada em janeiro parecer que nunca foi revisada." },
      { tipo: "correcao", texto: "No tema escuro, a lista que abre ao clicar num filtro vinha com um cinza-azulado que não é do sistema, e a opção marcada quase não se distinguia das outras. Agora ela usa a mesma superfície dos demais menus." },
    ],
  },
  {
    versao: "0.78.0",
    data: "2026-09-06",
    titulo: "O item não conta mais em dois lugares",
    mudancas: [
      { tipo: "correcao", texto: "Um modelo podia aparecer agrupado sob o tipo dele na lista e contado em “Sem categoria” no trilho, ao mesmo tempo. Era o caso do Dell Optiplex 380 — e por isso TI mostrava 26 modelos num catálogo de 27." },
      { tipo: "correcao", texto: "A categoria do item passa a vir do tipo, sempre. Como o cadastro só pergunta o tipo, a categoria não tinha como ser mantida à mão — e o que ninguém mantém, diverge." },
      { tipo: "melhoria", texto: "Mudar um tipo de categoria leva junto todos os modelos dele. Antes eles ficariam apontando para a categoria antiga, sem ninguém perceber." },
      { tipo: "correcao", texto: "O trilho de categorias respeita a ordem configurada, e não a alfabética. A lista da Frota já fazia isso: as duas telas mostravam as mesmas categorias em ordens diferentes." },
      { tipo: "melhoria", texto: "Configurações → Categorias e tipos usa a mesma ordem das outras telas. Procurar a mesma categoria em dois lugares diferentes não deveria custar duas buscas." },
    ],
  },
  {
    versao: "0.77.0",
    data: "2026-09-06",
    titulo: "O certificado vencendo avisa sozinho",
    mudancas: [
      { tipo: "novo", texto: "Certificado próximo do vencimento entra no e-mail de vencimentos que você já recebe — mesmo aviso, mesma obra, mesmos prazos de 30, 15 e 3 dias. Não é mais um e-mail para ler." },
      { tipo: "novo", texto: "Exigência que nunca foi cumprida também avisa, uma vez por mês. Ela não tem data para vencer — e por isso ficaria calada para sempre se dependesse de calendário." },
      { tipo: "novo", texto: "A lista da Frota ganhou o filtro Certificado e um selo na linha da peça. O selo mostra o pior problema dela: uma PTA com a inspeção em dia e o teste de carga ausente não aparece como “em dia”." },
      { tipo: "novo", texto: "PTA já nasce exigindo inspeção periódica anual e ar-condicionado exigindo PMOC — as duas que a lei nomeia sem margem. As demais você configura em Categorias e tipos." },
      { tipo: "melhoria", texto: "Certificado em dia não ganha selo na lista. Selo em toda linha deixa de chamar atenção, e ele existe justamente para isso." },
      { tipo: "melhoria", texto: "O aviso de vencimento não insiste depois que o certificado vence: ele já avisou antes, e repetir todo dia é como um alerta deixa de ser lido. A tela continua mostrando." },
    ],
  },
  {
    versao: "0.76.0",
    data: "2026-09-06",
    titulo: "Certificados do equipamento",
    mudancas: [
      { tipo: "novo", texto: "Cada tipo de equipamento passa a declarar o que suas peças precisam ter em dia — inspeção periódica, PMOC, teste de carga, calibração, ART, laudo elétrico. Fica em Configurações → Categorias e tipos, no botão Exigências." },
      { tipo: "novo", texto: "A tela da peça ganhou a seção Certificados: uma linha por exigência, com a validade, o selo de situação e o histórico de todas as emissões." },
      { tipo: "novo", texto: "Exigência que nunca foi lançada aparece como “Sem certificado”, em vermelho. É o caso que interdita máquina em fiscalização — e o que um campo de data em branco jamais mostraria." },
      { tipo: "novo", texto: "Ao renovar, o sistema propõe o vencimento a partir da periodicidade do tipo. Propõe: quem manda é a validade impressa no laudo, e ela continua editável." },
      { tipo: "novo", texto: "O PDF do laudo fica anexado ao certificado, com download por link temporário. Renovar não apaga o anterior — a inspeção do ano passado continua lá, que é o que a fiscalização pede." },
      { tipo: "melhoria", texto: "A seção Certificados não aparece em peça cujo tipo não exige nada. Um cartão vazio em todo notebook ensinaria a ignorar o cartão." },
    ],
  },
  {
    versao: "0.75.0",
    data: "2026-09-06",
    titulo: "O catálogo saiu da TI e chegou à obra",
    mudancas: [
      { tipo: "novo", texto: "Nasceu a categoria Climatização. Ar-condicionado não cabia em nenhuma das oito categorias e ficava em “sem categoria”, que é o balde onde o item some." },
      { tipo: "novo", texto: "Cinco tipos de equipamento de obra prontos para uso: PTA, ANDAIME, BETONEIRA, GERADOR e AR-CONDICIONADO — cada um com a ficha da peça já desenhada." },
      { tipo: "novo", texto: "A ficha da PTA pergunta formato (tesoura, articulada, telescópica), altura de trabalho, capacidade e tração. A do gerador, potência em kVA, combustível, se é cabinado e o tanque." },
      { tipo: "novo", texto: "A ficha do ar-condicionado registra o gás refrigerante. Aparelho de R-22 custa mais para recarregar do que para consertar, e saber quantos ainda existem é decisão de troca." },
      { tipo: "novo", texto: "PTA e gerador já nascem com intervalo de revisão de 250 horas de horímetro. Dá para mudar em Configurações → Catálogo, sem esperar por ninguém." },
      { tipo: "melhoria", texto: "Andaime entra controlado por quantidade, não por peça: aluga-se por painel e devolve-se contando painel." },
    ],
  },
  {
    versao: "0.74.0",
    data: "2026-09-06",
    titulo: "Trilho de categorias na tela de Itens",
    mudancas: [
      { tipo: "novo", texto: "As categorias viraram um trilho fixo à esquerda da tela de Itens. Trocar de categoria é um clique, e cada uma mostra quantos modelos tem — inclusive as que você não está olhando." },
      { tipo: "melhoria", texto: "O título da tela passa a ser o nome da categoria escolhida. Antes dizia sempre “Itens”, mesmo com um filtro ativo." },
      { tipo: "melhoria", texto: "Trocar de categoria preserva a busca e o filtro de tipo que você acabou de aplicar." },
      { tipo: "melhoria", texto: "Quando o filtro não encontra nada, o trilho continua na tela — é por ele que se sai de onde não tem nada." },
      { tipo: "melhoria", texto: "No celular o trilho vira uma faixa que rola na horizontal, em vez de comer metade da largura." },
    ],
  },
  {
    versao: "0.73.0",
    data: "2026-09-06",
    titulo: "A tela de Itens ganhou a forma do catálogo",
    mudancas: [
      { tipo: "melhoria", texto: "Os itens agora aparecem agrupados por tipo — NOTEBOOK, DESKTOP, SERVIDOR —, cada seção com quantos modelos, quantas peças, quantas em uso e quantas livres. É a estrutura do catálogo, e não mais uma lista plana." },
      { tipo: "melhoria", texto: "Saíram as colunas que repetiam a mesma palavra em toda linha (natureza, unidade e status) e entrou o que varia: o tipo do equipamento e o parque de cada modelo." },
      { tipo: "novo", texto: "Filtro por tipo, ao lado do de categoria. E o cabeçalho da tela mostra o parque inteiro: modelos, peças, quantas em uso e quantas alugadas." },
      { tipo: "novo", texto: "Cada modelo mostra quantas peças estão EM USO, e não só quantas existem — a diferença entre ter folga e não ter." },
      { tipo: "correcao", texto: "A coluna chamada “Tipo” mostrava a natureza do item (Equipamento / Material / Consumível). O tipo de verdade estava cadastrado e não aparecia em lugar nenhum." },
      { tipo: "melhoria", texto: "Equipamento sem tipo definido ganha uma seção própria, avisando que ele não aparece para quem filtra por tipo." },
    ],
  },
  {
    versao: "0.72.0",
    data: "2026-09-06",
    titulo: "Assinar o termo pelo celular, sem estar na frente de ninguém",
    mudancas: [
      { tipo: "novo", texto: "Um termo em rascunho pode ser enviado por link: o funcionário abre no celular, confirma o próprio CPF e assina. Você emite o termo depois, com a assinatura dele já registrada." },
      { tipo: "novo", texto: "O link vale 7 dias, serve uma vez só e pode ser revogado — para quando foi para o endereço errado." },
      { tipo: "seguranca", texto: "É o CPF que confirma quem assinou. Sem CPF no cadastro, o sistema recusa gerar o link em vez de criar um que nunca destrava — e hoje NENHUM funcionário tem CPF cadastrado." },
      { tipo: "seguranca", texto: "O endereço do link não fica guardado no sistema: ele só existe no e-mail que saiu. Se a pessoa perder, envie outro." },
      { tipo: "seguranca", texto: "A página de assinatura mostra apenas o termo daquele link — sem lista, sem busca, sem nada do resto do sistema." },
      { tipo: "correcao", texto: "Quem assinou à distância não tem a assinatura pedida de novo na emissão. Sem isso o documento mostraria duas assinaturas da mesma pessoa, e quem confere não saberia qual vale." },
    ],
  },
  {
    versao: "0.71.0",
    data: "2026-09-06",
    titulo: "O funcionário recebe a própria via do termo",
    mudancas: [
      { tipo: "novo", texto: "Ao emitir o termo, o PDF assinado vai por e-mail para o funcionário. É a via dele — não é pedido de assinatura, que já foi colhida na tela." },
      { tipo: "novo", texto: "A tela do termo mostra se a via foi enviada e quando, com botão de reenviar. Reenviar uma via já enviada é permitido: o e-mail pode ter ido para a caixa errada." },
      { tipo: "seguranca", texto: "Endereço deduzido do nome e ainda não conferido NÃO recebe termo. Sem essa trava, o primeiro envio em massa poderia entregar o termo de responsabilidade de uma pessoa na caixa de outra." },
      { tipo: "melhoria", texto: "Falha no envio não desfaz nada: o termo continua emitido e assinado, e a mensagem diz o que faltou em vez de a tela dizer “tudo certo” sobre uma via que não saiu." },
      { tipo: "melhoria", texto: "O PDF anexado ao e-mail é gerado pelo mesmo caminho do PDF baixado na tela — são o mesmo documento, byte por byte." },
    ],
  },
  {
    versao: "0.70.0",
    data: "2026-09-06",
    titulo: "O parque de TI saiu da planilha",
    mudancas: [
      { tipo: "novo", texto: "As 127 máquinas da aba “ATIVAS.” entraram no cadastro: 26 modelos no catálogo, cada máquina com seu patrimônio, e a ficha de cada uma com sistema operacional, processador, armazenamento, tipo de disco e garantia." },
      { tipo: "novo", texto: "As 11 áreas administrativas — RH, Diretoria, Financeiro, Suprimentos e as demais — viraram frentes de serviço da obra Administração. É o que faz o custo do equipamento descer do “Administração” para o setor." },
      { tipo: "novo", texto: "Categoria TI ganhou os tipos NOTEBOOK, DESKTOP e SERVIDOR, com a mesma ficha de seis campos." },
      { tipo: "novo", texto: "97 e-mails foram deduzidos do nome e gravados como “Por conferir”. Nenhum termo sai para um endereço nesse estado — confira antes de usar." },
      { tipo: "melhoria", texto: "As 27 máquinas alugadas entraram marcadas como tal e aparecem numa pendência: elas ainda não têm contrato de locação no sistema." },
      { tipo: "melhoria", texto: "Quem está com cada máquina segundo a planilha ficou anotado na observação da peça. A posse de verdade só nasce quando o termo for assinado — uma planilha não é prova de que alguém respondeu pelo equipamento." },
      { tipo: "correcao", texto: "A importação não cria mais duas fichas para a mesma pessoa quando o nome aparece com e sem acento. “João Lirio” e “Joao Lirio” eram dois funcionários; agora são um." },
    ],
  },
  {
    versao: "0.69.0",
    data: "2026-09-05",
    titulo: "E-mail do funcionário, e a chave da ficha que era só a primeira letra",
    mudancas: [
      { tipo: "novo", texto: "O cadastro de funcionário agora tem e-mail. É por ele que a cópia do termo de responsabilidade vai sair." },
      { tipo: "novo", texto: "Endereço deduzido do nome aparece marcado como “Por conferir”, e nenhum termo será enviado para um endereço nesse estado. Conferir é marcar a caixa — ou simplesmente digitar outro endereço." },
      { tipo: "novo", texto: "A lista de funcionários ganhou edição: o lápis ao lado de cada pessoa abre o cadastro dela. Antes só dava para criar, nunca corrigir." },
      { tipo: "correcao", texto: "Ao criar um campo de ficha, a chave gravada era só a PRIMEIRA LETRA do rótulo: “Memória RAM” virava “m”. Dois campos com a mesma inicial colidiam e o salvamento era recusado falando de uma chave que ninguém tinha digitado." },
      { tipo: "correcao", texto: "As chaves já gravadas assim foram corrigidas — o tipo DESKTOP passou a ter “memoria_ram”, “processador” e “armazenamento”." },
      { tipo: "melhoria", texto: "Dois funcionários não podem mais dividir o mesmo e-mail, e a mensagem de erro passou a dizer se a duplicidade é de CPF ou de e-mail." },
    ],
  },
  {
    versao: "0.68.0",
    data: "2026-09-05",
    titulo: "Frente de serviço: em que a obra gastou",
    mudancas: [
      { tipo: "novo", texto: "Cada obra pode cadastrar suas frentes de serviço — fundação, estrutura, acabamento — e alocar os itens do contrato a elas. Até agora o custo do equipamento morria na obra: sabia-se que ela consumiu quarenta mil, não que trinta foram na fundação." },
      { tipo: "novo", texto: "Relatório de custo por frente, com uma linha “(sem frente)” que mostra quanto do custo ainda não desceu — é ela que diz se vale confiar no resto do relatório." },
      { tipo: "novo", texto: "O apontamento de horas também aceita frente: a peça pode estar alocada à fundação no contrato e, numa semana, ter trabalhado na estrutura." },
      { tipo: "seguranca", texto: "O sistema recusa alocar um item a uma frente de outra obra. Sem isso, o relatório de custo somaria despesa de uma obra dentro de outra, em silêncio." },
      { tipo: "melhoria", texto: "A frente é opcional: obra que ainda não organizou suas frentes continua funcionando exatamente como antes, e o campo nem aparece no cadastro do item." },
      { tipo: "melhoria", texto: "“Fundação” pode existir em duas obras ao mesmo tempo sem conflito — são frentes diferentes, com equipe, prazo e custo próprios." },
    ],
  },
  {
    versao: "0.67.0",
    data: "2026-09-05",
    titulo: "Apontamento de uso: a máquina parada dentro da obra",
    mudancas: [
      { tipo: "novo", texto: "Peças com horímetro ganharam o lançamento de leitura. O que se registra é o número do mostrador, acumulado — não “quantas horas trabalhou”. Quem lê o horímetro copia um número; quem estima horas de memória inventa." },
      { tipo: "novo", texto: "Relatório de uso do equipamento: horas trabalhadas por peça e quanto falta para a revisão. É o único relatório que enxerga a betoneira que está na obra há 40 dias e trabalhou 6 horas — o de ociosidade mede calendário e para ele ela está em uso." },
      { tipo: "novo", texto: "Cada tipo pode definir de quantas em quantas horas suas peças precisam de revisão. O aviso começa a 10% do intervalo, porque 25 horas de antecedência é muito para um intervalo de 50 e pouco para um de 500." },
      { tipo: "novo", texto: "Horímetro trocado tem marca própria. Sem ela, uma leitura menor que a anterior seria recusada para sempre — o horímetro não anda para trás." },
      { tipo: "correcao", texto: "Lançar uma leitura com data anterior a outra já registrada recalcula as horas da leitura seguinte. Sem isso, o total do mês ficaria certo por acaso e a distribuição no tempo, errada." },
    ],
  },
  {
    versao: "0.66.0",
    data: "2026-09-05",
    titulo: "Cada tipo define os campos das suas peças",
    mudancas: [
      { tipo: "novo", texto: "Em Configurações › Categorias e tipos, cada tipo ganhou o botão Ficha: ali você define quais campos as peças daquela família vão pedir. Um NOTEBOOK pede processador, memória e disco; um ANDAIME pede altura e carga máxima." },
      { tipo: "novo", texto: "Cinco formatos de campo: texto, número (com unidade), data, lista de opções e sim/não. A lista fechada é o que impede “SSD”, “ssd” e “S.S.D.” de conviverem na mesma coluna." },
      { tipo: "novo", texto: "O cadastro da peça passa a mostrar a ficha do tipo dela, com os campos na ordem definida em Configurações." },
      { tipo: "melhoria", texto: "Tirar um campo da ficha avisa que os valores continuam gravados nas peças, mas deixam de aparecer — a mudança é permitida, e a consequência é dita." },
      { tipo: "seguranca", texto: "A ficha gravada é montada a partir dos campos do tipo, não do que chega do formulário: campo que o tipo não conhece é descartado em vez de virar dado invisível que nenhuma tela mostra e nenhuma consulta espera." },
    ],
  },
  {
    versao: "0.65.0",
    data: "2026-09-05",
    titulo: "O catálogo ganha categoria, tipo e modelo",
    mudancas: [
      { tipo: "novo", texto: "Configurações ganhou o cadastro de Categorias e tipos. O tipo é a família — NOTEBOOK, ANDAIME, BETONEIRA — e é ele que impede o mesmo modelo de entrar duas vezes com a grafia diferente. Com a família digitada dentro da descrição, o sistema já teve “Dell Latitude 3490” e “Dell Latitute 3490” como dois cadastros, com seis máquinas divididas entre eles." },
      { tipo: "novo", texto: "As unidades de medida viraram lista cadastrável. O campo era livre, e campo livre de unidade sempre acaba com “un”, “UN”, “unid” e “unidade” convivendo na mesma tabela." },
      { tipo: "correcao", texto: "O cadastro de item tinha dois campos que diziam a mesma coisa e podiam se contradizer: o padrão de fábrica era “Equipamento” — cuja ajuda diz “controlado por unidade” — com “Controle no recebimento: Por quantidade”. O dropdown de controle saiu; agora a tela mostra a consequência da natureza em vez de perguntar duas vezes." },
      { tipo: "melhoria", texto: "O campo “Tipo” do item passou a se chamar “Natureza”, porque Tipo agora é a família. Dois campos “Tipo” na mesma tela seria um desastre." },
      { tipo: "melhoria", texto: "A descrição do item fica só com o modelo — “Dell Latitude 3490”, e não “Notebook Dell Latitude 3490”." },
    ],
  },
  {
    versao: "0.64.0",
    data: "2026-09-05",
    titulo: "O fornecedor sem e-mail deixa de ser invisível",
    mudancas: [
      { tipo: "correcao", texto: "36 dos 37 fornecedores estavam sem e-mail — e é por ele que saem o romaneio de recebimento e o termo de devolução. O documento era gerado, o registro fechava, e o fornecedor nunca ficava sabendo. Nada na tela dizia isso." },
      { tipo: "novo", texto: "A lista de Fornecedores mostra quantos estão sem e-mail, e marca cada linha em que ele falta. A coluna “Contato”, que estava vazia em 36 das 37 linhas, deu lugar ao e-mail." },
      { tipo: "novo", texto: "No cadastro, o e-mail subiu para o topo e sozinho, com aviso enquanto está em branco: sem ele, o fornecedor não recebe nada e segue cobrando o que já voltou." },
      { tipo: "melhoria", texto: "As obras onde o fornecedor atua agora vêm dos contratos, além das vinculadas à mão. O contrato é a fonte — vincular a uma obra nova é criar o contrato." },
      { tipo: "melhoria", texto: "O painel de caixas de seleção de obras saiu do corpo do formulário e virou uma seção recolhida. Ele crescia em linha reta com o número de obras: com trinta, era um muro, e só 8 vínculos existiam entre 37 fornecedores." },
    ],
  },
  {
    versao: "0.63.0",
    data: "2026-09-05",
    titulo: "Três relatórios sobre o ciclo do equipamento",
    mudancas: [
      { tipo: "novo", texto: "Relatório de conferência pendente: recebimentos e devoluções que ficaram em rascunho, ordenados por quantos dias estão parados. Cada linha diz o que está acontecendo enquanto isso — devolução em rascunho é diária correndo sobre equipamento que já voltou; recebimento em rascunho é custo ausente do contrato, com a obra parecendo mais barata do que é." },
      { tipo: "novo", texto: "Relatório de equipamento em conserto: quais peças estão fora da obra, em qual oficina, há quantos dias e quantos dias além do prazo prometido." },
      { tipo: "novo", texto: "Relatório de custo de manutenção por peça, com total, número de ordens e média por ordem. Uma peça com uma ordem de três mil e outra com dez de trezentos somam igual e são problemas diferentes — a média separa as duas." },
      { tipo: "seguranca", texto: "O gerador de relatórios ganhou uma trava contra tipo esquecido. A escada de decisão terminava sem condição, então um relatório novo mal ligado devolvia silenciosamente as linhas de outro, sob o título certo — um relatório plausível e errado." },
    ],
  },
  {
    versao: "0.62.0",
    data: "2026-09-05",
    titulo: "Ordem de reparo: onde a máquina está enquanto conserta",
    mudancas: [
      { tipo: "novo", texto: "Equipamento que sai para conserto tem agora uma ordem de reparo, com número e PDF. Antes ele sumia: a peça ficava marcada como “em manutenção” — um estado sem prazo, sem custo e sem quem está com ela." },
      { tipo: "novo", texto: "A ordem em PDF tem três assinaturas: quem autorizou, quem transportou e quem recebeu na oficina. Ela é o único documento do sistema que viaja junto com a máquina — e a assinatura de quem recebe é a única prova de onde a peça foi parar." },
      { tipo: "novo", texto: "A tela Reparos mostra quantas peças estão fora da obra e quantas passaram do prazo prometido." },
      { tipo: "novo", texto: "A peça ganhou bloco de Manutenção, com o histórico de ordens e quanto já se gastou consertando aquela máquina — o número que decide entre consertar de novo e substituir." },
      { tipo: "novo", texto: "Do laudo de avaria sai um botão que abre a ordem de reparo já com a peça e a avaria vinculadas." },
      { tipo: "melhoria", texto: "A peça passa a constar como “em manutenção” em todas as telas assim que a ordem entra em execução, e volta a ficar disponível ao ser concluída — sem ninguém precisar lembrar de mudar isso à mão." },
      { tipo: "melhoria", texto: "Reparo não precisa vir de avaria: revisão de rotina é manutenção preventiva, e a ordem sai igual." },
      { tipo: "novo", texto: "Aula de ordens de reparo na trilha de Frota." },
    ],
  },
  {
    versao: "0.61.0",
    data: "2026-09-05",
    titulo: "Laudo de avaria: de quem é a conta",
    mudancas: [
      { tipo: "novo", texto: "Avarias ganhou tela própria, no menu. Antes o dano só era encontrado por quem abrisse a vistoria certa — um prejuízo de dois mil reais podia ficar meses sem desfecho sem aparecer em lugar nenhum. Agora a lista mostra quanto está em aberto e quantas avarias ninguém apurou." },
      { tipo: "novo", texto: "Cada avaria tem laudo em PDF: o dano, a apuração, a peça, a responsabilidade e o custo. Ele sai mesmo com a apuração em branco — é o formulário que vai a campo para ser preenchido à mão." },
      { tipo: "novo", texto: "A avaria agora diz de quem é a responsabilidade: a apurar, do fornecedor, da obra ou de funcionário. Toda avaria nasce como “a apurar”, porque o laudo existe para apurar e não para confirmar um palpite." },
      { tipo: "novo", texto: "Fechar uma devolução com item marcado “com avaria” abre a avaria automaticamente, numerada e ligada à devolução. A ressalva deixa de ser só um parágrafo no termo e vira trabalho que alguém precisa apurar." },
      { tipo: "novo", texto: "A avaria passou a registrar a data em que o dano foi constatado, qual peça e em qual devolução. A data é o que separa dano anterior à locação de dano ocorrido nela — a primeira coisa que o fornecedor contesta." },
      { tipo: "seguranca", texto: "Depois que a avaria vira lançamento financeiro, o laudo não pode mais ser reescrito. Ele é o texto que sustentou a cobrança, e é o que alguém vai ler se ela for contestada." },
      { tipo: "correcao", texto: "A situação da avaria aparecia com cores diferentes na vistoria e na nova lista, porque havia dois cadastros do mesmo rótulo no código. Agora é um só." },
    ],
  },
  {
    versao: "0.60.0",
    data: "2026-09-05",
    titulo: "A devolução virou documento",
    mudancas: [
      { tipo: "novo", texto: "Devolver equipamento agora gera um documento único, com número e termo em PDF, enviado ao fornecedor. Antes cada item devolvido virava um registro solto: devolver cinco andaimes no mesmo caminhão produzia cinco lançamentos e nenhum comprovante — quem entregava não tinha o que assinar." },
      { tipo: "novo", texto: "O rascunho da devolução não mexe no saldo. Ele só se move no fechamento, junto com a numeração e o aviso ao fornecedor — tudo de uma vez ou nada." },
      { tipo: "novo", texto: "Cada item mostra o saldo em aberto na hora de lançar: contratado, já devolvido e quanto falta. Se a quantidade passar do saldo, o fechamento é recusado inteiro e diz qual item não coube — devolução gravada pela metade seria pior." },
      { tipo: "novo", texto: "Três condições na volta: conforme, com avaria e não devolvido. Avaria e falta exigem descrição, e saem em seção própria do termo — é sobre esse texto que a cobrança de reposição é discutida." },
      { tipo: "novo", texto: "A tela Devoluções mostra as que ficaram em rascunho e as que foram fechadas sem o fornecedor ser avisado. Enquanto uma devolução não fecha, o contrato segue cobrando diária de equipamento que já está no pátio do fornecedor." },
      { tipo: "novo", texto: "Trilha de treinamento da devolução, com as armadilhas: a data é a da saída da obra, e reabrir uma devolução devolve os itens ao saldo." },
      { tipo: "melhoria", texto: "O relatório fotográfico nasce junto com o rascunho, para que as fotos entrem antes do fechamento. Foto que chega depois não prova nada sobre o estado em que o equipamento foi entregue." },
    ],
  },
  {
    versao: "0.59.0",
    data: "2026-09-05",
    titulo: "Reenviar o aviso e reabrir o recebimento",
    mudancas: [
      { tipo: "novo", texto: "Se o e-mail ao fornecedor falhar no fechamento, agora há um botão para reenviar. Antes o recebimento ficava fechado com o fornecedor sem saber, e a única saída era mandar o romaneio por fora do sistema." },
      { tipo: "novo", texto: "O Master pode reabrir um recebimento fechado por engano, informando o motivo. O número e o aviso já enviado são mantidos — o que se ganha é poder corrigir os itens." },
    ],
  },
  {
    versao: "0.58.1",
    data: "2026-09-05",
    titulo: "Listas fundidas em onze documentos",
    mudancas: [
      { tipo: "correcao", texto: "Nos documentos com duas listas — como o termo de equipamento, que tem \"Comprometo-me a\" e \"Estou ciente de que\" — os dois títulos saíam colados e os itens vinham numa lista só, numerada de ponta a ponta. Agora cada título tem a sua lista, com a numeração recomeçando." },
      { tipo: "correcao", texto: "Item de lista escrito em CAIXA ALTA era confundido com título de seção e sumia da lista." },
    ],
  },
  {
    versao: "0.58.0",
    data: "2026-09-05",
    titulo: "Achar as coisas no catálogo que cresceu",
    mudancas: [
      { tipo: "novo", texto: "Funcionários ganhou entrada própria no menu. O cadastro existia, mas estava escondido dentro de Termos — quem via “Sem registro de posse” numa peça não tinha como adivinhar onde cadastrar a pessoa." },
      { tipo: "novo", texto: "A lista de Itens ganhou coluna e filtro de categoria. Com 32 itens misturando andaime, ar-condicionado e notebook, a categoria virou o primeiro corte de quem procura." },
      { tipo: "melhoria", texto: "A peça agora tem botão Editar no topo. O formulário sempre existiu, mas ficava depois da linha do tempo: quem olhava o começo da tela concluía que peça não se edita." },
      { tipo: "melhoria", texto: "Na tela do item, cada peça virou link. Antes só dava para excluí-la; agora abre a peça, com posse, histórico e cadastro." },
      { tipo: "correcao", texto: "Itens dizia ser o “catálogo do que a organização aluga”, o que deixou de ser verdade quando o patrimônio próprio entrou." },
    ],
  },
  {
    versao: "0.57.2",
    data: "2026-09-05",
    titulo: "As duas últimas telas mudas, e a trava contra o vazamento",
    mudancas: [
      { tipo: "correcao", texto: "Marcar uma conta de consumo como paga e mudar o status de uma avaria eram as duas últimas ações que podiam falhar sem dizer nada — o valor simplesmente voltava ao anterior. Agora explicam o que houve." },
      { tipo: "seguranca", texto: "Nova verificação automática impede que qualquer parte do sistema volte a acessar dados ignorando a separação entre organizações. A regra existia escrita e foi violada mesmo assim, por anos, sem ninguém notar." },
    ],
  },
  {
    versao: "0.57.1",
    data: "2026-09-04",
    titulo: "Fim das falhas silenciosas",
    mudancas: [
      { tipo: "correcao", texto: "Trinta e sete gravações no banco podiam falhar sem dizer nada — a tela anunciava sucesso e nada havia mudado. Agora todas explicam o que aconteceu. As mais visíveis: excluir fornecedor, excluir item de contrato, excluir reparo, conta de consumo, ocupante, foto e avaria." },
      { tipo: "correcao", texto: "Ao salvar um fornecedor ou um usuário, se o vínculo com as obras falhasse, o cadastro era salvo e as obras sumiam em silêncio. Agora aparece um aviso dizendo exatamente isso, e o que fazer." },
      { tipo: "correcao", texto: "Ao enviar uma foto ou um anexo, o arquivo podia subir e não ficar registrado — ficava perdido no servidor, sem aparecer em tela nenhuma. Agora o envio avisa quando isso acontece." },
      { tipo: "correcao", texto: "Ao redefinir a senha de alguém, se o sistema não conseguisse marcar a troca obrigatória, a senha escolhida pelo master virava a senha definitiva da pessoa sem ninguém perceber. Agora isso é informado." },
      { tipo: "correcao", texto: "Ao cadastrar um contrato de imóvel como vigente, se o encerramento do contrato anterior falhasse, o imóvel passava a contar DOIS custos mensais em todos os relatórios. Agora nada é salvo e o erro aparece." },
      { tipo: "correcao", texto: "Ao gerar as contas recorrentes, uma falha levava você de volta ao Financeiro como se tivesse dado certo. Agora a tela diz que nada foi gerado." },
      { tipo: "seguranca", texto: "A criação de usuário passou a gravar o acesso por obra respeitando as regras de isolamento entre organizações, como a edição já fazia. E se o perfil não puder ser configurado, a conta criada é desfeita — antes ficava uma conta órfã que entrava no sistema sem ver nada e não podia ser recriada." },
    ],
  },
  {
    versao: "0.57.0",
    data: "2026-09-04",
    titulo: "Treinamento completo: os 13 módulos do sistema",
    mudancas: [
      { tipo: "novo", texto: "As três últimas trilhas: Imóveis e alojamentos, Financeiro e Relatórios. Com elas, TODOS os 13 módulos do Loca têm treinamento — 14 trilhas no total, contando Primeiros passos." },
      { tipo: "novo", texto: "A trilha do financeiro ensina o campo que decide se uma conta aparece no orçamento da obra: sem contrato vinculado, o dinheiro sai, o relatório mostra, e o orçamento da obra não sabe." },
      { tipo: "novo", texto: "A trilha de imóveis explica que o total mensal é uma soma — aluguel + condomínio + IPTU, e o seguro fiança só quando for mensal — e por que renovação é contrato novo, não edição do antigo." },
      { tipo: "novo", texto: "A trilha de relatórios ensina o que fazer quando o número parece errado: o relatório mostra o que existe, e as três causas mais comuns são lançamento sem contrato, devolução com data errada e recebimento em rascunho." },
      { tipo: "melhoria", texto: "O manual em Ajuda cresceu junto: as aulas das três trilhas novas entram indexadas por tela, como as demais." },
    ],
  },
  {
    versao: "0.56.0",
    data: "2026-09-04",
    titulo: "A tela de Recebimentos que faltava, e o treinamento da locação",
    mudancas: [
      { tipo: "correcao", texto: "O item “Recebimentos” do menu não abria nada: a tela nunca existiu, e quem clicava recebia erro de página não encontrada. Isso estava assim desde a versão 0.39.0." },
      { tipo: "novo", texto: "Nova tela de Recebimentos, com a lista de toda a organização: registro, data, obra, fornecedor, conferente, itens e situação. Com filtro por situação, ela responde a pergunta que nenhuma tela respondia — quais conferências ficaram em rascunho." },
      { tipo: "novo", texto: "Quatro trilhas novas de treinamento: Fornecedores, Contratos de locação, Recebimento e conferência, e Vistorias." },
      { tipo: "novo", texto: "A trilha de contratos ensina as duas escolhas que mexem no dinheiro: a cadência de cobrança e o pró-rata. Sem pró-rata, um item que ficou 8 dias num contrato semanal custa duas semanas — e é assim que a maioria das locadoras cobra." },
      { tipo: "novo", texto: "A trilha de recebimento insiste nos dois campos que decidem o custo: a data é a da ENTREGA, não a do lançamento, e é ela que vira a data de retirada no contrato. Fechar o recebimento é irreversível e faz quatro coisas de uma vez." },
      { tipo: "novo", texto: "A trilha de vistorias explica por que a vistoria de entrada é a que ninguém faz e a que mais falta depois: sem ela, qualquer avaria encontrada na devolução parece nova." },
      { tipo: "novo", texto: "A trilha de fornecedores cobre o CNPJ no formato novo, com letras, e por que o e-mail do contato não é agenda: é para lá que o romaneio do recebimento é enviado." },
    ],
  },
  {
    versao: "0.55.0",
    data: "2026-09-04",
    titulo: "Treinamento do grupo Obra, e duas telas que voltavam ao ponto de partida",
    mudancas: [
      { tipo: "novo", texto: "Trilha nova de Obras: a lista, o cadastro, o orçamento contra o realizado, os indicadores e o fechamento mensal — inclusive como ler um indicador que aparece em branco, que quase sempre é dado faltando e a tela diz qual." },
      { tipo: "novo", texto: "Trilha nova de Avanço: o campo pede o percentual ACUMULADO da obra, não o da semana. Quem digita 5 achando que informou “avançamos 5 pontos” joga a obra de 60% para 5% — e o erro só aparece na reunião de diretoria." },
      { tipo: "correcao", texto: "A aula “achar uma obra”, da trilha Primeiros passos, estava errada: mandava clicar no código da obra (que não é link) e prometia seções que a tela não tem. Quem já concluiu a trilha vai ver que há uma atualização pendente e vai reler só essa aula." },
      { tipo: "correcao", texto: "Na lista de obras, o botão de editar não aparece mais para quem não pode abrir a ficha da obra. Antes ele levava gestor e operador de volta para a mesma lista, sem nenhuma explicação." },
      { tipo: "melhoria", texto: "A tela de Avanço das obras agora funciona para gestor e operador: mostra o percentual lançado na semana, sem os campos de digitação. Antes ela oferecia a grade inteira e só recusava no botão de salvar." },
    ],
  },
  {
    versao: "0.54.0",
    data: "2026-09-04",
    titulo: "Treinamento do grupo Equipamento, e o estorno de estoque",
    mudancas: [
      { tipo: "novo", texto: "Quatro trilhas novas de treinamento: Catálogo de itens, Frota, Termo de responsabilidade e Estoque. Cada uma aparece só para quem tem o módulo liberado." },
      { tipo: "novo", texto: "A trilha do catálogo ensina a escolha que mais gera dúvida no sistema: controle por peça manda o item para a Frota, controle por quantidade manda para o Estoque — e o item nunca aparece nas duas telas." },
      { tipo: "novo", texto: "A trilha da frota ensina a ler o histórico de custódia, movimentar peça entre obras e entender por que “Em uso” não se escolhe à mão, e por que entregar a uma pessoa é sempre pelo termo." },
      { tipo: "novo", texto: "A trilha do termo cobre o passo a passo da emissão, a devolução em partes e o encerramento com pendência — o caso de quem foi desligado sem devolver equipamento." },
      { tipo: "novo", texto: "A trilha do estoque ensina a diferença entre baixa, saída e ajuste de inventário, e a ler os indicadores na ordem certa: saldo negativo é erro de lançamento e contamina todo o resto do painel." },
      { tipo: "novo", texto: "O estoque agora tem o botão de estorno que a própria tela já prometia: corrigir um lançamento errado grava um movimento contrário, com o motivo, e as duas linhas ficam visíveis no razão." },
      { tipo: "melhoria", texto: "O formulário de lançar movimento não aparece mais para quem não tem permissão de lançar. Antes a pessoa preenchia seis campos e só descobria no fim." },
      { tipo: "correcao", texto: "Excluir um item do catálogo já usado em peça, contrato ou movimento agora explica por que não deu, dentro da própria janela de confirmação, e sugere deixar o item inativo. Antes a janela fechava como se tivesse excluído e o item continuava na lista." },
    ],
  },
  {
    versao: "0.53.0",
    data: "2026-09-04",
    titulo: "Treinamento e ajuda dentro do sistema",
    mudancas: [
      { tipo: "novo", texto: "Nova tela de Treinamento, com trilhas que ensinam o sistema passo a passo. Cada passo diz o que fazer e o que tem de acontecer — não é só um passeio pelas telas." },
      { tipo: "novo", texto: "A primeira trilha, Primeiros passos, está pronta: entrar, trocar a senha, entender por que o seu menu é diferente do menu do colega, achar uma obra, filtrar qualquer lista e pedir o acesso que falta." },
      { tipo: "novo", texto: "No fim de cada trilha há um questionário curto. É preciso acertar todas as perguntas — errar não tem custo: o sistema explica por que a resposta é aquela, aponta a aula e você tenta de novo." },
      { tipo: "novo", texto: "Quem concluiu recebe um comprovante em PDF, assinado na tela, com número de registro." },
      { tipo: "novo", texto: "Nova tela de Ajuda: o mesmo conteúdo do treinamento, organizado por tela, para quem já sabe e travou em algo específico." },
      { tipo: "novo", texto: "Quando uma tela muda e a trilha é atualizada, quem já tinha concluído vê exatamente quais aulas mudaram, e relê só essas." },
      { tipo: "novo", texto: "Para quem administra o sistema: painel de quem treinou e quem falta. Treinamento pendente não bloqueia o acesso a nada — o painel existe para cobrar, não para trancar." },
    ],
  },
  {
    versao: "0.52.0",
    data: "2026-09-04",
    titulo: "Fechamento do recebimento e aviso ao fornecedor",
    mudancas: [
      { tipo: "novo", texto: "O recebimento agora fecha: ganha número (REC-2026-0014), deixa de ser editável e carimba a data de retirada nos itens do contrato." },
      { tipo: "novo", texto: "Ao fechar, o fornecedor recebe um e-mail com o romaneio em PDF — itens, patrimônio, quantidades e as ressalvas de avaria ou divergência." },
      { tipo: "novo", texto: "O romaneio fica disponível para baixar a qualquer momento depois do fechamento." },
      { tipo: "melhoria", texto: "A confirmação de fechamento diz exatamente o que vai acontecer e para qual e-mail — e exige marcar que está ciente de que não dá para voltar atrás." },
      { tipo: "melhoria", texto: "Se o e-mail falhar, o recebimento continua fechado e a tela avisa que o fornecedor não foi comunicado, em vez de fingir que deu tudo certo." },
    ],
  },
  {
    versao: "0.50.0",
    data: "2026-09-02",
    titulo: "Histórico de quem está com cada equipamento",
    mudancas: [
      { tipo: "novo", texto: "Cada peça agora tem tela própria, com o histórico completo de quem ficou com ela e por quanto tempo. É a tela que responde \"onde está o notebook do Fulano\" e \"quem estava com esta furadeira em julho\"." },
      { tipo: "novo", texto: "Dá para mover a peça entre obras e o almoxarifado, e mandar para manutenção em fornecedor. Antes o \"onde está\" era digitado no cadastro e nunca mais mudava — não havia como registrar que o equipamento saiu." },
      { tipo: "novo", texto: "Campos de celular e computador: IMEI (os dois, para aparelho com dois chips), número da linha, operadora, service tag, memória e configuração. Aparecem só nas peças de TI." },
      { tipo: "novo", texto: "Emitir e devolver termo passa a alimentar o histórico sozinho, na data do documento — não na data em que alguém lançou." },
      { tipo: "seguranca", texto: "Movimentação registrada não pode ser editada nem apagada: corrigir é encerrar a posse e abrir a seguinte, e as duas ficam visíveis. Apagar faria o histórico bater sem que ninguém pudesse explicar a diferença depois." },
      { tipo: "seguranca", texto: "Entregar equipamento a um funcionário exige termo assinado, sempre. Não existe caminho para registrar entrega a pessoa sem documento — é o que sustenta a cobrança por dano ou não devolução." },
      { tipo: "correcao", texto: "A devolução de um item do termo não aceita mais data anterior à da entrega." },
      { tipo: "correcao", texto: "O encerramento de um termo com devolução parcial anterior não grava mais uma linha duplicada, de duração zero, no histórico da peça." },
      { tipo: "correcao", texto: "Excluir uma peça que já tem histórico agora explica por que não dá — e o que fazer no lugar. Antes o botão parecia não funcionar: a página recarregava e a peça continuava na lista, sem nenhuma mensagem." },
      { tipo: "correcao", texto: "Encerrar ou cancelar um termo à noite deixava de registrar a volta da peça na data certa, e a peça ficava travada até o dia seguinte. Corrigido." },
      { tipo: "correcao", texto: "Cancelar um termo que já estava encerrado não repete mais a mesma linha no histórico da peça." },
      { tipo: "correcao", texto: "Quando a movimentação não pode ser gravada no cadastro da peça — falta de permissão, por exemplo — a tela agora avisa, em vez de dizer que deu tudo certo e deixar a peça no lugar antigo." },
      { tipo: "melhoria", texto: "O histórico guarda o nome de quem ficou com a peça no momento da posse. Renomear ou excluir uma obra depois não apaga mais o nome dela do histórico." },
    ],
  },
  {
    versao: "0.49.1",
    data: "2026-09-02",
    titulo: "Correção de segurança na consulta de situação dos termos",
    mudancas: [
      { tipo: "seguranca", texto: "A consulta que calcula a situação de cada termo (rascunho, em uso, devolvido) não respeitava o isolamento por empresa. Corrigido no mesmo dia em que o módulo entrou, antes de qualquer termo real ser emitido." },
    ],
  },
  {
    versao: "0.49.0",
    data: "2026-09-02",
    titulo: "Termo de responsabilidade por equipamento",
    mudancas: [
      { tipo: "novo", texto: "Novo módulo Termos: o equipamento sai do almoxarifado com documento assinado, dizendo quem recebeu, o que saiu, em que estado e até quando. Antes, quando a furadeira sumia, a conversa era memória contra memória." },
      { tipo: "novo", texto: "Cadastro de funcionários que recebem equipamento, com CPF, função, matrícula e obra." },
      { tipo: "novo", texto: "Assinatura na tela, com o dedo ou com o mouse, e ela sai impressa no PDF. O sistema guarda a hora e o IP de cada assinatura." },
      { tipo: "novo", texto: "Devolução item a item: quem devolve três de cinco itens registra os três, e o termo continua aberto pelos outros dois. O encerramento é que é assinado — uma vez só." },
      { tipo: "novo", texto: "O termo movimenta a Frota sozinho: emitir marca a peça como em uso, devolver a solta de volta para disponível. Ninguém precisa lembrar de atualizar duas telas." },
      { tipo: "novo", texto: "Documento FRM-EQ-001 em PDF, com o texto das cláusulas editável em Configurações — revisar cláusula é assunto do Jurídico e não precisa de atualização do sistema." },
      { tipo: "seguranca", texto: "Termo assinado não é apagado: cancela, com motivo, e continua no histórico. Só rascunho — que ainda não gastou número nem tirou peça da frota — pode ser excluído." },
    ],
  },
  {
    versao: "0.48.0",
    data: "2026-09-02",
    titulo: "Módulo Estoque",
    mudancas: [
      { tipo: "novo", texto: "Estoque com saldo de verdade para itens controlados por quantidade — cimento, escora, EPI, consumível. Entrada, saída, ajuste de inventário e baixa, com o saldo somado a cada lançamento." },
      { tipo: "novo", texto: "Painel com os quatro sinais que interessam: itens em ruptura (abaixo do ponto de pedido), itens parados há mais de 90 dias, saldos negativos e o consumo do período." },
      { tipo: "novo", texto: "Curva ABC por consumo: A são os itens que somam 80% do que saiu, B até 95%, C o resto. Ordenada por consumo, não por saldo — item parado com saldo alto é capital empatado, não item importante." },
      { tipo: "novo", texto: "Ponto de pedido por item. Quem não tiver o mínimo configurado simplesmente não aparece na lista de ruptura, em vez de poluir o alerta." },
      { tipo: "seguranca", texto: "Movimento lançado não pode ser editado nem apagado. Corrigir é estornar, e as duas linhas ficam visíveis no histórico — apagar faria o saldo bater sem que ninguém pudesse explicar a diferença depois." },
    ],
  },
  {
    versao: "0.47.0",
    data: "2026-09-01",
    titulo: "Menu organizado em grupos, e Recebimentos com acesso controlado",
    mudancas: [
      { tipo: "seguranca", texto: "A tela de Recebimentos estava acessível a qualquer usuário conectado, independente dos módulos liberados para ele. Agora é um módulo como os outros e respeita a permissão de cada pessoa." },
      { tipo: "melhoria", texto: "O menu passou a ser agrupado por área — Obra, Equipamento, Imóveis e Financeiro. O Loca cresceu de 8 para 14 telas, e lista corrida desse tamanho faz a pessoa desistir de procurar." },
      { tipo: "melhoria", texto: "Recebimentos apareceu no menu. Existia desde agosto e só era alcançável digitando o endereço." },
    ],
  },
  {
    versao: "0.46.0",
    data: "2026-09-01",
    titulo: "Frota — onde está cada peça",
    mudancas: [
      { tipo: "novo", texto: "Nova tela Frota: uma linha por peça de equipamento, com patrimônio, situação, onde está e de quem é. É a tela que responde \"onde está minha betoneira\"." },
      { tipo: "novo", texto: "A peça ganhou situação (disponível, em uso, em manutenção, baixada, perdida), obra onde está, propriedade (própria ou locada), número de série, ano e estado de conservação." },
      { tipo: "novo", texto: "Equipamento próprio da Sistenge passa a conviver com o locado no mesmo cadastro — notebook e desktop entram naturalmente, sem gambiarra." },
      { tipo: "novo", texto: "Categorias de equipamento já vêm cadastradas: Concretagem, Ferramenta manual, Ferramenta elétrica, Acesso e altura, Movimentação de carga, Energia, Medição e ensaio e TI." },
      { tipo: "melhoria", texto: "O cadastro da peça passou de 2 para 7 campos, e só o patrimônio é obrigatório: dá para cadastrar rápido agora e completar depois, peça por peça." },
      { tipo: "seguranca", texto: "Peça em uso não pode ser marcada como perdida ou baixada à mão. Isso apagaria em silêncio o fato de alguém ter assinado por ela — primeiro encerra-se o termo." },
    ],
  },
  {
    versao: "0.45.1",
    data: "2026-09-01",
    titulo: "Ajuste de segurança no fechamento",
    mudancas: [
      { tipo: "seguranca", texto: "A função interna que protege o mês fechado deixou de ficar exposta na API pública. Nada muda no uso: a proteção continua ativa." },
    ],
  },
  {
    versao: "0.45.0",
    data: "2026-09-01",
    titulo: "Fechamento mensal — o mês fechado para de mudar",
    mudancas: [
      { tipo: "novo", texto: "A obra ganhou o fechamento mensal: ao fechar uma competência, os números daquele mês ficam GRAVADOS — orçado, realizado do mês, acumulado, saldo, consumo e avanço." },
      { tipo: "novo", texto: "Mês fechado não muda mais. Se um preço for corrigido em outubro, setembro continua exatamente como foi fechado — o relatório que você já enviou continua batendo com o sistema." },
      { tipo: "novo", texto: "Dá para reabrir uma competência quando precisar corrigir, e a reabertura fica registrada com quem fez e quando." },
      { tipo: "melhoria", texto: "Cada mês mostra a variação contra o mês anterior, em pontos. \"Consumido 62%\" sozinho não diz se piorou; ao lado de \"+12 pts\", diz." },
    ],
  },
  {
    versao: "0.44.0",
    data: "2026-09-01",
    titulo: "A conta de cada item",
    mudancas: [
      { tipo: "novo", texto: "Um lançamento com contrato pode ser rateado entre os itens do contrato. Agora dá para responder quanto a betoneira custou, e não só quanto o contrato custou." },
      { tipo: "novo", texto: "Botão \"Ratear proporcionalmente\" preenche a sugestão pelo valor contratado de cada item — e você ajusta antes de salvar. O valor que fica gravado é o que você confirmou." },
      { tipo: "novo", texto: "O detalhe da obra ganhou o quadro Custo por item: orçado contra realizado, item por item, do maior desvio para o menor." },
      { tipo: "melhoria", texto: "A tela de rateio mostra quanto do lançamento ainda não foi atribuído a item nenhum. Atribuir só uma parte é permitido — o que não pode é você achar que fechou quando não fechou." },
    ],
  },
  {
    versao: "0.43.0",
    data: "2026-09-01",
    titulo: "Painel das obras e indicadores quinzenais",
    mudancas: [
      { tipo: "novo", texto: "A tela de Início ganhou o quadro Situação das obras: uma linha por obra, com prazo, avanço, orçamento consumido, projeção de estouro e o veredito de cada uma." },
      { tipo: "novo", texto: "As obras aparecem ordenadas por quem precisa de atenção primeiro. Quem projeta estouro em reais vem no topo; quem está sem informação vai para o fim, porque não saber não é o mesmo que estar mal." },
      { tipo: "novo", texto: "E-mail de indicadores nos dias 1 e 16, para os destinatários da organização: percentuais por obra, itens locados, previsão de desembolso até o fim dos contratos e o total de estouro projetado." },
      { tipo: "melhoria", texto: "O painel e o e-mail informam quantas obras estão sem dado suficiente para diagnosticar. Sem isso, obra em branco pareceria obra saudável." },
    ],
  },
  {
    versao: "0.42.0",
    data: "2026-09-01",
    titulo: "Orçamento de locação, e o estouro previsto antes de acontecer",
    mudancas: [
      { tipo: "novo", texto: "A obra passa a ter orçamento de locação, com detalhamento opcional por item. Revisar o orçamento cria uma nova versão — a anterior fica guardada, para o desvio poder ser explicado depois." },
      { tipo: "novo", texto: "O detalhe da obra mostra os três números juntos pela primeira vez: prazo decorrido, avanço físico e orçamento consumido." },
      { tipo: "novo", texto: "Projeção de estouro: se a obra consumiu 62% do orçamento tendo entregado 31%, o sistema avisa que ela terminaria no dobro do orçado — e diz quanto isso é em reais." },
      { tipo: "novo", texto: "Um veredito em uma frase: consumindo mais rápido que entrega, entregando mais que consome, ou consumo alinhado ao avanço." },
      { tipo: "melhoria", texto: "Quando há lançamentos na obra sem contrato vinculado, a tela informa o valor. Sem isso o consumo apareceria como 0% e pareceria que nada foi gasto." },
    ],
  },
  {
    versao: "0.41.0",
    data: "2026-09-01",
    titulo: "Avanço da obra, semana a semana",
    mudancas: [
      { tipo: "novo", texto: "A obra passa a ter início, fim previsto e fim real. Com isso o sistema calcula sozinho quanto do prazo já correu." },
      { tipo: "novo", texto: "Tela de Avanço: uma linha por obra, todas na mesma página, para lançar o percentual da semana de uma vez só. Lançar de novo na mesma semana corrige o número, não duplica." },
      { tipo: "novo", texto: "Enquanto você digita, a tela já mostra quantos pontos a obra está atrasada — prazo decorrido contra avanço informado." },
      { tipo: "novo", texto: "O detalhe da obra ganhou o bloco de avanço: percentual atual, prazo, desvio em pontos, previsão de término pelo ritmo das últimas semanas e as últimas 8 semanas lançadas." },
      { tipo: "novo", texto: "E-mail de segunda-feira para os responsáveis de cada obra, com prazo contra avanço, previsão de término e quantidade de itens locados em aberto." },
      { tipo: "novo", texto: "Quem lança o avanço recebe, no mesmo dia, a lista das obras que ficaram sem informação — para nenhuma semana passar em branco sem ninguém notar." },
    ],
  },
  {
    versao: "0.40.0",
    data: "2026-08-31",
    titulo: "Correção do botão de recebimento",
    mudancas: [
      { tipo: "correcao", texto: "O botão \"Registrar recebimento\" não criava nada — clicava e não acontecia nada, sem mensagem de erro. Corrigido." },
      { tipo: "novo", texto: "O cadastro de item ganhou o campo \"Controle no recebimento\": por quantidade (andaime, escora) ou por peça com patrimônio (betoneira, gerador). Sem ele, a conferência por patrimônio era inalcançável pela tela." },
    ],
  },
  {
    versao: "0.39.1",
    data: "2026-08-31",
    titulo: "O botão Salvar dos cadastros novos voltou a salvar",
    mudancas: [
      { tipo: "correcao", texto: "Cadastrar um item novo não gravava nada: o botão Salvar não dava erro, não dava aviso e não fazia nada. Corrigido." },
      { tipo: "correcao", texto: "O mesmo defeito impedia CRIAR obra, imóvel, contrato de imóvel, contrato de locação, fornecedor e lançamento financeiro. Editar um registro que já existia sempre funcionou; era só o cadastro novo. Todos os sete estão corrigidos." },
      { tipo: "melhoria", texto: "Nenhum formulário do sistema fica mais em silêncio: se algo impede o envio, o motivo aparece escrito acima dos botões. Era o que faltava para este defeito ter sido visto no primeiro clique, em vez de virar um Salvar que não fazia nada." },
    ],
  },
  {
    versao: "0.39.0",
    data: "2026-08-24",
    titulo: "Recebimento de equipamento",
    mudancas: [
      { tipo: "novo", texto: "O contrato ganhou a seção Recebimentos: registre o que chegou do fornecedor, item a item, com quem conferiu e o número da nota deles." },
      { tipo: "novo", texto: "Equipamento de valor passa a ser conferido por patrimônio — o sistema sabe QUAL betoneira chegou, não só que chegou uma. Material de repetição continua por quantidade." },
      { tipo: "novo", texto: "Dá para registrar que chegou algo fora do contrato, ou com avaria, sem ter de forçar o lançamento para conseguir salvar." },
      { tipo: "melhoria", texto: "A data do recebimento é a da entrega, não a do lançamento: quem digita dias depois no escritório corrige a data na tela." },
    ],
  },
  {
    versao: "0.38.0",
    data: "2026-08-24",
    titulo: "Os e-mails do Loca com a identidade da Sistenge",
    mudancas: [
      { tipo: "novo", texto: "Todo e-mail do Loca passa a sair com o logotipo da Sistenge no cabeçalho e, no rodapé, a razão social e o CNPJ da empresa cadastrados em Configurações." },
      { tipo: "melhoria", texto: "Os avisos de vencimento tinham ficado de fora do desenho: chegavam sem cabeçalho e sem rodapé. Agora são iguais aos outros." },
      { tipo: "melhoria", texto: "Quem responder a um e-mail do Loca agora é atendido: as respostas passam a chegar em uma caixa de verdade, e não no endereço de automação." },
      { tipo: "correcao", texto: "No e-mail de relatório, as linhas de subtotal e de total voltaram a ter fundo destacado. Sem ele, era fácil somar de novo o que já estava somado." },
      { tipo: "correcao", texto: "Fornecedor com \"&\" no nome — \"Móveis & Equipamentos\" — não desmonta mais a tabela do e-mail." },
      { tipo: "melhoria", texto: "Os e-mails passam a levar também uma versão em texto simples, o que reduz a chance de cair na caixa de spam." },
      { tipo: "seguranca", texto: "Modo de teste de e-mail: enquanto ligado, todo e-mail do sistema é desviado para os endereços de teste e nenhum destinatário real recebe nada. Os avisos represados saem normalmente quando o modo é desligado." },
    ],
  },
  {
    versao: "0.37.0",
    data: "2026-08-24",
    titulo: "Todo registro tem número",
    mudancas: [
      { tipo: "novo", texto: "Contratos, devoluções, vistorias, avarias, reparos, medidas disciplinares, entregas, folhas de limpeza e ocorrências passaram a ter número próprio: CTR-2026-0007, AVA-2026-0009, VIS-2026-0022." },
      { tipo: "novo", texto: "Os registros que já existiam foram numerados, na ordem em que foram criados e no ano de criação. O livro começa do começo." },
      { tipo: "novo", texto: "O número reinicia a cada ano e nunca tem buraco — nem quando algo dá errado no meio de um cadastro." },
      { tipo: "melhoria", texto: "Na lista de contratos, o número do Loca aparece ao lado do número do fornecedor. A busca acha pelos dois, e basta digitar \"9\" para achar o 0009." },
    ],
  },
  {
    versao: "0.36.0",
    data: "2026-08-24",
    titulo: "Seis formulários que recusavam campo em branco",
    mudancas: [
      { tipo: "correcao", texto: "Salvar os dados da empresa sem razão social, sem CNPJ ou sem qualquer outro campo opcional dava \"Invalid input: expected string, received null\". Corrigido." },
      { tipo: "correcao", texto: "O mesmo erro impedia salvar fornecedor, contrato de equipamento, item locado sem devolução prevista, lançamento financeiro sem contrato e a redefinição de senha de um usuário." },
      { tipo: "correcao", texto: "Salvar o relatório automático por e-mail não funcionava, pelo mesmo motivo." },
      { tipo: "melhoria", texto: "Agora existe uma verificação que percorre TODOS os formulários do sistema e reprova a entrega se algum voltar a recusar campo em branco. O defeito tinha voltado três vezes." },
    ],
  },
  {
    versao: "0.35.0",
    data: "2026-08-24",
    titulo: "Cada obra recebe o aviso que é dela",
    mudancas: [
      { tipo: "novo", texto: "Os avisos de vencimento passaram a sair por obra: cada obra recebe só o que é dela. Quem está vinculado à obra recebe automaticamente." },
      { tipo: "novo", texto: "A obra ganhou um campo de e-mails extras, para avisar quem não tem login no Loca — mestre de obra, encarregado terceirizado, e-mail do almoxarifado." },
      { tipo: "novo", texto: "A lista de Configurações virou a central: recebe tudo, de todas as obras, agrupado por obra. Quem já estava lá continua recebendo, agora organizado." },
      { tipo: "novo", texto: "Obra sem ninguém para avisar não perde o aviso — ele vai para a central, marcado, para que a falta seja visível." },
      { tipo: "correcao", texto: "Salvar uma obra sem endereço, sem responsável ou sem centro de custo dava \"Dados inválidos\" sem dizer qual campo. Corrigido." },
      { tipo: "correcao", texto: "Se o registro do envio falhasse, o mesmo aviso era reenviado todo dia sem que nada acusasse. Agora a falha é registrada." },
    ],
  },
  {
    versao: "0.34.0",
    data: "2026-08-23",
    titulo: "Clicar no mês abre as despesas dele",
    mudancas: [
      { tipo: "novo", texto: "No gráfico da tela inicial, clicar num mês abre o Financeiro já filtrado pelos lançamentos que vencem naquele mês. Se houver obra selecionada, ela vai junto." },
      { tipo: "novo", texto: "O Financeiro ganhou filtro por mês de vencimento. Vale para qualquer mês, não só os do gráfico — dá para procurar aquela conta do ano passado." },
      { tipo: "novo", texto: "No fluxo de caixa, o nome do mês na tabela também leva aos lançamentos dele." },
      { tipo: "melhoria", texto: "Ao filtrar por mês, o Financeiro avisa que a projeção dos contratos não entra na lista — ela é estimativa, não conta a pagar. Sem isso o total da barra pareceria não bater com a soma da tela." },
    ],
  },
  {
    versao: "0.33.0",
    data: "2026-08-23",
    titulo: "Limpeza fechada e o documento assinado de volta",
    mudancas: [
      { tipo: "novo", texto: "A semana de limpeza agora se fecha: o Encarregado registra quem limpou, como avaliou a semana e o que observou na conferência. Antes toda semana ficava marcada como \"Sem avaliação\" para sempre." },
      { tipo: "novo", texto: "As 44 tarefas da folha de limpeza ficaram editáveis em Configurações → Catálogo de limpeza. Dá para mudar o texto, o ambiente, a frequência e a ordem em que aparecem na folha." },
      { tipo: "novo", texto: "Uma tarefa pode sair da folha impressa sem ser apagada: alojamento sem lavanderia não precisa da tarefa do tanque, e ocultá-la preserva o histórico das semanas que já a marcaram." },
      { tipo: "novo", texto: "O documento assinado volta para o sistema: depois de imprimir, colher a assinatura e digitalizar, o PDF pode ser anexado à medida disciplinar, à entrega ao alojado e à folha da semana." },
      { tipo: "melhoria", texto: "O nome do ambiente aceita até 80 caracteres. Com o limite anterior, seis tarefas criadas pelo próprio sistema não podiam ser reeditadas pela tela." },
    ],
  },
  {
    versao: "0.32.0",
    data: "2026-08-23",
    titulo: "Nova tela de entrada",
    mudancas: [
      { tipo: "melhoria", texto: "As telas de entrada, recuperação e troca de senha passaram a ter o logo da Sistenge sobre fundo claro, com os campos centralizados — o mesmo padrão do SST Manager." },
      { tipo: "melhoria", texto: "A versão do sistema aparece no rodapé da tela de entrada." },
    ],
  },
  {
    versao: "0.31.1",
    data: "2026-08-23",
    titulo: "Imóveis encerrados fora da lista",
    mudancas: [
      { tipo: "melhoria", texto: "A lista de imóveis não mostra mais os encerrados por padrão. Eles continuam acessíveis: basta escolher \"Encerrado\" no filtro de Status. O contador e o custo mensal passam a refletir só o que está em uso." },
    ],
  },
  {
    versao: "0.31.0",
    data: "2026-08-23",
    titulo: "Versão e data nos documentos, e tabelas no padrão do RH",
    mudancas: [
      { tipo: "novo", texto: "Todo documento agora traz a versão do texto e a data de publicação no cabeçalho de cada página — \"Versão 1.2 · 22/08/2026\". É o que identifica qual texto o empregado assinou." },
      { tipo: "novo", texto: "A versão é editável em Configurações → Templates de documentos, junto com o texto: ao revisar uma cláusula, aumente a versão. A data se atualiza sozinha ao salvar, sem depender de alguém lembrar." },
      { tipo: "melhoria", texto: "As tabelas dos documentos ganharam o formato dos originais do RH: cabeçalho com fundo cheio, linhas alternadas, grade completa e primeira coluna em negrito." },
      { tipo: "correcao", texto: "A matriz de responsabilidades da Política de Alojamento estava errada: saía como lista de papel e atribuições, quando a original é uma matriz de atividade por papel (R, A, C, I). Refeita, com o detalhamento por papel logo abaixo." },
    ],
  },
  {
    versao: "0.30.0",
    data: "2026-08-23",
    titulo: "Anexos na Política de Alojamento",
    mudancas: [
      { tipo: "correcao", texto: "Na Política de Alojamento, a matriz de responsabilidades e a tabela de infrações apareciam DUAS vezes: embaralhadas em texto corrido no meio dos itens 10 e 11.3, e corretas no fim do documento. O texto embaralhado saiu." },
      { tipo: "melhoria", texto: "As duas tabelas passaram a ser Anexo I e Anexo II, cada um em página própria, e os itens 10 e 11.3 agora as citam. Revisar uma penalidade deixa de exigir mexer na cláusula que a invoca." },
      { tipo: "melhoria", texto: "No Termo de Compromisso, a tabela de penalidades virou Anexo I, e o empregado assina declarando ciência de um anexo identificável." },
      { tipo: "correcao", texto: "Cadastrar ocupante sem preencher CPF, e registrar reparo sem preencher Executor, falhavam com erro genérico. Qualquer campo opcional deixado em branco causava isso." },
      { tipo: "correcao", texto: "Na lista de fornecedores, o nome e os botões de ação nunca apareciam ao mesmo tempo: rolar até a lixeira empurrava o nome para fora da tela. As duas colunas agora ficam fixas." },
    ],
  },
  {
    versao: "0.29.1",
    data: "2026-08-23",
    titulo: "Entregas com PDF preenchido",
    mudancas: [
      { tipo: "novo", texto: "As entregas registradas passam a gerar o formulário já preenchido — FRM-RH-003 para chaves e FRM-RH-004 para o kit —, como já acontecia com a medida disciplinar. Antes o registro existia no sistema mas a folha saía em branco." },
      { tipo: "novo", texto: "Um aceite registrado por engano pode ser desfeito por quem gere cadastros." },
      { tipo: "correcao", texto: "No formulário do kit, a caixa do lençol nunca era marcada no documento preenchido: o nome do item era escrito de duas formas diferentes no sistema e no PDF." },
    ],
  },
  {
    versao: "0.29.0",
    data: "2026-08-22",
    titulo: "Aceite eletrônico do Termo de Compromisso",
    mudancas: [
      { tipo: "novo", texto: "Na lista de ocupantes é possível registrar o aceite eletrônico do Termo de Compromisso. O termo gerado passa a trazer a data, a hora e o IP do aceite no lugar da linha para assinar à mão." },
      { tipo: "melhoria", texto: "Um aceite já registrado não é sobrescrito: a data do primeiro aceite é a que vale como prova do momento original." },
      { tipo: "seguranca", texto: "O aceite eletrônico é complemento do termo em papel, não substituto: ele comprova que a confirmação partiu daquela sessão autenticada, naquele momento, e não a identidade de quem assinou. O termo assinado continua sendo o documento de referência até parecer do Jurídico." },
    ],
  },
  {
    versao: "0.28.0",
    data: "2026-08-22",
    titulo: "Rotina de limpeza do alojamento",
    mudancas: [
      { tipo: "novo", texto: "A tela do imóvel ganhou o controle da limpeza: abrir a semana, ver as semanas anteriores com a avaliação do Encarregado e baixar a folha já com o período preenchido." },
      { tipo: "novo", texto: "O catálogo de 44 tarefas de limpeza pode ser criado de uma vez, a partir do padrão do FRM-RH-005, e depois fica editável pela organização. A folha impressa passa a usar esse catálogo." },
      { tipo: "melhoria", texto: "A folha semanal traz só as tarefas diárias e semanais; as mensais saem numa folha separada. É o que faz a impressão semanal caber e deixa de gastar papel com o que só se faz uma vez por mês." },
    ],
  },
  {
    versao: "0.27.0",
    data: "2026-08-22",
    titulo: "Medidas disciplinares e entregas ao alojado",
    mudancas: [
      { tipo: "novo", texto: "A tela do imóvel ganhou o registro de medidas disciplinares (advertência e suspensão). O sistema recusa suspensão acima de 30 dias, que é o limite do art. 474 da CLT, e gera o FRM-RH-002 já preenchido para assinatura." },
      { tipo: "novo", texto: "Registro de entregas ao alojado — chaves e kit de alojamento — com data de entrega, data de devolução e tratativa. O que foi entregue e ainda não voltou aparece primeiro na lista." },
      { tipo: "seguranca", texto: "Medidas disciplinares são visíveis apenas para quem gere cadastros. Quem tem acesso à obra não passa a ter, por isso, acesso à advertência de um colega. Excluir uma medida é permitido só ao master, e a ação fica registrada na auditoria." },
      { tipo: "correcao", texto: "Nos documentos preenchidos pelo sistema, as caixas marcadas apareciam vazias: o X era maior que a caixa e ficava recortado." },
    ],
  },
  {
    versao: "0.26.0",
    data: "2026-08-22",
    titulo: "Política de Alojamento no sistema",
    mudancas: [
      { tipo: "novo", texto: "A Política de Alojamento (POL-RH-001) passa a ser gerada pelo próprio sistema, com as 16 seções, a matriz de responsabilidades e a tabela de infrações e penalidades. Fica em Imóveis → Documentos, junto dos formulários." },
      { tipo: "melhoria", texto: "A política caiu de 14 para 7 páginas impressas, sem cortar uma linha do conteúdo — só com o padrão tipográfico do sistema." },
      { tipo: "melhoria", texto: "O texto da política também pode ser revisado em Configurações → Templates de documentos, o que dispensa republicar o arquivo a cada ajuste do Jurídico." },
    ],
  },
  {
    versao: "0.25.0",
    data: "2026-08-22",
    titulo: "Formulários do alojamento prontos para imprimir",
    mudancas: [
      { tipo: "novo", texto: "Quatro formulários do alojamento passam a sair do próprio sistema, no padrão visual da Sistenge: medida disciplinar (FRM-RH-002), entrega e devolução de chaves com checklist de conservação (FRM-RH-003), recebimento e devolução do kit (FRM-RH-004) e o checklist semanal de limpeza (FRM-RH-005). Ficam em Imóveis → Documentos, prontos para baixar e preencher à mão." },
      { tipo: "novo", texto: "O checklist de limpeza tem duas folhas: a semanal, com as tarefas diárias e semanais, e uma folha mensal separada só com as tarefas de frequência mensal — assim a folha que vai para a obra toda semana não carrega o que só se faz uma vez por mês." },
      { tipo: "melhoria", texto: "O texto de qualquer um desses formulários pode ser editado em Configurações → Templates de documentos, sem depender de atualização do sistema." },
      { tipo: "correcao", texto: "As caixas de marcação dos formulários não estavam aparecendo no PDF — as opções saíam como texto solto e as colunas de vistoria, em branco. Agora são desenhadas e imprimem em qualquer leitor." },
    ],
  },
  {
    versao: "0.24.0",
    data: "2026-08-22",
    titulo: "Termo de Compromisso de Alojamento",
    mudancas: [
      { tipo: "novo", texto: "O termo gerado no ocupante do imóvel agora é o Termo de Compromisso de Alojamento (FRM-RH-001) por inteiro: as 22 regras de convivência, o consentimento informado de câmeras (CFTV), a cláusula do armário individual, a tabela de penalidades e o canal de denúncias. Antes saía uma versão curta, com quatro parágrafos genéricos." },
      { tipo: "novo", texto: "O cadastro do ocupante ganhou função, número do quarto e número do armário. Esses dados saem preenchidos no termo; os que o sistema não guarda (RG, data de admissão, encarregado e contato de emergência) saem como linha em branco, para preencher à mão." },
      { tipo: "melhoria", texto: "Os templates de documentos, em Configurações, aparecem agrupados por módulo — fica claro de onde cada documento é gerado." },
      { tipo: "melhoria", texto: "Contratos e termos passaram a sair com o logotipo da Sistenge no cabeçalho, no lugar do nome escrito por extenso." },
      { tipo: "melhoria", texto: "Ao cadastrar um ocupante, o sistema agora avisa se a data de saída for anterior à de entrada, em vez de aceitar em silêncio." },
      { tipo: "correcao", texto: "Os documentos de várias páginas passam a trazer o rodapé com a numeração (\"Página 2 de 3\") em todas as folhas — importante para comprovar que nenhuma página foi retirada." },
    ],
  },
  {
    versao: "0.23.0",
    data: "2026-08-07",
    titulo: "Telas de detalhe mais rápidas e correção na cobrança por período",
    mudancas: [
      { tipo: "correcao", texto: "Entre 21h e a meia-noite, o custo estimado do contrato cobrava um período inteiro a mais, e a coluna \"Custo até hoje\" dos relatórios saía com um dia extra de locação. A causa era a mesma da versão anterior — o sistema já considerava o dia seguinte —, mas em outro ponto do cálculo. O dia passa a ser sempre o de Brasília também aqui." },
      { tipo: "correcao", texto: "No último dia do mês, depois das 21h, a projeção do fluxo de caixa começava do mês seguinte e deixava o mês corrente de fora." },
      { tipo: "correcao", texto: "No dia 31 de dezembro, depois das 21h, um contrato novo era numerado com o ano seguinte." },
      { tipo: "melhoria", texto: "As telas de imóvel, contrato e vistoria abrem muito mais rápido. Antes elas esperavam TODAS as informações — contratos, contas, reparos, fotos, anexos — antes de mostrar qualquer coisa. Agora o cabeçalho e o resumo aparecem de imediato e cada bloco vai chegando à medida que fica pronto." },
      { tipo: "correcao", texto: "Na tela do contrato, o histórico de auditoria aparecia logo abaixo do título, antes do resumo do contrato. Voltou para o fim da página." },
      { tipo: "seguranca", texto: "Nas listas de reparos e ocorrências do imóvel, quem tem acesso somente de leitura via os botões de anexar e de excluir. Eles não funcionavam, mas não deviam estar visíveis — as demais listas da mesma tela já os escondiam." },
      { tipo: "melhoria", texto: "O formulário de reparo do imóvel passou a validar os campos na hora, e o valor não aceita mais texto inválido: antes qualquer coisa que não fosse número era gravada como R$ 0,00, sem avisar." },
      { tipo: "correcao", texto: "Os avisos em amarelo (relatório sem assinatura, CNPJ já cadastrado) estavam com o texto claro demais sobre o fundo e ficavam difíceis de ler." },
      { tipo: "correcao", texto: "Em Financeiro e Imóveis, os indicadores do topo podiam discordar da tabela: as condições dos filtros eram aplicadas em dois lugares separados, e bastava um deles ficar de fora para os totais somarem um recorte diferente do que a lista mostrava." },
      { tipo: "correcao", texto: "Digitar um endereço que não existe levava a uma página em branco com texto em inglês. Agora aparece uma tela em português com um botão para voltar ao início." },
    ],
  },
  {
    versao: "0.22.0",
    data: "2026-08-06",
    titulo: "Filtros ao vivo e correção no cálculo de datas",
    mudancas: [
      { tipo: "correcao", texto: "Entre 21h e a meia-noite o sistema considerava o dia seguinte. Isso fazia contas com vencimento para hoje aparecerem como vencidas, cobrava um dia a mais no cálculo de multa e juros da baixa, e imprimia os contratos, termos e laudos com a data de amanhã. O dia passa a ser sempre o de Brasília." },
      { tipo: "melhoria", texto: "A busca das listagens aplica sozinha enquanto você digita, com um botão para limpar — antes era preciso apertar Enter. Quem preferir, Enter continua funcionando." },
      { tipo: "melhoria", texto: "Os filtros ficaram iguais em todas as listas e aplicam na hora, sem botão \"Filtrar\". Um botão \"Limpar\" aparece quando há algum filtro ativo." },
      { tipo: "correcao", texto: "Filtrar por obra deixava de considerar a busca que você já tinha digitado. Agora os filtros se somam." },
      { tipo: "correcao", texto: "Mudar um filtro estando na página 3 mantinha o pedido pela página 3 de um resultado que passou a ter uma só, e a lista aparecia vazia. Agora volta para a primeira página." },
      { tipo: "melhoria", texto: "As telas de imóvel, contrato e vistoria abrem mais rápido: os anexos passaram a ser liberados de uma vez, em vez de um por um." },
      { tipo: "melhoria", texto: "Todas as telas abrem mais rápido: os dados do seu usuário e a lista de obras eram consultados várias vezes para montar uma única página, e agora são consultados uma vez só." },
      { tipo: "melhoria", texto: "As telas sem nenhum registro agora explicam para que serve aquele cadastro, em vez de só dizer que está vazio." },
      { tipo: "melhoria", texto: "Os indicadores de Financeiro e Imóveis ganharam ícone e cor conforme a situação — vencido em vermelho, pago em verde." },
    ],
  },
  {
    versao: "0.21.0",
    data: "2026-08-06",
    titulo: "Nova navegação",
    mudancas: [
      { tipo: "novo", texto: "O menu lateral agora fica recolhido, só com os ícones, e se abre quando você passa o mouse — sobra bem mais espaço para as tabelas e os relatórios." },
      { tipo: "novo", texto: "Busca rápida: aperte Ctrl+K (ou ⌘+K no Mac) em qualquer tela para pular direto para um módulo ou começar um cadastro, navegando pelas setas do teclado." },
      { tipo: "novo", texto: "Uma trilha no topo mostra onde você está — por exemplo “Início › Contratos › Novo” — e leva de volta com um clique." },
      { tipo: "novo", texto: "No celular e no tablet o menu virou uma gaveta que abre pelo botão de três linhas, em vez da faixa de ícones que rolava para o lado no pé da tela." },
      { tipo: "melhoria", texto: "Seu nome, perfil, “Meu perfil” e “Sair” ficam reunidos no menu do avatar, no canto superior direito." },
      { tipo: "melhoria", texto: "O topo da tela acompanha a rolagem, então a busca e o menu do usuário estão sempre à mão." },
      { tipo: "melhoria", texto: "As telas de entrar, recuperar senha e definir nova senha ganharam uma apresentação em duas colunas." },
      { tipo: "melhoria", texto: "Ao abrir uma listagem ou um imóvel, contrato ou vistoria, aparece um esboço da própria tela em vez de um indicador genérico — a página deixa de “saltar” quando os dados chegam." },
      { tipo: "novo", texto: "Endereço inexistente passa a mostrar uma tela própria, dentro do sistema, com atalho de volta ao Início." },
      { tipo: "melhoria", texto: "A tela de erro mostra um código do ocorrido, que você pode informar ao pedir suporte." },
      { tipo: "melhoria", texto: "A tela de “sem conexão” acompanha o tema claro ou escuro do seu aparelho." },
    ],
  },
  {
    versao: "0.20.0",
    data: "2026-08-06",
    titulo: "Nova identidade visual",
    mudancas: [
      { tipo: "novo", texto: "O Loca passa a ter a mesma cara do Sistenge People: fundo claro, cartões brancos com sombra leve, cantos arredondados e o vermelho da Sistenge reservado ao logotipo e às marcações de urgência." },
      { tipo: "novo", texto: "Modo escuro. O botão de sol/lua no topo da tela alterna entre claro e escuro, e por padrão o sistema segue a preferência do seu computador ou celular." },
      { tipo: "melhoria", texto: "Textos e números em tipografia nova (Inter), com os valores em dinheiro alinhados em coluna para facilitar a comparação entre linhas." },
      { tipo: "melhoria", texto: "Campos, botões e listas de seleção ficaram maiores e do mesmo tamanho em todas as telas — antes uma lista de seleção podia aparecer menor que o campo ao lado." },
      { tipo: "melhoria", texto: "Tabelas com mais respiro entre as linhas, ficando mais fáceis de ler em telas grandes." },
      { tipo: "melhoria", texto: "Excluir um registro abre uma janela de confirmação dentro do sistema, e o motivo aparece ali mesmo quando a exclusão é recusada — antes era o aviso cinza do navegador e o motivo surgia num canto da tela." },
      { tipo: "melhoria", texto: "A tela de erro passa a mostrar um código do ocorrido, que você pode informar ao pedir suporte." },
      { tipo: "melhoria", texto: "Contratos, termos e e-mails do sistema seguem a mesma paleta das telas." },
      { tipo: "seguranca", texto: "O sistema passa a enviar cabeçalhos de segurança que impedem que suas telas sejam embutidas em outros sites e restringem de onde o navegador pode carregar conteúdo." },
    ],
  },
  {
    versao: "0.19.4",
    data: "2026-07-29",
    titulo: "Exclusão de registros voltou a funcionar",
    mudancas: [
      { tipo: "correcao", texto: "Excluir imóvel, obra, contrato ou lançamento não tinha efeito: a tela recarregava e o registro continuava na lista. Agora a exclusão é concluída." },
      { tipo: "melhoria", texto: "Se uma exclusão for recusada (por permissão, por exemplo), o motivo aparece na tela em vez de falhar em silêncio." },
      { tipo: "melhoria", texto: "Excluir contrato passa a pedir confirmação, como nas demais telas." },
      { tipo: "seguranca", texto: "A rotina de exclusão do banco deixa de ficar acessível a quem não está autenticado." },
    ],
  },
  {
    versao: "0.19.3",
    data: "2026-07-27",
    titulo: "Tela de Configurações reorganizada",
    mudancas: [
      { tipo: "melhoria", texto: "Configurações agrupadas em “Organização” (atalhos) e “Automações de e-mail”, com layout mais limpo." },
    ],
  },
  {
    versao: "0.19.2",
    data: "2026-07-27",
    titulo: "Correção do gráfico do painel",
    mudancas: [
      { tipo: "correcao", texto: "As barras do gráfico de desembolso do painel voltaram a aparecer (não estavam sendo desenhadas)." },
    ],
  },
  {
    versao: "0.19.1",
    data: "2026-07-27",
    titulo: "E-mail de avisos com obra e custo mensal",
    mudancas: [
      { tipo: "melhoria", texto: "O e-mail de avisos de vencimento agora mostra a obra e o custo mensal de cada item." },
    ],
  },
  {
    versao: "0.19.0",
    data: "2026-07-27",
    titulo: "Numeração automática de contrato",
    mudancas: [
      { tipo: "melhoria", texto: "Novo contrato já vem com um número sugerido (CT-ano-sequência), que você pode ajustar." },
    ],
  },
  {
    versao: "0.18.0",
    data: "2026-07-27",
    titulo: "App instalável com uso offline básico",
    mudancas: [
      { tipo: "novo", texto: "Uso offline básico: ao perder a conexão, o app mostra uma tela amigável em vez de erro." },
      { tipo: "melhoria", texto: "Ícones do aplicativo em alta resolução (192/512) para instalar na tela inicial do celular." },
    ],
  },
  {
    versao: "0.17.0",
    data: "2026-07-27",
    titulo: "Histórico por entidade e logs estruturados",
    mudancas: [
      { tipo: "novo", texto: "Linha do tempo de auditoria na tela do contrato e do imóvel (quem criou/alterou/excluiu), visível ao Master." },
      { tipo: "melhoria", texto: "Logs do servidor em formato estruturado (JSON), facilitando diagnóstico e monitoramento." },
    ],
  },
  {
    versao: "0.16.0",
    data: "2026-07-27",
    titulo: "Cobrança de avaria e aviso de CNPJ duplicado",
    mudancas: [
      { tipo: "novo", texto: "Gerar cobrança (conta a pagar) direto de uma avaria, que passa a “cobrada” e fica vinculada ao lançamento." },
      { tipo: "melhoria", texto: "Aviso ao cadastrar fornecedor com CNPJ já existente, com opção de salvar mesmo assim." },
    ],
  },
  {
    versao: "0.15.0",
    data: "2026-07-27",
    titulo: "Contrato de equipamento em PDF e ajustes de documentos",
    mudancas: [
      { tipo: "novo", texto: "Geração do contrato de locação de equipamento em PDF, com template editável (variáveis) e itens do contrato." },
      { tipo: "melhoria", texto: "Termo de responsabilidade passa a citar a Política de Alojamento e a entrega de chaves." },
    ],
  },
  {
    versao: "0.14.0",
    data: "2026-07-27",
    titulo: "Segurança: senha no primeiro acesso e dados sensíveis ocultos",
    mudancas: [
      { tipo: "seguranca", texto: "Troca de senha obrigatória no primeiro acesso (e após redefinição pelo administrador)." },
      { tipo: "seguranca", texto: "Dados sensíveis (CPF, conta e chave PIX) aparecem mascarados, com opção de revelar sob demanda." },
    ],
  },
  {
    versao: "0.13.0",
    data: "2026-07-27",
    titulo: "Painel com gráfico e filtro por obra",
    mudancas: [
      { tipo: "novo", texto: "Filtro por obra no painel inicial: todos os números e o gráfico respeitam a obra escolhida." },
      { tipo: "novo", texto: "Gráfico de desembolso previsto (12 meses) com pago, pendente e projeção dos contratos." },
      { tipo: "novo", texto: "Indicadores de imóveis no painel: quantidade e custo mensal dos contratos vigentes." },
    ],
  },
  {
    versao: "0.12.0",
    data: "2026-07-26",
    titulo: "Busca, ordenação e paginação nas listas",
    mudancas: [
      { tipo: "melhoria", texto: "Busca por texto nas listas de obras, itens, contratos, fornecedores, imóveis e financeiro." },
      { tipo: "melhoria", texto: "Ordenação por coluna (clique no título) e paginação em todas as listas principais." },
      { tipo: "melhoria", texto: "Desempenho: as listas passam a carregar por página, sem trazer tudo de uma vez." },
    ],
  },
  {
    versao: "0.11.0",
    data: "2026-07-26",
    titulo: "Ciclo de vida do contrato de imóvel",
    mudancas: [
      { tipo: "novo", texto: "Reajuste do aluguel por percentual, com efeito no valor e registro no histórico." },
      { tipo: "novo", texto: "Aditivo de contrato: altera valor e/ou prazo preservando o histórico de mudanças." },
      { tipo: "novo", texto: "Encerramento/distrato do contrato com data e motivo (encerra a vigência e sai da projeção do fluxo)." },
      { tipo: "novo", texto: "Histórico versionado do contrato (timeline de aditivos, reajustes e encerramentos)." },
    ],
  },
  {
    versao: "0.10.0",
    data: "2026-07-26",
    titulo: "Financeiro: contas recorrentes e baixa com conciliação",
    mudancas: [
      { tipo: "novo", texto: "Gerar contas a pagar recorrentes dos contratos de imóvel e de locação (uma parcela por mês), sem duplicar meses já gerados." },
      { tipo: "novo", texto: "Baixa de conta com conciliação: valor efetivamente pago, data, número da NF e anexo do comprovante." },
      { tipo: "novo", texto: "Cálculo automático de multa e juros por atraso, com sugestão aplicável na baixa." },
    ],
  },
  {
    versao: "0.9.1",
    data: "2026-07-26",
    titulo: "Editar documentos da biblioteca",
    mudancas: [
      { tipo: "melhoria", texto: "Agora dá para editar o nome, a descrição e a categoria dos documentos da biblioteca do alojamento." },
    ],
  },
  {
    versao: "0.9.0",
    data: "2026-07-26",
    titulo: "Biblioteca de documentos do alojamento",
    mudancas: [
      { tipo: "novo", texto: "Biblioteca de documentos em Imóveis: normativos, formulários e placas padronizadas para consultar, baixar e imprimir." },
      { tipo: "novo", texto: "Categorias de documentos (normativos, formulários, placas, comunicação) com upload por administradores e download para toda a equipe." },
    ],
  },
  {
    versao: "0.8.0",
    data: "2026-07-26",
    titulo: "Acesso por obra nos imóveis e melhorias no contrato",
    mudancas: [
      { tipo: "seguranca", texto: "Imóveis e relatórios agora respeitam o acesso por obra: cada usuário vê apenas os dados das obras a que tem acesso." },
      { tipo: "novo", texto: "Identificação do equipamento (nº de série/registro/tag) nos itens do contrato." },
      { tipo: "novo", texto: "Aditivos e renovações: é possível anexar novos documentos ao contrato ao longo do tempo, além do original." },
      { tipo: "melhoria", texto: "Nova disposição da tela do contrato: adicionar item e itens primeiro, depois o relatório de retirada e os documentos do contrato." },
    ],
  },
  {
    versao: "0.7.0",
    data: "2026-07-26",
    titulo: "Versionamento e novidades",
    mudancas: [
      { tipo: "novo", texto: "Página “Novidades” com o histórico de versões e melhorias do sistema, acessível pelo menu." },
      { tipo: "novo", texto: "Número da versão visível no rodapé do menu." },
      { tipo: "melhoria", texto: "Processo de versionamento (SemVer) documentado para todas as alterações futuras." },
    ],
  },
  {
    versao: "0.6.0",
    data: "2026-07-26",
    titulo: "Segurança, auditoria e integridade",
    mudancas: [
      { tipo: "seguranca", texto: "Correção crítica: impedida a autopromoção de usuário a “master”." },
      { tipo: "novo", texto: "Trilha de auditoria: registro de quem criou, alterou ou excluiu registros, com tela em Configurações." },
      { tipo: "melhoria", texto: "Exclusões passam a ser reversíveis (soft-delete) em obras, contratos, lançamentos e imóveis." },
      { tipo: "correcao", texto: "Custo de devolução parcial corrigido (não cobra mais a quantidade cheia) — na tela do contrato e no fluxo de caixa." },
      { tipo: "melhoria", texto: "Alertas por e-mail mais robustos: uma falha não interrompe as demais e as datas seguem o fuso de São Paulo." },
      { tipo: "melhoria", texto: "Integridade de dados: número de contrato único por organização e índices de desempenho." },
      { tipo: "melhoria", texto: "Acessibilidade nos filtros de relatórios e indicador de carregamento entre telas." },
    ],
  },
  {
    versao: "0.5.0",
    data: "2026-07-26",
    titulo: "Evolução dos imóveis e da plataforma",
    mudancas: [
      { tipo: "novo", texto: "Cadastro completo da empresa (CNPJ, endereço, representante) usado nos contratos." },
      { tipo: "novo", texto: "Templates de documentos editáveis com variáveis (contrato de imóvel e termo)." },
      { tipo: "novo", texto: "Acesso modular por usuário: cada pessoa vê apenas os módulos liberados." },
      { tipo: "novo", texto: "Fornecedores vinculados a obras, com busca e filtro na lista." },
      { tipo: "novo", texto: "IPTU e seguro fiança no contrato do imóvel, somando ao custo mensal." },
      { tipo: "novo", texto: "Dados bancários do imóvel para pagamento e assinatura no contrato." },
      { tipo: "melhoria", texto: "Imóveis entram no fluxo de caixa (projeção da parcela mensal)." },
      { tipo: "melhoria", texto: "Edição de contratos de imóvel já cadastrados." },
      { tipo: "melhoria", texto: "Relatório de custo de imóveis com subtotal por obra; logo da Sistenge nos PDFs." },
    ],
  },
  {
    versao: "0.4.0",
    data: "2026-07-25",
    titulo: "Módulo de Imóveis",
    mudancas: [
      { tipo: "novo", texto: "Cadastro de imóveis com histórico de contratos, caução, contatos e anexos." },
      { tipo: "novo", texto: "Contas de consumo (água, luz, gás...) mês a mês, com lançamento no financeiro." },
      { tipo: "novo", texto: "Vistorias com fotos, reparos e ocorrências do imóvel." },
      { tipo: "novo", texto: "Ocupantes e emissão de contrato e termo de responsabilidade em PDF." },
      { tipo: "novo", texto: "Alertas de fim de contrato, reajuste e imóvel sem contrato." },
      { tipo: "novo", texto: "Relatórios exclusivos de imóveis (custo, a vencer, consumo, reparos, caução)." },
    ],
  },
  {
    versao: "0.3.0",
    data: "2026-07-24",
    titulo: "Relatórios v2",
    mudancas: [
      { tipo: "novo", texto: "Novos relatórios: ociosidade, custo por fornecedor e avarias." },
      { tipo: "novo", texto: "Filtros por fornecedor, status e período; subtotais e total geral." },
      { tipo: "novo", texto: "Gráficos de barras na tela e no PDF dos relatórios agregados." },
      { tipo: "novo", texto: "Envio automático de relatório por e-mail (semanal ou mensal)." },
      { tipo: "correcao", texto: "Correção do menu do usuário que quebrava ao abrir." },
    ],
  },
  {
    versao: "0.2.0",
    data: "2026-07-24",
    titulo: "Financeiro, usuários e identidade visual",
    mudancas: [
      { tipo: "novo", texto: "Fluxo de caixa com lançamentos e projeção dos contratos." },
      { tipo: "novo", texto: "Gestão de usuários, meu perfil e filtro por obra." },
      { tipo: "novo", texto: "E-mails de acesso (novo usuário e redefinição de senha)." },
      { tipo: "novo", texto: "Login com a logo da Sistenge e recuperação de senha." },
      { tipo: "novo", texto: "Múltiplos prazos de aviso por e-mail (ex.: 30/15/3 dias)." },
      { tipo: "melhoria", texto: "Identidade visual da Sistenge (vermelho da marca) e data/hora nas assinaturas de vistoria." },
    ],
  },
  {
    versao: "0.1.0",
    data: "2026-07-23",
    titulo: "Lançamento (MVP)",
    mudancas: [
      { tipo: "novo", texto: "Controle de locações por obra: obras, fornecedores, itens e contratos." },
      { tipo: "novo", texto: "Movimentação com devolução parcial e saldo por item." },
      { tipo: "novo", texto: "Vistorias com fotos e registro de avarias." },
      { tipo: "novo", texto: "Financeiro (contas a pagar) e alertas de vencimento por e-mail." },
      { tipo: "novo", texto: "Relatórios em PDF e Excel; aplicativo instalável (PWA)." },
    ],
  },
];
