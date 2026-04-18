export const api = {
  analyzeCode: async (code) => {
    // Mock API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ status: 'success', message: 'Analysis complete', data: {} });
      }, 2000);
    });
  }
};
