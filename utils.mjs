async function getDBData() {
  const url =
    "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json";

  const response = await fetch(url);

  if (response.ok) {
    const dbData = await response.json();
    return dbData;
  }
}

export { getDBData };
