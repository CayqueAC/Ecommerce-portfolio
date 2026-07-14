"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length >= 2) {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data);
          setShowSuggestions(true);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSuggestionClick = (id: string) => {
    setShowSuggestions(false);
    setQuery("");
    router.push(`/products/${id}`);
  };

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }} ref={searchRef}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', width: '100%' }}>
        <input
          type="text"
          placeholder="Buscar projetos, sistemas..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: '0.5rem',
            width: '100%',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md) 0 0 var(--radius-md)',
            outline: 'none'
          }}
        />
        <button 
          type="submit"
          style={{
            padding: '0.5rem 1rem',
            border: '1px solid var(--border)',
            borderLeft: 'none',
            borderRadius: '0 var(--radius-md) var(--radius-md) 0',
            backgroundColor: 'var(--surface)',
            cursor: 'pointer'
          }}
        >
          🔍
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)',
          marginTop: '0.25rem',
          zIndex: 50,
          overflow: 'hidden'
        }}>
          {suggestions.map(item => (
            <div 
              key={item.id} 
              onClick={() => handleSuggestionClick(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                borderBottom: '1px solid var(--border)',
                gap: '0.75rem',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              {item.imageUrl ? (
                <Image src={item.imageUrl} alt={item.name} width={32} height={32} style={{ borderRadius: '4px', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: 32, height: 32, backgroundColor: 'var(--border)', borderRadius: '4px' }}></div>
              )}
              <div style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{item.name}</span>
              </div>
            </div>
          ))}
          <div 
            onClick={() => { setShowSuggestions(false); router.push(`/search?q=${encodeURIComponent(query)}`); }}
            style={{
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              textAlign: 'center',
              fontSize: '0.85rem',
              color: 'var(--primary)',
              fontWeight: 500,
              backgroundColor: 'rgba(59, 130, 246, 0.05)'
            }}
          >
            Ver todos os resultados
          </div>
        </div>
      )}
    </div>
  );
}
