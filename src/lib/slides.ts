import Capa from "@/components/slides/decks/01-capa";
import Foco from "@/components/slides/decks/02-foco";
import Relacionados from "@/components/slides/decks/03-relacionados";
import Roteiro from "@/components/slides/decks/04-roteiro";
import Execucao from "@/components/slides/decks/05-execucao";
import Planejamento from "@/components/slides/decks/06-planejamento";
import Coleta from "@/components/slides/decks/07-coleta";
import Niel from "@/components/slides/decks/08-niel";
import Analise from "@/components/slides/decks/09-analise";
import AchadosComuns from "@/components/slides/decks/10-achados-comuns";
import Concordancia from "@/components/slides/decks/11-concordancia";
import GanhosLimites from "@/components/slides/decks/12-ganhos-limites";
import Recomendacoes from "@/components/slides/decks/13-recomendacoes";
import Conclusao from "@/components/slides/decks/14-conclusao";
import Encerramento from "@/components/slides/decks/15-encerramento";

/**
 * `presenter`: quem apresenta o slide (Jardel, Julio, Pedro ou Avelino); vazio = a definir.
 * `notes`: o que mencionar para a turma. Ambos aparecem no rodapé fora da tela cheia.
 *
 * Divisão: Jardel abre e fecha (introdução, trabalhos relacionados, recomendações e conclusão);
 * Julio apresenta o estudo de caso e a etapa de planejamento; Pedro, a coleta e a análise; Avelino,
 * a discussão (achados em comum, concordância, ganhos e limitações).
 */
