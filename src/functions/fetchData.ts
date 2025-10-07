export async function fetchData(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.status}`);
  }
  return response.json();
}
