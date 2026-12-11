export const event = {
  name: "Leticia",
  theme: "A Bela e a Fera",
  start: "2027-03-19T20:00:00-03:00",
  dateLabel: "Sexta-feira, 19 de março de 2027",
  time: "20h",
  venue: "Salão Tropical Festas",
  address: "Av. Monsenhor Félix, 255 – Irajá",
  city: "Rio de Janeiro",
  /** Número que recebe as confirmações: só dígitos com DDI, ex.: "5521999999999" */
  whatsapp: "",
};
const place = encodeURIComponent("Salão Tropical Festas, Av. Monsenhor Félix 255, Irajá, Rio de Janeiro");
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place}`;
export const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("XV Anos da Leticia")}&dates=20270319T230000Z/20270320T050000Z&location=${place}&details=${encodeURIComponent(event.theme)}`;
