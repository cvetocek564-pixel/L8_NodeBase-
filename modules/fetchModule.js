async function fetchData(url) {
  const state = { data: [], isLoading: true, error: null };
  try {
    const res = await fetch(url);
    state.data = await res.json();
  } catch (e) {
    state.error = e;
  } finally {
    state.isLoading = false;
  }
  return state;
}

module.exports = { fetchData };