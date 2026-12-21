const publicPhones = {
  IN: { display: '+91 91107 26310', href: 'tel:+919110726310' },
  GLOBAL: { display: '+1 (856) 214-2512', href: 'tel:+18562142512' },
};

export function publicPhone(region) {
  return region === 'IN' ? publicPhones.IN : publicPhones.GLOBAL;
}
