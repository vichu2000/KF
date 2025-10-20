import React, { useState, useEffect, useRef } from 'react';
import Icon from 'components/AppIcon';

const SearchBar = ({ searchQuery, setSearchQuery, dashboards }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches] = useState([
    'Ecosystem Trends',
    'Partner Performance',
    'Service Feedback'
  ]);
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchQuery?.length > 0) {
      const filtered = dashboards?.filter(dashboard =>
        dashboard?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        dashboard?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        dashboard?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      )?.slice(0, 5);
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [searchQuery, dashboards]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSelect = (dashboard) => {
    setSearchQuery(dashboard?.title);
    setIsOpen(false);
    window.location.href = dashboard?.route;
  };

  const handleRecentSearchClick = (search) => {
    setSearchQuery(search);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsOpen(false);
  };

  const handlePartnerFilter = () => {
    // Mock partner filter functionality
    alert('Filtering dashboards available to partners...');
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>
        <input
          type="text"
          placeholder="Search partner-accessible dashboards..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          onFocus={() => {
            if (searchQuery?.length > 0 || recentSearches?.length > 0) {
              setIsOpen(true);
            }
          }}
          className="w-full pl-12 pr-24 py-4 bg-card border border-border rounded-xl text-card-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-4 space-x-2">
          <button
            onClick={handlePartnerFilter}
            className="p-1.5 hover:bg-muted rounded transition-colors"
            title="Filter by partner access"
          >
            <Icon name="Filter" size={16} className="text-muted-foreground hover:text-primary" />
          </button>
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="p-1.5 hover:bg-muted rounded transition-colors"
            >
              <Icon name="X" size={16} className="text-muted-foreground hover:text-card-foreground" />
            </button>
          )}
        </div>
      </div>
      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-lg z-50 overflow-hidden">
          {/* Search Suggestions */}
          {suggestions?.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-muted-foreground px-3 py-2">
                Partner-Accessible Dashboards
              </div>
              {suggestions?.map((dashboard) => (
                <button
                  key={dashboard?.id}
                  onClick={() => handleSearchSelect(dashboard)}
                  className="w-full flex items-center space-x-3 px-3 py-3 text-left hover:bg-accent rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="BarChart3" size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <div className="font-medium text-popover-foreground">
                        {dashboard?.title}
                      </div>
                      <div className="w-2 h-2 bg-green-500 rounded-full" title="Partner accessible"></div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {dashboard?.category} • {dashboard?.description?.slice(0, 50)}...
                    </div>
                  </div>
                  <Icon name="Share" size={14} className="text-muted-foreground" />
                </button>
              ))}
            </div>
          )}

          {/* Recent Searches */}
          {searchQuery?.length === 0 && recentSearches?.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-muted-foreground px-3 py-2">
                Recent Partner Searches
              </div>
              {recentSearches?.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleRecentSearchClick(search)}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-accent rounded-lg transition-colors"
                >
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-popover-foreground">{search}</span>
                </button>
              ))}
            </div>
          )}

          {/* Partner Quick Actions */}
          <div className="border-t border-border p-2">
            <div className="text-xs font-medium text-muted-foreground px-3 py-2">
              Quick Actions
            </div>
            <button
              onClick={handlePartnerFilter}
              className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-accent rounded-lg transition-colors"
            >
              <Icon name="Users" size={16} className="text-muted-foreground" />
              <span className="text-popover-foreground">View Shared Dashboards</span>
            </button>
          </div>

          {/* No Results */}
          {searchQuery?.length > 0 && suggestions?.length === 0 && (
            <div className="p-4 text-center">
              <Icon name="Search" size={24} className="text-muted-foreground mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">
                No partner dashboards found for "{searchQuery}"
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;