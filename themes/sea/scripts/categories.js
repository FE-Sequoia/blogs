'use strict';

hexo.extend.helper.register('hasCategory', function (page, categoryName) {
  const categories = page && page.categories;

  if (!categories) {
    return false;
  }

  const values = typeof categories.toArray === 'function'
    ? categories.toArray()
    : categories;

  if (Array.isArray(values)) {
    return values.some(item => {
      const name = typeof item === 'string' ? item : item && item.name;
      return name === categoryName;
    });
  }

  return String(values)
    .split(',')
    .map(item => item.trim())
    .includes(categoryName);
});
