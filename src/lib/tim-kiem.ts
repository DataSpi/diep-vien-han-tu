/** Bỏ dấu và viết thường: "Mã", "mǎ" và "ma" thành cùng một chuỗi. */
export const chuanHoa = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .trim();
