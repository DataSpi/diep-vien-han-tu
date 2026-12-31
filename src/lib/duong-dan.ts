/** Ghép đường dẫn nội bộ với `base`, để web chạy đúng dù nằm ở thư mục con. */
export const duongDan = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
