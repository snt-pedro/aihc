import Capa from "@/components/slides/decks/01-capa";
import Foco from "@/components/slides/decks/02-foco";
import Relacionados from "@/components/slides/decks/03-relacionados";
import Roteiro from "@/components/slides/decks/04-roteiro";
import Execucao from "@/components/slides/decks/05-execucao";
import Planejamento from "@/components/slides/decks/06-planejamento";
import Coleta from "@/components/slides/decks/07-coleta";
import AchadosNiel from "@/components/slides/decks/08-achados-niel";
import Analise from "@/components/slides/decks/09-analise";
import Concordancia from "@/components/slides/decks/10-concordancia";
import GanhosLimites from "@/components/slides/decks/11-ganhos-limites";
import Recomendacoes from "@/components/slides/decks/12-recomendacoes";
import Conclusao from "@/components/slides/decks/13-conclusao";
import Encerramento from "@/components/slides/decks/14-encerramento";

/**
 * `presenter`: quem apresenta o slide (Jardel, Julio, Pedro ou Avelino); vazio = a definir.
 * `notes`: o que mencionar para a turma. Ambos aparecem no rodapé fora da tela cheia.
 *
 * Divisão: Jardel abre e fecha (introdução, trabalhos relacionados, conclusão); Julio apresenta o
 * estudo de caso e a etapa de planejamento; Pedro, a coleta e a análise com o NIEL; Avelino, a
 * discussão crítica e as recomendações.
 */
