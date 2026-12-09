/**
 * Números do artigo "Até onde a IA ajuda?" usados em mais de um slide.
 * Fonte: Tabelas 1 e 2, Seção 5.1 e Figura 1 do artigo; achados do NIEL vêm do relatório do Pedro.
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
    nome: "Salvar uma referência e removê-la",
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
    plataforma: "Emulador Android 14 · NIEL",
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

/** Número com vírgula decimal (0,37). */
export function fmt(n: number, casas = 2): string {
  return n.toFixed(casas).replace(".", ",");
}
