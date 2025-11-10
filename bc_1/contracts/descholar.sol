// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Descholar{
    address public owner;

    // Track last recipient info
    string public lastRecipientName;
    uint public totalReleased;

    // Map addresses to donation balances
    mapping(address => uint256) public balances;

    // Array to track donor addresses
    address[] public donorList;
    mapping(address => bool) public hasDonated;

    // Track recipient names and their total received
    string[] public recipientNames;
    mapping(string => uint256) public recipientTotals;
    mapping(string => bool) public hasReceived;

    constructor() {
        owner = msg.sender;
    }

    // Fund a specific student and log recipient name
    function fundScholarship(address student, string calldata _name) external payable {
        require(msg.value > 0, "Send ETH");
        balances[student] += msg.value;

        lastRecipientName = _name;
        totalReleased += msg.value;

        if (!hasDonated[msg.sender]) {
            donorList.push(msg.sender);
            hasDonated[msg.sender] = true;
        }

        recipientTotals[_name] += msg.value;
        if (!hasReceived[_name]) {
            recipientNames.push(_name);
            hasReceived[_name] = true;
        }
    }

    // Student withdraws their available scholarship fund
    function withdrawScholarship() external {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds available");

        balances[msg.sender] = 0;
        payable(msg.sender).transfer(amount);
    }

    // View current balance of a student
    function getStudentBalance(address student) external view returns (uint256) {
        return balances[student];
    }

    // Get summary of last donation
    function getLastScholarshipDetails() external view returns (string memory name, uint256 total) {
        return (lastRecipientName, totalReleased);
    }

    // Return all donor addresses
    function getAllDonors() external view returns (address[] memory) {
        return donorList;
    }

    // Return all recipient names and their total received
    function getAllRecipients() external view returns (string[] memory, uint256[] memory) {
        uint256[] memory totals = new uint256[](recipientNames.length);
        for (uint256 i = 0; i < recipientNames.length; i++) {
            totals[i] = recipientTotals[recipientNames[i]];
        }
        return (recipientNames, totals);
    }
}
