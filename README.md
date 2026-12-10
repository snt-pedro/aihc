## Executar localmente

### Pré-requisitos
- Node.js 22+ com npm

### Passo a passo

```bash
cd nielsen-pinterest-resultado
npm install
npm run dev
```

Abra o endereço que aparece no terminal (`http://localhost:8080`, ou a próxima porta livre).

### Atalhos na apresentação

| Tecla | Ação |
|---|---|
| ← → | Slide anterior / próximo |
| F | Tela cheia (esconde o roteiro do apresentador) |
| R | Reiniciar o cronômetro |
| P | Exportar todos os slides para PDF (abre a janela de impressão: escolha "Salvar como PDF") |

Fora da tela cheia, o rodapé mostra quem apresenta o slide e o que falar. Ele não aparece no PDF.

O cronômetro do cabeçalho tem duração e tempo extra configuráveis em `TIMER`, no topo de
`src/components/slides/CountdownTimer.tsx`. Quando o tempo acaba, ele conta negativo com uma chama
acesa até o limite extra e, depois disso, fica parado piscando.

A transição entre slides (deslizar, esmaecer ou nenhuma) e a duração ficam em `TRANSITION`, no topo
de `src/routes/slides.$index.tsx`. Ela funciona no Chrome e no Edge; em outros navegadores o slide
troca sem animação.

### Exportar PDF sem URL nem data nas páginas

Ao apertar **P**, abre a janela de impressão do navegador. No Chrome/Edge, abra **Mais definições** e:

- mais configurações -> desmarque **Cabeçalhos e rodapés** (senão a URL aparece no canto inferior esquerdo de cada slide)

O navegador lembra essa opção nas próximas exportações.

## Divisão da apresentação

| Slides | Quem | Assunto |
|---|---|---|
| 1–3 | Jardel | Capa, objetivo, trabalhos relacionados |
| 4–6 | Julio | Roteiro do teste, execução do teste, etapa 1 (planejamento) |
| 7–9 | Pedro | Etapa 2 (coleta), coleta com o agente NIEL, etapa 3 (análise e classificação) |
| 10–12 | Avelino | Achados em comum, concordância, ganhos, limitações e riscos |
| 13–15 | Jardel | Recomendações, conclusão e encerramento |

O apresentador e o roteiro de cada slide ficam em `src/lib/slides.ts`.

O texto segue o artigo em `prism` (LaTeX). As caixas amarelas **A preencher** marcam o que ele ainda
deixa em aberto (ferramenta, prompt e mudanças no roteiro do planejamento; tempo gasto com e sem IA).
Elas saem no PDF: troque o texto ou remova a caixa antes de apresentar.

Os números de "Achados em comum" (heurística principal de cada ruptura e os quatro problemas achados
por todos) foram contados nos quatro relatórios de execução e estão em `src/lib/dados.ts`.

## Estrutura

```
src/
  components/slides/
    decks/            um arquivo por slide (01-capa.tsx … 15-encerramento.tsx)
    SlideLayout.tsx   cabeçalho, rodapé, SlideTitle, Verdict e a caixa TodoBox
    Phone.tsx         celular com captura ou trecho de vídeo do NIEL (no PDF, sai a imagem)
    PresenterNotes.tsx  rodapé do apresentador
  lib/
    slides.ts         ordem dos slides, apresentador e roteiro de cada um
    dados.ts          números do artigo e dos relatórios usados nos gráficos
  routes/             páginas (/slides/$index)
  styles.css          tema dos slides (cores, tamanhos de fonte, tabelas)
public/
  pinterest.png       logo
  niel/               trechos .mp4 e miniaturas de runs\destaques e capturas do agente
```

## Contribuir

Crie uma branch a partir da `main`:
   ```bash
   git checkout main
   git pull
   git checkout -b slide-escopo-ajustes
   ```