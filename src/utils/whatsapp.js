const WHATSAPP_CONCIERGE_NUMBER = '13105550199';

/**
 * Builds a prefilled WhatsApp concierge link for a single vehicle,
 * a list of shortlisted vehicles, or a general inquiry.
 */
export function buildWhatsAppUrl({ vehicle = null, vehiclesList = null, customMessage = '' } = {}) {
  let message = 'Hello Aurelia Motors Concierge, ';

  if (vehicle) {
    const formattedPrice = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(vehicle.price);

    message += `I am interested in the ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${formattedPrice}, VIN: ${vehicle.vin}, located at ${vehicle.location}). Please share availability and private viewing times.`;
  } else if (vehiclesList && vehiclesList.length > 0) {
    const summary = vehiclesList
      .map((car) => `• ${car.year} ${car.brand} ${car.model} ($${car.price.toLocaleString('en-US')})`)
      .join('\n');
    message += `I would like to arrange a private viewing for my saved shortlist:\n${summary}`;
  } else if (customMessage) {
    message += customMessage;
  } else {
    message += 'I would like to schedule a private showroom consultation.';
  }

  return `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(message)}`;
}
