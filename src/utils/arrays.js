/* eslint-disable import/prefer-default-export */
export const getRandomElement = (array) => {
  const totalElements = array.length;
  return (
    array[Math.floor(Math.random(totalElements) * totalElements)]
  );
};
