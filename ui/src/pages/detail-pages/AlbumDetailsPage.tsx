import React from 'react';
import { useParams } from 'react-router-dom';

const AlbumDetailsPage = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Album Details</h1>
      <p>Displaying details for album ID: {id}</p>
    </div>
  );
};

export default AlbumDetailsPage;