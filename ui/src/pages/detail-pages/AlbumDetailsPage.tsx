import React, { useEffect, useState, ChangeEvent } from 'react';
import { detailService } from '../../services/Detail.service';
import { Modal, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Metamask from '../../components/Metamask';

interface Album {
  id: string;
  name: string;
  albumName: string;
  songName: string;
  price: number;
}

const AlbumDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [album, setAlbum] = useState<Album | any>(null);
    const [showModal, setShowModal] = useState(false);

    const handleShow = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    useEffect(() => {
        const fetchResults = async () => {
            if (!id) {
                setError('No ID provided');
                setLoading(false);
                return;
              }
        
            setLoading(true);
            setError(null);
              
            try {
                const result = await detailService(id); 
                setAlbum(result); 
            } catch (err: any) {
                setError(err.message || 'An error occurred');
            } finally {
                setLoading(false);
            }
        };
    
        fetchResults();
      }, [id]);

  return (
    <div className='w-100 ps-5 pt-3 pb-5'>
        <div className='pb-3'>
            <input
                type="text"
                placeholder="What are you listening to?"
                className='w-50 ps-4 py-2'
                style={{ backgroundColor: '#454444', borderRadius: 41, border: 'none', color: 'white'}}
            />
        </div>

        <div className='pt-3'>
            {!loading && !error && (
                <div className='d-flex'>
                    <div className='pe-5'>
                        <div className='fs-4 pe-3'>Album: {album.albumName}</div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" fill="purple" className="bi bi-music-note" viewBox="0 0 16 16">
                        <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/>
                        <path fill-rule="evenodd" d="M9 3v10H8V3z"/>
                        <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/>
                        </svg>
                    </div>
                    <div className=''>
                        <div className='d-flex align-items-center'>
                            <div className='pe-3' style={{fontSize: '24px'}}>{album.name}</div>
                            <div className='pe-3' style={{fontSize: '12px'}}>Overview</div>
                            <div className='pe-3' style={{fontSize: '12px'}}>Explore Music</div>
                            <div className='pe-3' style={{fontSize: '12px'}}>Activity</div>
                        </div>
                        <div className='py-3 ms-3 mt-3' style={{backgroundColor:'#2D2C2C', border: 'none', borderRadius: 15}}>
                            <div className='ps-4 fs-6 text-secondary'>Best Offer</div>
                            <div className='ps-4 fs-2'>{album.price} ETH</div>
                            <button type='button' onClick={handleShow} className='ms-4 px-5' style={{backgroundColor: '#5616EA', borderRadius: 41, border: 'none', color: 'white'}}>Make Offer</button>
                        </div>

                        <div className='ms-3 pt-5'>
                            <img src="/graph.png" alt="graph" style={{width: '700px', height: '200px', borderRadius: 15}}></img>
                        </div>
                    </div>
                </div>
            )}    
        </div>

        <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal to Display some buying options</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Metamask />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AlbumDetailsPage;