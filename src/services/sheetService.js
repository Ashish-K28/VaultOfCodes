export async function fetchOpportunities(endpointUrl) {
  if (!endpointUrl) return [];

  const response = await fetch(endpointUrl, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  if (result.status === 'error') {
    throw new Error(result.message || 'Failed to read opportunity records.');
  }

  return Array.isArray(result.data) ? result.data : [];
}
