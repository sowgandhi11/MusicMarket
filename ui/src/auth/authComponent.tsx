import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../slices/authSlice';
import { RootState } from '../store';

const AuthComponent: React.FC = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state: RootState) => state.auth);

  const [ethereumAddress, setEthereumAddress] = useState<string>('');

  const handleLogin = () => {
    // Example login with wallet address
    dispatch(login({
      name: 'John Doe',
      email: 'johndoe@example.com',
      ethereumWalletAddress: ethereumAddress,
    }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div>
      {authState.isAuthenticated ? (
        <div>
          <p>Welcome, {authState.user?.name}!</p>
          <p>Your Ethereum wallet address: {authState.ethereumWalletAddress}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="Enter Ethereum Wallet Address"
            value={ethereumAddress}
            onChange={(e) => setEthereumAddress(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
};

export default AuthComponent;
