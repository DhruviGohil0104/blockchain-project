// contract.js
const contractAddress = "0x087e8bC786940B3EC4a6e8C60493e168B8506f75";

const contractABI = [
  {
    "inputs": [
      { "internalType": "address", "name": "student", "type": "address" },
      { "internalType": "string", "name": "_name", "type": "string" }
    ],
    "name": "fundScholarship",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "withdrawScholarship",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "address", "name": "student", "type": "address" }],
    "name": "getStudentBalance",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getLastScholarshipDetails",
    "outputs": [
      { "internalType": "string", "name": "name", "type": "string" },
      { "internalType": "uint256", "name": "total", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllDonors",
    "outputs": [{ "internalType": "address[]", "name": "", "type": "address[]" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllRecipients",
    "outputs": [
      { "internalType": "string[]", "name": "", "type": "string[]" },
      { "internalType": "uint256[]", "name": "", "type": "uint256[]" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// ✅ Single correct export
export function getContract(readonly = true) {
  if (!window.ethereum) throw new Error("MetaMask not detected");
  const provider = new ethers.providers.Web3Provider(window.ethereum);

  if (readonly) return new ethers.Contract(contractAddress, contractABI, provider);

  const signer = provider.getSigner();
  return new ethers.Contract(contractAddress, contractABI, signer);
}
const contract = getContract(true);
