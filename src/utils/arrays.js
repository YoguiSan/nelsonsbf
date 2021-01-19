export const getRandomElement = (array) => {
  const totalElements = array.length;
  return (
    array[Math.floor(Math.random(totalElements) * totalElements)]
  );
};
