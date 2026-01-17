import React from 'react';
import { useRecoilValue } from 'recoil';
import { searchResultsState, loadingState } from '../state';

const SearchList: React.FC = () => {
  const items = useRecoilValue(searchResultsState);
  const isLoading = useRecoilValue(loadingState);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem', color: '#888' }}>
        <p>검색 결과가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="results-grid fade-in">
      {items.map((item) => (
        <div
          key={item.id}
          className="glass-card item-card"
          onClick={() => window.open(item.link, '_blank')}
        >
          <img src={item.imageUrl} alt={item.title} className="item-image" />
          <div className="item-details">
            <div className="item-title">{item.title}</div>
            <div className="item-price">{item.price}</div>
            <div className="item-region">{item.region}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchList;
