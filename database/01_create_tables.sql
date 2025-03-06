-- Create the artist table
CREATE TABLE ARTIST (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    wallet_address VARCHAR(50),
    token_address VARCHAR(50),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create the album table
CREATE TABLE ALBUM (
    id SERIAL PRIMARY KEY,
    artist_id INTEGER REFERENCES artist(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    symbol VARCHAR(4) NOT NULL,
    metadata_uri VARCHAR(100) NOT NULL,
    release_year INT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create the song table
CREATE TABLE SONG (
    id SERIAL PRIMARY KEY,
    album_id INTEGER REFERENCES album(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    metadata_uri VARCHAR(100) NOT NULL,
    token_id VARCHAR(100) NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create the share_contract table
CREATE TABLE SHARE_CONTRACT (
    id SERIAL PRIMARY KEY,
    song_id INTEGER REFERENCES song(id) ON DELETE CASCADE,
    total_shares BIGINT NOT NULL,
    contract_address VARCHAR(100),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create the user_account table
CREATE TABLE USER_ACCOUNT (
    id SERIAL PRIMARY KEY,
    display_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    wallet_address VARCHAR(100) NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create the transaction_event table
CREATE TABLE TRANSACTION_EVENT (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES song(id) ON DELETE CASCADE,
    share_id INTEGER REFERENCES share_contract(id) ON DELETE CASCADE,
    transaction_type VARCHAR(100) NOT NULL,
    quantity BIGINT NOT NULL,
    price BIGINT NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);