export const fetchData = async () => {
  const res = await fetch("http://localhost:4000/sync/data");
  return res.json();
};
