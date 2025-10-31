import { useState } from 'react';
import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const [search, setSearch] = useState('');

  return (
    <div className="max-w-2xl mx-auto p-8">
      <SearchBar
        placeholder="Search for tutorials, schemes, or topics..."
        value={search}
        onChange={setSearch}
      />
      {search && (
        <p className="mt-4 text-sm text-muted-foreground">
          Searching for: {search}
        </p>
      )}
    </div>
  );
}
