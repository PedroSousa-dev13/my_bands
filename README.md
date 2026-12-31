# Metal Beasts

Como adoro música, decidi fazer este website para demonstrar e salientar os meus gostos musicais. Não é uma loja, nem uma base de dados — é a minha parede. Os discos estão lá todos, na ordem em que entraram na minha vida, e cada um tem uma razão para ocupar o espaço que ocupa.

A ideia começou com uma pergunta simples: se alguém entrasse na minha casa, quais são os discos que lhe havia de mostrar primeiro? A resposta eram catorze. Esses catorze são este site.

## A parede

A home é um carrossel de discos que rodam devagar, com as capas reais — nada de desenhos por cima, a arte é a do disco. Ao lado, o nome do álbum que está na frente, o artista, o ano e a editora, como se fosse a ficha de arquivo de um museu. Podes avançar disco a disco com as setas do teclado, fazer swipe no telemóvel ou dar hold e puxar o carrossel.

![A parede de discos](docs/screenshots/home.png)

## Cada disco tem a sua história

Cada álbum tem a sua própria página: o disco em grande, os dados todos (artista, ano, editora, país, género) e, mais importante, o porquê de estar na parede. Umas linhas curtas sobre o que o disco significa e duas frases soltas que lhe ficaram coladas — a crítica que o definiu, a frase que volta sempre que o toco.

Há também um botão para ouvir: cada disco tem um excerto oficial, para quem não o conhece poder julgar por si mesmo. Enquanto algo toca, aparece um mini player no canto inferior esquerdo com capa, progresso, pausa/retoma e parar.

![A página de um disco](docs/screenshots/album.png)

## A parede por décadas

No fundo da home, a coleção arrumada por décadas — 1980s, 1990s, 2000s e 2020s — em prateleiras onde cada disco aparece maior, com o nome do álbum, o artista e o ano sempre à vista. As décadas com um só disco ficam com essa peça em destaque; no telemóvel, a mesma ordem transforma-se numa lista simples de ler.

![A parede por décadas](docs/screenshots/timeline.png)

![A parede por décadas no telemóvel](docs/screenshots/phone.png)

## E os números

Por baixo das prateleiras, cinco números que resumem a parede sem eu ter de dizer nada: catorze discos, quarenta e dois anos, cinco países, doze editoras, sete géneros. É o retrato estatístico de uma educação musical.

## Correr localmente

```bash
bun install
bun run dev        # http://localhost:5367/my_bands/
bun run build      # dist/ + 404.html para deep links
bun run typecheck
bun run test
```

## Ver ao vivo

O site está publicado em:

- GitHub Pages: https://pedrosousa-dev13.github.io/my_bands
- GitLab Pages: https://pedrosousa-dev13.gitlab.io/pessoal/my-bands/

O código fonte, incluindo as capas e as notas, está neste repositório. Se um dia os catorze discos deixarem de ser os certos, a parede muda — o site é só a moldura.
