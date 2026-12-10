/**
 * Números do artigo (versão em `prism`) usados nos slides.
 * Fonte: Tabelas 1 e 2, Seção 5.1 e Figura 1 do artigo; heurísticas e achados em comum vêm dos
 * quatro relatórios de execução (Jardel, Julio, Avelino e Pedro).
 */

export type Avaliador = "Julio" | "Jardel" | "Avelino" | "Pedro";

export type Persona = "Mariana" | "Beatriz" | "Lucas";

/** Tabela 1: tarefas do teste de usabilidade. */
export const tarefas: {
  id: string;
  nome: string;
  personas: Persona[];
  criterio: string;
}[] = [
  {
    id: "T1",
    nome: "Salvar luminárias sem cair em anúncios",
    personas: ["Mariana"],
    criterio: "3 Pins orgânicos na pasta “Sala”, sem abrir anúncio",
  },
  {
    id: "T2",
    nome: "Salvar uma referência e removê‑la",
    personas: ["Mariana"],
    criterio: "O Pin entra na pasta “Sala” e depois sai dela",
  },
  {
    id: "T3",
    nome: "Reajustar o feed inicial",
    personas: ["Beatriz"],
    criterio: "Achar o controle de reajuste do feed em menos de 20 s",
  },
  {
    id: "T4",
    nome: "Ver a foto sem ícones e voltar ao mesmo ponto",
    personas: ["Beatriz"],
    criterio: "Foto sem botões por cima e volta com os mesmos vizinhos",
  },
  {
    id: "T5",
    nome: "Achar uma referência verde na pasta",
    personas: ["Mariana", "Beatriz"],
    criterio: "Localizar o Pin verde sem rolagem exaustiva",
  },
  {
    id: "T6",
    nome: "Publicar um Pin com link e ler as métricas",
    personas: ["Lucas"],
    criterio: "Publicar e achar o indicador “Cliques de saída”",
  },
];

export const personas: { nome: Persona; descricao: string }[] = [
  { nome: "Mariana", descricao: "reúne referências de decoração" },
  { nome: "Beatriz", descricao: "busca referências de moda" },
  { nome: "Lucas", descricao: "publica Pins para divulgar produtos" },
];

/** Tabela 2: onde cada um executou e quantas rupturas registrou em T1–T6. */
export const execucao: {
  nome: Avaliador;
  plataforma: string;
  tipo: "android" | "web" | "agente";
  rupturas: number[];
  total: number;
  severidadeMedia: number;
}[] = [
  {
    nome: "Julio",
    plataforma: "Android · Moto g14",
    tipo: "android",
    rupturas: [4, 3, 2, 1, 1, 4],
    total: 15,
    severidadeMedia: 2.1,
  },
  {
    nome: "Jardel",
    plataforma: "Web · Windows 10",
    tipo: "web",
    rupturas: [5, 0, 1, 1, 1, 2],
    total: 10,
    severidadeMedia: 2.3,
  },
  {
    nome: "Avelino",
    plataforma: "Web · Windows 10",
    tipo: "web",
    rupturas: [2, 1, 2, 2, 2, 2],
    total: 11,
    severidadeMedia: 3.1,
  },
  {
    nome: "Pedro",
    plataforma: "Android 14 · emulador Pixel 7",
    tipo: "agente",
    rupturas: [4, 4, 6, 3, 2, 3],
    total: 22,
    severidadeMedia: 2.4,
  },
];

/** Figura 1: problemas distintos de cada avaliador, depois da consolidação em 27 problemas. */
export const problemasPorAvaliador: Record<Avaliador, number> = {
  Pedro: 19,
  Jardel: 10,
  Julio: 10,
  Avelino: 10,
};

