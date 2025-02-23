import axios from 'axios';

// export const searchService = async (query: string): Promise<any[]> => {
//   if (!query) return []; // Return empty if query is blank
  
//   try {
//     const response = await axios.get('/api/search', {
//       params: { q: query },
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching search results:', error);
//     throw error;
//   }
// };


// Mocking for now
export const searchService = async (query: string): Promise<{
  nameMatches: any[];
  albumMatches: any[];
  songMatches: any[];
}> => {

  const mockData: any[] =  [
    { id: '1', name: 'Taylor Swift', albumName: 'Fearless', songName: 'Enchanted' },
    { id: '2', name: 'Ariana Grande', albumName: 'Eternal Sunshine', songName: 'The Boy is Mine' },
    { id: '3', name: 'Lana Del Rey', albumName: 'Ultraviolence', songName: 'West Coast' },
    { id: '4', name: 'Ariana Grande', albumName: 'Eternal Sunshine', songName: 'We cant be Friends' },
    { id: '5', name: 'Ariana Grande', albumName: 'Positions', songName: 'positions' },
    { id: '6', name: 'Ariana Grande', albumName: 'Thank U, Next', songName: 'thank u, next' },
    { id: '7', name: 'Taylor Swift', albumName: 'Fearless', songName: 'Love Story' },
    { id: '8', name: 'Taylor Swift', albumName: 'Lover', songName: 'Lover' },
    { id: '9', name: 'Taylor Swift', albumName: 'Lover', songName: 'Cruel Summer' },
    { id: '10', name: 'Taylor Swift', albumName: 'Speak Now', songName: 'Enchanted' }
  ];

  if(!query) {
    return Promise.resolve({nameMatches: Array.from(
      new Set(
        mockData
          .filter((item) => item.name.toLowerCase().includes(query.toLowerCase()))
          .map((item) => item.name) // Extract album names
      )
    ), songMatches: mockData, albumMatches: mockData})
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      const nameMatches = Array.from(
        new Set(
          mockData
            .filter((item) => item.name.toLowerCase().includes(query.toLowerCase()))
            .map((item) => item.name) // Extract album names
        )
      );
      const albumMatches = mockData.filter((item) =>
        item.albumName.toLowerCase().includes(query.toLowerCase()) || item.songName.toLowerCase().includes(query.toLowerCase()) || item.name.toLowerCase().includes(query.toLowerCase())
      );
      const songMatches = mockData.filter((item) =>
        item.albumName.toLowerCase().includes(query.toLowerCase()) || item.songName.toLowerCase().includes(query.toLowerCase()) || item.name.toLowerCase().includes(query.toLowerCase())
      );

      resolve({ nameMatches, albumMatches, songMatches });
    }, 300); // 500ms delay
  });
};