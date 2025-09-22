import React, { useEffect, useState, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchService } from '../services/Search.service';
import Carousel from 'react-multi-carousel';

function ExplorePage() {
  const [query, setQuery] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    nameMatches: any[];
    albumMatches: any[];
    songMatches: any[];
  }>({
    nameMatches: [],
    albumMatches: [],
    songMatches: [],
  });

  //necessary for carousel component
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  useEffect(() => {
    // Fetch all results on navigation, we can just fetch latest X results
    const fetchResults = async () => {
      const result = await searchService(query);
      setResults(result);
    };

    fetchResults();
  }, [query]);

  const handleFilterButtonClick = (option: string) => {
    setSelectedOption(option);
  };

  const navigate = useNavigate();

  const handleSongClick = (id: string) => {
    navigate(`/song/${id}`);
  };

  const handleAlbumClick = (id: string) => {
    navigate(`/album/${id}`);
  };

  const handleArtistClick = (id: string) => {
    navigate(`/artist/${id}`);
  };

  const handleSearchChange = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const newQuery = event.target.value;
    setQuery(newQuery);

    setLoading(true);
    setError(null);

    try {
      const apiResults = await searchService(newQuery);
      setResults(apiResults);
    } catch (err) {
      setError('Failed to fetch search results. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-100 ps-5 pt-3 pb-5'>
      <div className='pb-3'>
        <input
          type="text"
          value={query}
          onChange={handleSearchChange}
          placeholder="What are you listening to?"
          className='w-50 ps-4 py-2'
          style={{ backgroundColor: '#454444', borderRadius: 41, border: 'none', color: 'white'}}
        />
      </div>
      <div className='d-flex pb-3'>
        <div className='pe-3'>
          <button onClick={() => handleFilterButtonClick('All')} type="button" className='px-4 py-1' style={{backgroundColor: '#5616EA', borderRadius: 41, border: 'none', color: 'white'}}>All</button>
        </div>
        <div className='pe-3'>
          <button onClick={() => handleFilterButtonClick('Artist')} type="button" className='px-4 py-1' style={{backgroundColor: '#5616EA', borderRadius: 41, border: 'none', color: 'white'}}>Artist</button>
        </div>   
        <div className='pe-3'>
          <button onClick={() => handleFilterButtonClick('Song')} type="button" className='px-4 py-1' style={{backgroundColor: '#5616EA', borderRadius: 41, border: 'none', color: 'white'}}>Song</button>
        </div>    
        <div className='pe-3'>
          <button onClick={() => handleFilterButtonClick('Album')} type="button" className='px-4 py-1' style={{backgroundColor: '#5616EA', borderRadius: 41, border: 'none', color: 'white'}}>Album</button>
        </div>
      </div>

      <div>
        <p>Searching for: {query}</p>
      </div>

      <div>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!loading && !error && results.nameMatches.length > 0 && (selectedOption === 'Artist' || selectedOption === 'All') && (<div className='pb-3'>Artists</div>)}
        {!loading && !error && results.nameMatches.length > 0 && selectedOption === 'All' && (
          <Carousel responsive={responsive}>
            {results.nameMatches.map((result) => (
              <div className='px-3'>
                <button onClick={() => handleArtistClick(result)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" className="bi bi-person" viewBox="0 0 16 16">
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                  </svg>
                </button>
                <div>
                  {result}
                </div>
              </div>
            ))}
          </Carousel>
        )}
        {!loading && !error && results.nameMatches.length > 0 && selectedOption === 'Artist' && (
          <div className='row b-4'>
            {results.nameMatches.map((result) => (
              <div className='px-3 col-sm pb-4'>
                <button onClick={() => handleArtistClick(result)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" className="bi bi-person" viewBox="0 0 16 16">
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                  </svg>
                </button>
                <div>
                  {result}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && results.songMatches.length > 0 && (selectedOption === 'Song' || selectedOption === 'All') && (<div className='pb-3 pt-3'>Songs</div>)}
        {!loading && !error && results.songMatches.length > 0 && selectedOption === 'All' && (
            <Carousel responsive={responsive}>
            {results.songMatches.map((result) => (
              <div className='px-3'>
                <button onClick={() => handleSongClick(result.id)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="pink" className="bi bi-music-note" viewBox="0 0 16 16">
                  <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/>
                  <path fill-rule="evenodd" d="M9 3v10H8V3z"/>
                  <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/>
                </svg>
                </button>
                <div>
                  {result.songName}
                </div>
              </div>
            ))}
            </Carousel>
        )}
        {!loading && !error && results.songMatches.length > 0 && selectedOption === 'Song' && (
          <div className='row b-4'>
            {results.songMatches.map((result) => (
              <div className='px-3 col-sm pb-4'>
                <button onClick={() => handleSongClick(result.id)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="pink" className="bi bi-music-note" viewBox="0 0 16 16">
                  <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/>
                  <path fill-rule="evenodd" d="M9 3v10H8V3z"/>
                  <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/>
                </svg>
                </button>
                <div>
                  {result.songName}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && results.albumMatches.length > 0 && (selectedOption === 'Album' || selectedOption === 'All') && (<div className='pb-3 pt-3'>Albums</div>)}
        {!loading && !error && results.albumMatches.length > 0 && selectedOption === 'All' && (
          <Carousel responsive={responsive}>
            {results.albumMatches.map((result) => (
              <div className='px-3'>
                <button onClick={() => handleAlbumClick(result.id)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="purple" className="bi bi-music-note" viewBox="0 0 16 16">
                  <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/>
                  <path fill-rule="evenodd" d="M9 3v10H8V3z"/>
                  <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/>
                </svg>
                </button>
                <div>
                  {result.albumName}
                </div>
              </div>
            ))}
          </Carousel>
        )}
        {!loading && !error && results.albumMatches.length > 0 && selectedOption === 'Album' && (
          <div className='row b-4'>
            {results.albumMatches.map((result) => (
              <div className='px-3 col-sm pb-4'>
                <button onClick={() => handleAlbumClick(result.id)} type='button' style={{borderColor: 'white', borderWidth: '1px', borderStyle: 'solid'}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="purple" className="bi bi-music-note" viewBox="0 0 16 16">
                  <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/>
                  <path fill-rule="evenodd" d="M9 3v10H8V3z"/>
                  <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/>
                </svg>
                </button>
                <div>
                  {result.albumName}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && results.nameMatches.length === 0 && results.albumMatches.length === 0 && results.songMatches.length === 0 && query && <p>No results found.</p>}
      </div>
    </div>
  );
}

export default ExplorePage;