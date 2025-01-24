import React from 'react';
import { useParams } from 'react-router-dom';

const ArtistDetailsPage = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Artist Details</h1>
      <p>Displaying details for artist ID: {id}</p>
    </div>
  );
};

export default ArtistDetailsPage;