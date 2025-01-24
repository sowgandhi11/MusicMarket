// Mocking for now
export const detailService = async (id: string): Promise<any> => {
  
    const mockData: any =  { id: '1', name: 'Taylor Swift', albumName: 'Fearless', songName: 'Enchanted', price: 0.2275 };
  
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockData);
      }, 300); // 500ms delay
    });
  };