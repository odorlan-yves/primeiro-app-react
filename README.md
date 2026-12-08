# Parte 4 – Reflexão

Na programação imperativa, o desenvolvedor precisa indicar passo a passo como os elementos da página devem ser criados e modificados. Já na programação declarativa, utilizada pelo React, descrevemos como a interface deve ser apresentada, e a biblioteca fica responsável por atualizar a tela conforme os dados mudam.

O React utiliza o Virtual DOM, uma representação da interface mantida em memória. Quando há uma alteração, ele compara a nova versão com a anterior e atualiza no DOM real apenas o que for necessário. Isso facilita o desenvolvimento, pois reduz a necessidade de manipular os elementos diretamente e torna o código mais organizado e fácil de manter.

Com essa abordagem, a criação da interface fica mais simples, reutilizável e organizada por meio de componentes.