/** Figura 1: concordância na detecção (any-two agreement) de cada par. */
export const concordanciaPares: { a: Avaliador; b: Avaliador; valor: number }[] = [
  { a: "Julio", b: "Avelino", valor: 0.67 },
  { a: "Julio", b: "Pedro", valor: 0.45 },
  { a: "Avelino", b: "Pedro", valor: 0.38 },
  { a: "Jardel", b: "Julio", valor: 0.25 },
  { a: "Jardel", b: "Avelino", valor: 0.25 },
  { a: "Jardel", b: "Pedro", valor: 0.21 },
];

/**
 * Heurística principal (a primeira registrada) de cada uma das 58 rupturas dos quatro relatórios.
 * H9 e H10 só aparecem como secundárias.
 */
export const heuristicas: { id: string; nome: string; porAvaliador: Record<Avaliador, number> }[] =
  [
    {
      id: "H1",
      nome: "Visibilidade do status",
      porAvaliador: { Julio: 0, Jardel: 3, Avelino: 3, Pedro: 7 },
    },
    {
      id: "H2",
      nome: "Correspondência com o mundo real",
      porAvaliador: { Julio: 4, Jardel: 0, Avelino: 0, Pedro: 2 },
    },
    {
      id: "H3",
      nome: "Controle e liberdade",
      porAvaliador: { Julio: 1, Jardel: 2, Avelino: 1, Pedro: 2 },
    },
    {
      id: "H4",
      nome: "Consistência e padrões",
      porAvaliador: { Julio: 1, Jardel: 0, Avelino: 1, Pedro: 3 },
    },
    {
      id: "H5",
      nome: "Prevenção de erros",
      porAvaliador: { Julio: 1, Jardel: 1, Avelino: 0, Pedro: 2 },
    },
    {
      id: "H6",
      nome: "Reconhecimento em vez de memorização",
      porAvaliador: { Julio: 2, Jardel: 2, Avelino: 4, Pedro: 3 },
    },
    {
      id: "H7",
      nome: "Flexibilidade e eficiência",
      porAvaliador: { Julio: 4, Jardel: 1, Avelino: 2, Pedro: 2 },
    },
    {
      id: "H8",
      nome: "Estética e design minimalista",
      porAvaliador: { Julio: 2, Jardel: 1, Avelino: 0, Pedro: 1 },
    },
    {
      id: "H9",
      nome: "Recuperação de erros",
      porAvaliador: { Julio: 0, Jardel: 0, Avelino: 0, Pedro: 0 },
    },
    {
      id: "H10",
      nome: "Ajuda e documentação",
      porAvaliador: { Julio: 0, Jardel: 0, Avelino: 0, Pedro: 0 },
    },
  ];

/** Quantos dos 27 problemas distintos foram achados por 4, por 2 ou 3 e por um só avaliador. */
export const problemasPorAlcance = { todos: 4, doisOuTres: 6, umSo: 17 };

/**
 * Os 4 problemas achados pelos quatro e a primeira heurística que cada um registrou para ele
 * (tabela de comparação do relatório do Pedro).
 */
export const achadosPorTodos: { tarefa: string; nome: string; h: Record<Avaliador, string> }[] = [
  {
    tarefa: "T1",
    nome: "Anúncios iguais aos Pins orgânicos",
    h: { Jardel: "H5", Julio: "H5", Avelino: "H4", Pedro: "H1" },
  },
  {
    tarefa: "T3",
    nome: "Controle do feed escondido",
    h: { Jardel: "H6", Julio: "H2", Avelino: "H6", Pedro: "H2" },
  },
  {
    tarefa: "T5",
    nome: "Pasta sem filtro nem busca",
    h: { Jardel: "H7", Julio: "H7", Avelino: "H7", Pedro: "H7" },
  },
  {
    tarefa: "T6",
    nome: "Métricas só em conta comercial",
    h: { Jardel: "H6", Julio: "H2", Avelino: "H1", Pedro: "H1" },
  },
];

/** Número com vírgula decimal (0,37). */
export function fmt(n: number, casas = 2): string {
  return n.toFixed(casas).replace(".", ",");
}
