// Mocking for now
export const detailService = async (id: string): Promise<any> => {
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

    return new Promise((resolve) => {
      setTimeout(() => {
        const result = mockData.find(item => item.id === id); // Find the item with the matching ID
        if (result) {
          resolve(result); // Return the matching item
        } else {
          const result = mockData.find(item => item.name === id); // Find the item with the matching ID
          resolve(result);
        }
      }, 300); // 500ms delay
    });
  };