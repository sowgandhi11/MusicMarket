-- Create the artists table
CREATE TABLE Artist (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    wallet_address VARCHAR(50)
);

-- Create the albums table
CREATE TABLE Album (
    id SERIAL PRIMARY KEY,
    artist_id INTEGER REFERENCES artist(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    release_year INT
);