export const slides = [
  {
    title: "Capa",
    Component: Capa,
    presenter: "Jardel",
    notes:
      "Apresentar o squad Amigos do Nielsen e o trabalho: um relato de avaliação de usabilidade do Pinterest com apoio de IA generativa no planejamento, na coleta e na análise.",
  },
  {
    title: "Objetivo",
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
    title: "Roteiro do teste",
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
      "Cada um executou as 6 tarefas sozinho, no lugar da persona, sem ver o caminho esperado, entre 06 e 09/12, e registrou toda ruptura com heurística de Nielsen e severidade de 0 a 4. Cada ponto é uma ruptura. Julio no Android (Moto g14), Jardel e Avelino na Web, Pedro num emulador Android 14 (Pixel 7) por meio de um agente, com o Pinterest em inglês. Toda tarefa quebrou para 3 ou 4 avaliadores. Na T2 do Avelino havia duas linhas idênticas no relatório e contamos uma. Limitação: os avaliadores eram o próprio squad, então é mais inspeção guiada por tarefas do que teste com usuários representativos.",
  },
  {
    title: "Etapa 1: planejamento",
    Component: Planejamento,
    presenter: "Julio",
    notes:
      "A IA classificou os 30 comentários e acertou na escolha dos problemas: toda tarefa gerou rupturas para pelo menos 3 dos 4. Mas os caminhos esperados nem sempre existiam. T3: o roteiro mandava tocar em 'Ajustar feed inicial'; no aparelho, a opção se chama 'Refinar suas recomendações'. T4: tocar na foto não escondia os botões ('nada aconteceu'). T6: as métricas só aparecem em conta comercial, e todos esbarraram nisso. Preencher a ferramenta, o prompt e o que o squad mudou no roteiro.",
  },
  {
    title: "Etapa 2: coleta",
    Component: Coleta,
    presenter: "Pedro",
    notes:
      "Cada avaliador escolheu como usar a IA. Avelino executou as seis tarefas na Web sem IA na navegação e só depois usou o Gemini para organizar e redigir os registros de rupturas a partir do PDF do roteiro. Julio executou no app Android, registrando cada passo numa planilha, e depois usou o Claude Sonnet 5.5 (versão web) para padronizar a escrita do passo a passo. Jardel executou na Web usando o Gemini como guia: a cada passo enviava capturas de tela e relatava o que aconteceu, e a IA ajudava a identificar rupturas e sugeria uma classificação preliminar. Pedro delegou a execução ao NIEL, agente que ele desenvolveu (próximo slide).",
  },
  {
    title: "Coleta com o agente NIEL",
    Component: Niel,
    presenter: "Pedro",
    notes:
      "O NIEL roda num emulador Android. A cada passo, o Claude Opus 5.5 lê a tela como lista de elementos de acessibilidade e age por toque, digitação, rolagem ou pinça; cada tarefa é gravada em vídeo. Recebeu só o texto das tarefas, com restrições explícitas ('Não abra nenhum anúncio' na T1, 'Não converta a conta para conta comercial' na T6). Levou 7,1 minutos e custou US$ 2,08; a T1 e a T3 foram refeitas com limite de 80 passos porque esgotaram os 40 iniciais. No primeiro celular, o que ele lê: cada caixa é um elemento. Nos vídeos: excluir um Pin salvo fica escondido em 'Edit' com o dedo pressionado, e o controle 'Tune feed' só apareceu por acaso, depois de 44 passos. No total, 22 rupturas e 9 problemas que ninguém mais registrou.",
  },
  {
    title: "Etapa 3: análise e classificação",
    Component: Analise,
    presenter: "Pedro",
    notes:
      "Jardel: o Gemini sugeriu heurísticas e severidades a partir dos relatos e das capturas; isso virou rascunho, e os casos com mais de uma heurística possível (H3/H5 na T1, H6/H10 na T6) ficaram para a validação do grupo. Avelino: depois da execução manual, o Gemini estruturou as tabelas de rupturas e atribuiu heurísticas e severidades com justificativas; as classificações foram mantidas e levadas à revisão do grupo, sobretudo pela severidade média mais alta (3,1). Julio classificou à mão e depois deu ao Claude Sonnet 5.5 a planilha das execuções: o modelo achou 9 violações a mais, e outras 4 sugestões foram descartadas; a severidade sugerida foi validada e mantida. Pedro: o modelo listou as rupturas com heurística, severidade e minuto do vídeo; a revisão dos vídeos corrigiu uma (na T4, a pinça do agente caiu sobre 'Close'; o achado real é a foto fora da árvore de acessibilidade). À direita, a mão da IA no texto: uma severidade 4 justificada com 'a maioria das usuárias', a partir de uma única observação; o texto foi gerado pelo Gemini ao redigir a partir do roteiro.",
  },
  {
    title: "Achados em comum",
    Component: AchadosComuns,
    presenter: "Avelino",
    notes:
      "Consolidamos as 58 rupturas em 27 problemas distintos: 4 achados pelos quatro, 6 por dois ou três e 17 por um só (9 deles só do NIEL). Os quatro achados por todos: anúncios iguais aos Pins orgânicos (T1), controle do feed escondido (T3), pasta sem filtro nem busca (T5) e métricas só em conta comercial (T6). Mesmo nesses, só a T5 recebeu a mesma heurística dos quatro (H7). À direita, a heurística principal de cada ruptura: H1, visibilidade do status (13, sendo 7 do NIEL), H6, reconhecimento em vez de memorização (11), e H7, flexibilidade e eficiência (9), foram as mais citadas; H6 e H7 aparecem nos quatro relatórios. H9 e H10 nunca foram a heurística principal.",
  },
  {
    title: "Concordância entre os avaliadores",
    Component: Concordancia,
    presenter: "Avelino",
    notes:
      "Na detecção, a concordância entre pares (Hertzum & Jacobsen, 2001) teve média 0,37: Julio e Avelino foram o par mais próximo (0,67), Jardel ficou mais afastado de todos (0,21 a 0,25). Na classificação dos 10 problemas achados por 2 ou mais, o alfa de Krippendorff foi 0,27 para heurística e 0,37 para severidade; o kappa de Fleiss, só nos 4 problemas achados pelos quatro, deu 0,28. Amostra pequena, mas tudo aponta na mesma direção: cada avaliador viu e classificou o Pinterest de um jeito.",
  },
  {
    title: "Ganhos, limitações e riscos",
    Component: GanhosLimites,
    presenter: "Avelino",
    notes:
      "Ganhos: tarefas com critérios verificáveis e relatórios comparáveis; na coleta, mais rupturas, evidência em vídeo e problemas de acessibilidade. Limites: a IA descreveu a interface que imaginava, e o custo foi para a execução; o agente só vê o que a interface expõe (o rótulo de anúncio não está na árvore, e ele não vê um zoom que volta sozinho); uma execução não esgota os problemas. Riscos: confundir falha da IA com problema da interface e confiar na classificação; a IA não reduziu o efeito do avaliador, e a severidade média do Avelino (3,1) ficou bem acima das demais. Só as pessoas viram o rótulo discreto dos anúncios e os modais na Web, separaram falhas da IA e explicaram diferenças entre plataformas.",
  },
  {
    title: "Recomendações",
    Component: Recomendacoes,
    presenter: "Jardel",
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
