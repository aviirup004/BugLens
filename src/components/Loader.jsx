import React from 'react';

function Loader() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
    </div>
  );
}

export default Loader;
