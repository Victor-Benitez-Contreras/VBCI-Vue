// src/utils/helpers.js
export function groupByCategory(colors) {
  return colors.reduce((acc, color) => {
    if (!acc[color.category]) {
      acc[color.category] = [];
    }
    acc[color.category].push(color);
    return acc;
  }, {});
}