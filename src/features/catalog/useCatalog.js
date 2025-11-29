
import { useEffect, useState } from 'react';
import { fetchCatalog } from '../../services/api.js';

export function useCatalog() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchCatalog().then(data => {
      if (mounted) {
        setItems(data);
        setLoading(false);
      }
    }).catch(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const filtered = items.filter(i =>
    i.title.toLowerCase().includes(q.toLowerCase())
  );

  return { loading, items: filtered, q, setQ };
}
