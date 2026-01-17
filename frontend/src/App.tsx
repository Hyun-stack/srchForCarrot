import React, { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import axios from 'axios';
import { searchResultsState, loadingState, keywordState } from './state';
import SearchList from './components/SearchList';

const App: React.FC = () => {
  const [localKeyword, setLocalKeyword] = useState('');
  const setSearchResults = useSetRecoilState(searchResultsState);
  const setLoading = useSetRecoilState(loadingState);
  const setGlobalKeyword = useSetRecoilState(keywordState);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!localKeyword.trim()) return;

    setGlobalKeyword(localKeyword);
    setLoading(true);
    setSearchResults([]);

    try {
      // In production, use environment variable for URL
      const response = await axios.get(`http://localhost:3001/api/search?q=${encodeURIComponent(localKeyword)}`);
      
      // Ensure backend returns { items: [...] } or direct array
      const data = response.data.items ? response.data.items : response.data;
      setSearchResults(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Search failed:', error);
      alert('검색 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', marginTop: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, margin: 0, color: '#ff6f0f' }}>
          SrchForCarrot
        </h1>
        <p style={{ opacity: 0.8 }}>당근마켓 전지역 통합 검색</p>
      </header>

      <section className="search-container glass-card" style={{ padding: '0.5rem', borderRadius: '50px' }}>
        <form onSubmit={handleSearch} style={{ width: '100%', display: 'flex' }}>
          <input
            type="text"
            className="search-input"
            placeholder="어떤 물건을 찾고 계신가요?"
            value={localKeyword}
            onChange={(e) => setLocalKeyword(e.target.value)}
            style={{ borderRadius: '50px', background: 'transparent', boxShadow: 'none' }}
          />
          <button
            type="submit"
            style={{
              padding: '0 2rem',
              borderRadius: '50px',
              border: 'none',
              background: '#ff6f0f',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginLeft: '-50px', // Overlap button
              zIndex: 1
            }}
          >
            검색
          </button>
        </form>
      </section>

      <main style={{ width: '100%' }}>
        <SearchList />
      </main>
    </div>
  );
};

export default App;