export const slides = [
  {
    title: "Capa",
    Component: Capa,
    presenter: "Jardel",
    notes:
      "Apresentar o squad Amigos do Nielsen e a pergunta do artigo: até onde a IA ajuda numa avaliação de usabilidade? Avaliamos o Pinterest com IA no planejamento, na coleta e na análise.",
  },
  {
    title: "O foco é o processo",
    Component: Foco,
    presenter: "Jardel",
    notes:
      "Avaliar dá trabalho: teste de usabilidade e avaliação heurística pedem tempo e análise (Barbosa & Silva). LLMs ajudam, mas podem gerar conteúdo plausível e incorreto (Ji et al.), e isso pode entrar na avaliação como fato. Usamos IA nas três etapas e, em cada uma, olhamos o que ela fez bem, onde errou e o que só a equipe resolveu. O Pinterest é o caso; o processo é o assunto.",
  },
  {
    title: "Trabalhos relacionados",
    Component: Relacionados,
    presenter: "Jardel",
    notes:
      "Calvano et al. (IUI 2025) pediram a ChatGPT, Mistral e Gemini até 5 tarefas para um sistema de citologia nasal, a partir da descrição e de capturas de tela. No melhor caso (GPT-4o), 90% das tarefas eram viáveis, e o ChatGPT teve as melhores notas de um especialista em IHC (4,7 utilidade, 3,8 precisão, 4,6 completude). Mesmo assim, as tarefas não seriam usadas sem alterações. A diferença aqui: as tarefas partem de comentários reais, a IA também entra na coleta e na análise, e tudo é conferido na interface real.",
  },
  {
    title: "Estudo de caso: do comentário à tarefa",
    Component: Roteiro,
    presenter: "Julio",
    notes:
      "O Pinterest é o produto do nosso projeto de redesign em UX (QXD0211), o que permitiu reaproveitar 3 personas: Mariana (decoração), Beatriz (moda) e Lucas (divulga produtos). A IA classificou 30 comentários negativos da Play Store e os problemas mais relatados viraram 6 tarefas, cada uma com preparação, cenário, critério de sucesso e caminho esperado.",
  },
  {
    title: "Execução do teste",
    Component: Execucao,
    presenter: "Julio",
    notes:
      "Cada um executou as 6 tarefas sozinho, no lugar da persona, sem ver o caminho esperado, e registrou toda ruptura com heurística de Nielsen e severidade de 0 a 4. Cada ponto é uma ruptura. Julio no Android, Jardel e Avelino na Web, Pedro num emulador via agente. Toda tarefa quebrou para 3 ou 4 avaliadores. Na T2 do Avelino havia duas linhas idênticas no relatório e contamos uma. Limitação: os avaliadores eram o próprio squad, então é mais inspeção guiada por tarefas do que teste com usuários representativos.",
  },
  {
    title: "Etapa 1: planejamento",
    Component: Planejamento,
    presenter: "Julio",
    notes:
      "A IA acertou na escolha dos problemas: todas as tarefas geraram rupturas para pelo menos 3 dos 4. Mas os caminhos esperados nem sempre existiam. T3: o roteiro mandava tocar em 'Ajustar feed inicial'; no aparelho, a opção se chama 'Refinar suas recomendações'. T4: tocar na foto não escondia os botões ('nada aconteceu'). T6: as métricas só aparecem em conta comercial, e todos esbarraram nisso. Preencher a ferramenta, o prompt e o que o squad mudou no roteiro.",
  },
  {
    title: "Etapa 2: coleta com o NIEL",
    Component: Coleta,
    presenter: "Pedro",
    notes:
      "Cada um usou a IA como quis na coleta (preencher como Julio, Jardel e Avelino usaram). Pedro delegou a execução ao NIEL, um agente que ele desenvolveu para apps Android. A cada passo, o Claude Opus 5.5 lê a tela como lista de elementos de acessibilidade e age por toque, digitação, rolagem ou pinça; cada tarefa é gravada em vídeo com os toques marcados. Recebeu só o texto das tarefas com restrições. Levou 7,1 minutos e custou US$ 2,08; a T1 e a T3 foram refeitas com limite de 80 passos porque esgotaram os 40 iniciais.",
  },
  {
    title: "O que o NIEL viu",
    Component: AchadosNiel,
    presenter: "Pedro",
    notes:
      "Trechos reais das gravações. Excluir um Pin salvo fica escondido em 'Edit' com o dedo pressionado; depois de excluir, o botão 'Sala' continua como se nada tivesse mudado; arquivar a pasta Receitas não muda o feed (só o NIEL registrou); e o controle 'Tune feed' só apareceu por acaso, depois de 44 passos. Os quadradinhos dizem quantos dos 4 avaliadores registraram o mesmo problema. No total, 22 rupturas e 9 problemas que ninguém mais viu.",
  },
  {
    title: "Etapa 3: análise",
    Component: Analise,
    presenter: "Pedro",
    notes:
      "O modelo recebeu o registro de cada tarefa e listou as rupturas com heurística, severidade e o minuto do vídeo. A revisão dos vídeos corrigiu uma: na T4, a pinça do agente caiu sobre 'Close' e fechou o visualizador. Isso foi falha do agente; o achado real é que a foto nem aparece na árvore de acessibilidade (à direita, só os botões e a folha têm caixa). Nos relatórios também aparece a mão da IA: uma severidade 4 justificada com 'a maioria das usuárias', a partir de uma única observação. Preencher como os outros três usaram a IA na classificação.",
  },
  {
    title: "Concordância entre os avaliadores",
    Component: Concordancia,
    presenter: "Avelino",
    notes:
      "Consolidamos as rupturas em 27 problemas distintos. Na detecção, a concordância entre pares (Hertzum & Jacobsen, 2001) teve média 0,37: Julio e Avelino foram o par mais próximo (0,67), Jardel ficou mais afastado de todos (0,21 a 0,25). Na classificação dos 10 problemas achados por 2 ou mais, o alfa de Krippendorff foi 0,27 para heurística e 0,37 para severidade; o kappa de Fleiss, só nos 4 problemas achados pelos 4, deu 0,28. Exemplo: os anúncios indistinguíveis foram achados por todos, mas receberam H1, H4 ou H5. Amostra pequena, mas tudo aponta na mesma direção.",
  },
  {
    title: "Ganhos, limites e riscos",
    Component: GanhosLimites,
    presenter: "Avelino",
    notes:
      "Ganhos: tarefas com critérios verificáveis e relatórios comparáveis; na coleta, mais rupturas, evidência em vídeo e problemas de acessibilidade. Limites: a IA descreveu a interface que imaginava, e o custo foi para a execução; o agente só vê o que a interface expõe (o rótulo de anúncio não está na árvore, e ele não vê um zoom que volta sozinho); uma execução não esgota os problemas. Riscos: confundir falha da IA com problema da interface e confiar na classificação; a IA não reduziu o efeito do avaliador, e a severidade média do Avelino (3,1) ficou bem acima das demais. Só as pessoas viram o rótulo discreto dos anúncios e os modais na Web, separaram falhas da IA e explicaram diferenças entre plataformas.",
  },
  {
    title: "Recomendações",
    Component: Recomendacoes,
    presenter: "Avelino",
    notes:
      "Cinco lições: partir de dados reais; validar o roteiro com um piloto curto em cada plataforma; tratar a IA como mais um avaliador e exigir evidência (passos, capturas ou vídeo); calibrar heurística e severidade em grupo, com a sugestão da IA como começo da conversa; e registrar prompts e decisões desde o início.",
  },
  {
    title: "Conclusão",
    Component: Conclusao,
    presenter: "Jardel",
    notes:
      "No planejamento, a IA escolheu bem os problemas, mas descreveu caminhos que não existiam. Na coleta e na análise, acelerou e ampliou a cobertura, mas teve pontos cegos, misturou falhas próprias com problemas reais e não deixou a classificação mais consistente. Por isso ela funcionou melhor como mais um avaliador, revisado por pessoas. Próximos passos: repetir com usuários de fora da equipe e comparar roteiros feitos com e sem IA.",
  },
  {
    title: "Encerramento",
    Component: Encerramento,
    presenter: "Jardel",
    notes: "Agradecer e abrir para perguntas.",
  },
];
