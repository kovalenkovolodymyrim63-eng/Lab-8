const contract = (fn, ...types) => {
  const resultType = types.pop();

  const check = (value, type) => {
    if (value?.constructor !== type) {
      throw new TypeError(`Очікувався тип ${type.name}`);
    }
  };

  return (...args) => {
    types.forEach((type, i) => check(args[i], type));
    const result = fn(...args);
    check(result, resultType);
    return result;
  };
};

module.exports = { contract };
