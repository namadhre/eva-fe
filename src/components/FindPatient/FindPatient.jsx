import { useState } from 'react';
import { SearchIcon } from '../../assets/icons';
import './FindPatient.css';

const FindPatient = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="find-patient-section">
      <h3 className="find-patient-title">Find Patient</h3>
      <div className="find-patient-search">
        <div className="search-input-wrapper">
          <div className="search-icon">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, ID, or lab type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  );
};

export default FindPatient;

