/**
 * Sana ma'lumotlarini o'zbek tilida (kun, oy nomi, yil) chiroyli formatlaydi.
 * Masalan: "30-Iyul, 2026-yil"
 */
export const formatDate = (dateInput?: string | Date | number): string => {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return '';

  const months = [
    'Yanvar',
    'Fevral',
    'Mart',
    'Aprel',
    'May',
    'Iyun',
    'Iyul',
    'Avgust',
    'Sentabr',
    'Oktabr',
    'Noyabr',
    'Dekabr',
  ];

  const day = date.getDate();
  const monthName = months[date.getMonth()];
  const year = date.getFullYear();

  return `${day}-${monthName}, ${year}-yil`;
};

/**
 * Sana va vaqtni birgalikda formatlaydi.
 * Masalan: "30-Iyul, 2026-yil 18:15"
 */
export const formatDateTime = (dateInput?: string | Date | number): string => {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return '';

  const formattedDate = formatDate(date);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  return `${formattedDate} ${hours}:${minutes}`;
};
