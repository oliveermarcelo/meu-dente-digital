// Lista de feriados nacionais no Brasil (datas fixas e móveis para 2024, 2025 e 2026 como exemplo)
// Adicione ou remova anos e feriados conforme necessário.

const holidays2024: Date[] = [
  new Date(2024, 0, 1),   // Confraternização Universal
  new Date(2024, 1, 12),  // Carnaval (ponto facultativo)
  new Date(2024, 1, 13),  // Carnaval (ponto facultativo)
  new Date(2024, 2, 29),  // Paixão de Cristo
  new Date(2024, 3, 21),  // Tiradentes
  new Date(2024, 4, 1),   // Dia do Trabalho
  new Date(2024, 4, 30),  // Corpus Christi (ponto facultativo)
  new Date(2024, 8, 7),   // Independência do Brasil
  new Date(2024, 9, 12),  // Nossa Senhora Aparecida
  new Date(2024, 10, 2),  // Finados
  new Date(2024, 10, 15), // Proclamação da República
  new Date(2024, 10, 20), // Dia da Consciência Negra
  new Date(2024, 11, 25), // Natal
];

const holidays2025: Date[] = [
  new Date(2025, 0, 1),   // Confraternização Universal
  new Date(2025, 2, 3),   // Carnaval (ponto facultativo)
  new Date(2025, 2, 4),   // Carnaval (ponto facultativo)
  new Date(2025, 3, 18),  // Paixão de Cristo
  new Date(2025, 3, 21),  // Tiradentes
  new Date(2025, 4, 1),   // Dia do Trabalho
  new Date(2025, 5, 19),  // Corpus Christi (ponto facultativo)
  new Date(2025, 8, 7),   // Independência do Brasil
  new Date(2025, 9, 12),  // Nossa Senhora Aparecida
  new Date(2025, 10, 2),  // Finados
  new Date(2025, 10, 15), // Proclamação da República
  new Date(2025, 10, 20), // Dia da Consciência Negra
  new Date(2025, 11, 25), // Natal
];

const holidays2026: Date[] = [
    new Date(2026, 0, 1),   // Confraternização Universal
];


export const nationalHolidays: Date[] = [
    ...holidays2024,
    ...holidays2025,
    ...holidays2026,
];
