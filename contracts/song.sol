// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;


contract Token is ERC721 {

    //hard code users 

    //hard code the various tokens 

    // Create a new role identifier for the minter role
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
   
    address[] public registeredUsers; //array of registered users
    
    // struct Balance{
    //     uint256 count;
    //     uint256 tokenID;
    // }

    //mapping (address => Balance[]) public balances;
    uint256 public constant TOKEN0 = 0;
    uint256 public constant TOKEN1 = 1;
    uint256 public constant TOKEN2 = 2;
    uint256 public constant TOKEN3 = 3;
    uint256 public constant TOKEN4 = 4;

    address[] public userList;

    event DistributeFundsEvent(address to, bool distributed);

    constructor() ERC1155("Token") {
        // Grant the minter role to a specified account
        _setupRole(MINTER_ROLE, msg.sender);

        //inital creation of tokens all set to contract address 
        mint(address(this), TOKEN0, 20);
        mint(address(this), TOKEN1, 20);
        mint(address(this), TOKEN2, 20);
        mint(address(this), TOKEN3, 20);
        mint(address(this), TOKEN4, 20);

        //Token(this).setApprovalForAll(msg.sender, true);
   
    }

    //both ERC1155 and AccessControl include supportsInterface therefore must override both 
    function supportsInterface(bytes4 interfaceId) public view virtual override(ERC1155, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    function addUser(address _newUser) public{
        userList.push(_newUser);
    }

    function grantMinterRole(address account) public onlyOwner {
        _setupRole(MINTER_ROLE, account);
        console.log("Minter role granted to address: %s", account);
    }

    function distribute(uint256 _count, uint256 _tokenID, address _to) public onlyOwner {
        //transfer tokens from contract to users
        Token(this).safeTransferFrom(address(this), _to, _tokenID, _count, "0x1234");
        emit DistributeFundsEvent(_to, true);
    }

    function mint(address to, uint256 id, uint256 amount) public {
        
        // Check that the calling account has the minter role
        require(hasRole(MINTER_ROLE, msg.sender), "Caller is not a minter");
    
        _mint(to, id, amount, "0x1234");
    }


   
}