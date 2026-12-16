/*
 * REGRAS DA CALCULADORA (edite aqui quando a lei mudar)
 * ----------------------------------------------------
 * Todo o cálculo lê este arquivo. Para atualizar, mude os números ou as datas
 * e altere "atualizadoEm". Não é preciso mexer no resto do código.
 *
 * Base pesquisada em 16/12/2026:
 *  - Emenda Constitucional que pôs fim à escala 6x1 (origem: PEC 221/2019),
 *    promulgada em 16/10/2026. Jornada cai em fases: 42h semanais a partir de
 *    16/12/2026 e 40h semanais a partir de 16/12/2027, com 8h diárias e duas
 *    folgas remuneradas por semana, uma preferencialmente aos domingos.
 *  - CLT art. 59 (até 2h extras por dia), art. 66 (11h entre jornadas),
 *    art. 71 (intervalo intrajornada), art. 73 (trabalho noturno),
 *    art. 386 (mulheres: domingo de folga em revezamento quinzenal).
 *  - Lei 10.101/2000, art. 6º, par. único (comércio: domingo de folga ao menos
 *    a cada 3 semanas).
 */
window.REGRAS = {
  atualizadoEm: "16/12/2026",

  // Fases da jornada semanal máxima. A calculadora usa a fase da data de hoje.
  fases: [
    { inicio: "1988-10-05", limiteSemanal: 44, folgasSemanais: 1, nome: "Regra anterior (44h, escala 6x1 permitida)" },
    { inicio: "2026-12-16", limiteSemanal: 42, folgasSemanais: 2, nome: "Fase 1 da nova regra 5x2 (42h semanais)" },
    { inicio: "2027-12-16", limiteSemanal: 40, folgasSemanais: 2, nome: "Fase 2 da nova regra 5x2 (40h semanais)" }
  ],

  limiteDiario: 8,            // horas normais por dia
  maxExtrasDia: 2,            // CLT art. 59
  interjornadaMin: 11,        // horas de descanso entre um dia e outro (art. 66)

  // Intervalo para almoço/descanso (art. 71)
  intervalo: [
    { jornadaAcimaDe: 6, minimoMin: 60, maximoMin: 120, texto: "Quem trabalha mais de 6h por dia tem direito a pelo menos 1 hora de intervalo (e no máximo 2h)." },
    { jornadaAcimaDe: 4, minimoMin: 15, maximoMin: null, texto: "Quem trabalha entre 4h e 6h por dia tem direito a pelo menos 15 minutos de intervalo." }
  ],

  // Domingos
  domingoMulheres: { folgasPorMes: 2, texto: "A CLT (art. 386) garante às mulheres que trabalham aos domingos uma escala de revezamento quinzenal, ou seja, um domingo de folga a cada 15 dias (cerca de 2 por mês)." },
  domingoGeral: { aCadaSemanas: 3, texto: "No comércio, a lei garante pelo menos um domingo de folga a cada 3 semanas. Outras atividades seguem a escala de revezamento própria." },

  noturno: { inicio: "22:00", fim: "05:00", texto: "Trabalho entre 22h e 5h é noturno: a hora conta como 52min30s e há adicional de no mínimo 20% (art. 73 da CLT)." },

  semanasPorMes: 4.29
};
