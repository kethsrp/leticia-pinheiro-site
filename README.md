# Site Letícia Pinheiro: como colocar no ar

## Arquivos
- `index.html`: o site inteiro (landing page + calculadora em `#calculadora`).
- `regras.js`: **todas as regras da calculadora**. Quando a lei mudar, edite só este arquivo (datas das fases, limites de horas, textos).
- `config.js`: chave de e-mail dos leads, WhatsApp, Instagram, e-mail público e cidade.
- `assets/logo.jpg`: a arte enviada.

## 1. Receber os leads no seu e-mail (grátis)
1. Acesse https://web3forms.com, digite o e-mail que deve receber os cadastros e clique em "Create Access Key".
2. Copie a chave que chega no e-mail e cole em `config.js` no campo `web3formsKey`.
3. Pronto: cada cálculo envia um e-mail com nome, WhatsApp, horários, dias, sexo, o resultado completo e se a pessoa quer entrar no grupo de WhatsApp / receber atualizações.
- Plano grátis do Web3Forms: 250 envios por mês. Se passar disso, o plano pago custa cerca de US$ 8/mês.

## 2. Hospedar (opções mais baratas que a HostGator)
| Opção | Custo hospedagem | Observação |
|---|---|---|
| **Cloudflare Pages** (recomendada) | R$ 0 | Arrasta a pasta no painel, HTTPS grátis, muito rápido no Brasil |
| Netlify | R$ 0 | Também arrasta e solta (app.netlify.com/drop) |
| Vercel | R$ 0 | Ótima, mas pensada para projetos com código |
| HostGator (plano P) | ~R$ 15 a 30/mês após a promoção | Cobra anual adiantado; necessária só se quiser e-mail @dominio dela no mesmo pacote |

**Domínio:** registre `.adv.br` ou `.com.br` no Registro.br (cerca de R$ 40/ano). O `.adv.br` é exclusivo para advogados e reforça a credibilidade.

**Custo total estimado:** cerca de R$ 40 por ano (só o domínio).

### Passo a passo Cloudflare Pages
1. Crie conta grátis em dash.cloudflare.com.
2. Workers & Pages → Create → Pages → "Upload assets" → arraste a pasta `site`.
3. Em "Custom domains", adicione o domínio do Registro.br e siga as instruções de DNS.

## 3. O que ainda falta da advogada
- Foto profissional e mini bio real (formação, especializações, tempo de atuação).
- WhatsApp, e-mail público, Instagram, endereço/cidade de atendimento.
- E-mail que vai receber os leads (para gerar a chave do Web3Forms).

## Observações jurídicas
- Regras pesquisadas em 16/12/2026: EC do fim da escala 6x1 promulgada em 16/10/2026; 42h semanais a partir de 16/12/2026, 40h a partir de 16/12/2027; 8h diárias; 2 folgas semanais remuneradas. Confira com a advogada antes de publicar e acompanhe decisões do STF e portarias do MTE.
- Textos seguem o Provimento 205/2021 da OAB: informativos, sem promessa de resultado ou valores.
