<div align="center">

# 🦸 Classificador de Heróis

**Desafio 1** da Formação **Lógica de Programação** na plataforma **DIO**.

Projeto em JavaScript que consulta heróis pelo nome ou descobre o nível a partir de um valor de XP.  
A interação acontece no **console**, com um menu simples.

<br>

<img src="https://img.shields.io/badge/JavaScript-Node.js-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
<img src="https://img.shields.io/badge/Desafio-01-E50914?style=for-the-badge" alt="Desafio 1" />
<img src="https://img.shields.io/badge/DIO-L%C3%B3gica%20de%20Programa%C3%A7%C3%A3o-6C63FF?style=for-the-badge" alt="DIO" />
<img src="https://img.shields.io/badge/Console-111111?style=for-the-badge&logo=windowsterminal&logoColor=white" alt="Console" />
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />

<br>

<img src="https://img.shields.io/badge/Ferro-71797E?style=flat-square" alt="Ferro" />
<img src="https://img.shields.io/badge/Bronze-CD7F32?style=flat-square" alt="Bronze" />
<img src="https://img.shields.io/badge/Prata-C0C0C0?style=flat-square" alt="Prata" />
<img src="https://img.shields.io/badge/Ouro-FFD700?style=flat-square&labelColor=000" alt="Ouro" />
<img src="https://img.shields.io/badge/Platina-7DD3FC?style=flat-square&labelColor=0C4A6E" alt="Platina" />
<img src="https://img.shields.io/badge/Ascendente-7C3AED?style=flat-square" alt="Ascendente" />
<img src="https://img.shields.io/badge/Imortal-DC2626?style=flat-square" alt="Imortal" />
<img src="https://img.shields.io/badge/Radiante-F59E0B?style=flat-square" alt="Radiante" />

</div>

---

## ✨ O que o projeto faz

O programa guarda os heróis e as faixas de XP em matrizes e oferece um menu com três caminhos:

| Opção | Ação | Retorno |
| :---: | --- | --- |
| 🔎 **1** | Informar o **nome** do herói | `O Herói de nome **{nome}** do universo **{universo}** está no nível de **{nivel}**` |
| ⚡ **2** | Informar um **valor de XP** | O nome do nível e a lista de heróis que fazem parte dele |
| 🚪 **0** | Encerrar | Mensagem de saída e fim do programa |

A busca pelo nome ignora maiúsculas e acentos. No XP, `3200` e `1.500` são aceitos do mesmo jeito.

---

## 🗂️ Estrutura

```text
classificador_de_herois/
├── 📄 index.html                      # Página que indica como executar o console
├── 🎨 css/style.css                   # Estilo básico da página
├── 🧠 js/main.js                      # Menu, matrizes e classificação
├── 🦸 Herói_Universo_XP_Nível.txt     # Nome, universo, XP e nível de cada herói
├── 📊 XP_Nível.txt                    # Faixas de XP e o nome de cada nível
└── 📖 README.md
```

| Arquivo | Papel |
| --- | --- |
| `js/main.js` | Programa principal. Lê o teclado, percorre as matrizes e decide o nível. |
| `Herói_Universo_XP_Nível.txt` | Fonte dos 20 heróis. No código vira a matriz `herois`. |
| `XP_Nível.txt` | Fonte das 8 faixas. No código vira a matriz `faixasDeXp`. |
| `index.html` | Só orienta a execução. A classificação não acontece na página. |

---

## 💬 Linguagem e conceitos

O núcleo é **JavaScript** executado com **Node.js**. HTML e CSS existem apenas na página de orientação.

| Conceito | Onde aparece |
| --- | --- |
| 📦 Variáveis | `herois`, `faixasDeXp`, `xp`, `nivel`, `opcao` |
| ➕ Operadores | Comparações `>=`, `<=`, `===` e a validação `xp >= 0` |
| 🔁 Laços | `while` no menu e `for` na busca e na listagem |
| 🔀 Decisões | `if` / `else if` / `else` no menu, no nome vazio e no XP inválido |

Cada herói é uma linha da matriz:

```text
[nome, universo, xp, nível]
```

Cada faixa de XP é uma linha da outra matriz:

```text
[xp mínimo, xp máximo, nível]
```

Os números do arquivo usam ponto de milhar (`1.500`). Na matriz eles ficam como número (`1500`) para a comparação funcionar.

---

## 🚀 Como executar

É preciso ter o [Node.js](https://nodejs.org/) instalado. Na pasta do projeto:

```bash
node js/main.js
```

Exemplo de consulta por nome:

```text
Escolha uma opção: 1
Digite o nome do herói: Thor

O Herói de nome **Thor** do universo **Marvel** está no nível de **Ouro**
```

Exemplo de consulta por XP:

```text
Escolha uma opção: 2
Digite o valor de XP: 3200

O XP 3.200 corresponde ao nível **Prata**.
Heróis neste nível (4):
- Homem-Aranha (Marvel) — XP 3.200
- Flash (DC) — XP 2.800
- Naruto (Naruto) — XP 4.500
- Luffy (One Piece) — XP 3.800
```

---

## 🏅 Faixas de nível

| Nível | XP | Heróis na base |
| --- | ---: | --- |
| <img src="https://img.shields.io/badge/Ferro-71797E?style=flat-square" alt="Ferro" /> | até 1.000 | Homem de Ferro |
| <img src="https://img.shields.io/badge/Bronze-CD7F32?style=flat-square" alt="Bronze" /> | 1.001 a 2.000 | Capitão América, Batman, Geralt de Rívia |
| <img src="https://img.shields.io/badge/Prata-C0C0C0?style=flat-square" alt="Prata" /> | 2.001 a 5.000 | Homem-Aranha, Flash, Naruto, Luffy |
| <img src="https://img.shields.io/badge/Ouro-FFD700?style=flat-square" alt="Ouro" /> | 5.001 a 7.000 | Thor, Mulher-Maravilha |
| <img src="https://img.shields.io/badge/Platina-7DD3FC?style=flat-square" alt="Platina" /> | 7.001 a 8.000 | Hulk, Aquaman |
| <img src="https://img.shields.io/badge/Ascendente-7C3AED?style=flat-square" alt="Ascendente" /> | 8.001 a 9.000 | Doutor Estranho, Superman |
| <img src="https://img.shields.io/badge/Imortal-DC2626?style=flat-square" alt="Imortal" /> | 9.001 a 10.000 | Thanos, Darkseid |
| <img src="https://img.shields.io/badge/Radiante-F59E0B?style=flat-square" alt="Radiante" /> | 10.001 ou mais | Jean Grey (Fênix), Espectro, Goku, Saitama |

<div align="center">

🛡️ Marvel · 🦇 DC · 🐉 Dragon Ball · 🍥 Naruto · 🏴‍☠️ One Piece · 👊 One Punch Man · 🐺 The Witcher

<sub>Projeto de estudo referente ao Desafio 1 da Formação Lógica de Programação da DIO.</sub>

</div>
