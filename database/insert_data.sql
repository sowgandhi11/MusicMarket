-- Insert sample artist data
INSERT INTO public.artist (name, wallet_address, created_at, updated_at)
VALUES
    ('Taylor Swift', '0x9876543210abcdef9876543210abcdef98765432', NOW(), NOW()),
    ('Beyoncé', '0xabcdefabcdefabcdefabcdefabcdefabcdefabcdef', NOW(), NOW()),
    ('Sabrina Carpenter', '0xabcdef1234567890abcdef1234567890abcdef12', NOW(), NOW()),
    ('Adele', '0x234567890abcdef234567890abcdef234567890a', NOW(), NOW()),
    ('Rihanna', '0x567890abcdef1234567890abcdef1234567890ab', NOW(), NOW());

-- Insert sample album data
INSERT INTO public.album (artist_id, title, symbol, metadata_uri, release_year, created_at, updated_at)
VALUES
    (1, '1989', 'TS89', 'https://metadata.uri/1989', 2014, NOW(), NOW()),
    (2, 'Lemonade', 'BLY', 'https://metadata.uri/lemonade', 2016, NOW(), NOW()),
    (3, 'Espresso', 'SCE', 'https://metadata.uri/emails', 2024, NOW(), NOW()),
    (4, '25', 'AD25', 'https://metadata.uri/25', 2015, NOW(), NOW()),
    (5, 'Anti', 'RIA', 'https://metadata.uri/anti', 2016, NOW(), NOW());

-- Insert sample song data
INSERT INTO public.song (album_id, title, metadata_uri, token_id, created_at, updated_at)
VALUES
    (1, 'Blank Space', 'https://metadata.uri/blankspace', 'TS1989001', NOW(), NOW()),
    (1, 'Style', 'https://metadata.uri/style', 'TS1989002', NOW(), NOW()),
    (2, 'Formation', 'https://metadata.uri/formation', 'BYL2016001', NOW(), NOW()),
    (3, 'Short n Sweet', 'https://metadata.uri/shortnsweet', 'SCE2024001', NOW(), NOW()),
    (3, 'Fast Times', 'https://metadata.uri/fasttimes', 'SCEI2022002', NOW(), NOW()),
    (4, 'Hello', 'https://metadata.uri/hello', 'AD250001', NOW(), NOW()),
    (5, 'Work', 'https://metadata.uri/work', 'RIA2016001', NOW(), NOW());

-- Insert sample share_contract data
INSERT INTO public.share_contract (song_id, total_shares, contract_address, created_at, updated_at)
VALUES
    (1, 100000, '0xabcdefabcdefabcdefabcdefabcdefabcdef1234', NOW(), NOW()),
    (2, 100000, '0x1234567890abcdef1234567890abcdef12345678', NOW(), NOW()),
    (3, 100000, '0x567890abcdef567890abcdef567890abcdef5678', NOW(), NOW()),
    (4, 100000, '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd', NOW(), NOW()),
    (5, 100000, '0xabcdefabcdefabcdefabcdefabcdefabcdef5678', NOW(), NOW()),
    (6, 100000, '0x9876543210abcdef9876543210abcdef98765432', NOW(), NOW()),
    (7, 100000, '0xabcdefabcdefabcdefabcdefabcdefabcdef9101', NOW(), NOW());

-- Insert sample user_account data
INSERT INTO public.user_account (display_name, email, wallet_address, created_at, updated_at)
VALUES
    ('Alice', 'alice@example.com', '0xa1b2c3d4e5f6g7h8i9j0a1b2c3d4e5f6g7h8i9j0', NOW(), NOW()),
    ('Bob', 'bob@example.com', '0xb1c2d3e4f5g6h7i8j9k0b1c2d3e4f5g6h7i8j9k0', NOW(), NOW()),
    ('Charlie', 'charlie@example.com', '0xc1d2e3f4g5h6i7j8k9l0c1d2e3f4g5h6i7j8k9l0', NOW(), NOW()),
    ('Diana', 'diana@example.com', '0xd1e2f3g4h5i6j7k8l9m0d1e2f3g4h5i6j7k8l9m0', NOW(), NOW()),
    ('Eve', 'eve@example.com', '0xe1f2g3h4i5j6k7l8m9n0e1f2g3h4i5j6k7l8m9n0', NOW(), NOW());

-- Insert sample transaction_event data
INSERT INTO public.transaction_event (user_id, share_id, transaction_type, quantity, price, created_at, updated_at)
VALUES
    (1, 1, 'BUY', 500, 1000, NOW(), NOW()),
    (2, 2, 'BUY', 300, 800, NOW(), NOW()),
    (3, 3, 'SELL', 200, 1500, NOW(), NOW()),
    (4, 4, 'BUY', 1000, 500, NOW(), NOW()),
    (5, 5, 'SELL', 700, 1200, NOW(), NOW());
