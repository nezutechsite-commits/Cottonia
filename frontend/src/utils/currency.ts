export const formatCurrency = (value: number, locale = 'ja-JP', currency = 'JPY') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);