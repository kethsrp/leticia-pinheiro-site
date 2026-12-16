# Letícia Pinheiro | Advogada Trabalhista

Site institucional da advogada trabalhista Letícia Pinheiro (OAB/PR 96.864), com conteúdo informativo sobre a nova jornada de trabalho e um simulador de jornada conforme a escala 5x2.

## O que o site tem
- Apresentação da advogada, formação e áreas de atuação.
- Seção informativa sobre a mudança da jornada (fim da escala 6x1).
- Simulador de jornada 5x2: compara o horário informado com os limites legais de jornada diária e semanal, folgas semanais, intervalo, descanso entre jornadas, trabalho noturno e folgas aos domingos.

## Estrutura
- `public/index.html`: página inicial e simulador (`#calculadora`).
- `public/regras.js`: regras usadas pelo simulador (limites, datas das fases, textos). As regras ficam separadas do código para facilitar a atualização quando a legislação mudar.
- `public/config.js`: configurações do site (contatos e envio do formulário).
- `public/assets/`: imagens.
- `wrangler.jsonc`: configuração de publicação na Cloudflare.

Site estático em HTML, CSS e JavaScript, sem dependências nem etapa de build.

## Aviso
O simulador tem caráter exclusivamente informativo e não substitui a análise individual de cada caso. O conteúdo observa o Código de Ética e Disciplina da OAB e o Provimento 205/2021.
