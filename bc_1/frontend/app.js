import { getContract } from './contract.js';
import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@5.7.2/dist/ethers.esm.min.js";

let userAccount;
let contractInstance;

// Connect Wallet
async function connectWallet() {
  try {
    if (!window.ethereum) {
      alert("MetaMask is not installed!");
      return;
    }

    const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    userAccount = accounts[0];
    document.getElementById("accountDisplay").innerText = `Connected: ${userAccount}`;

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    contractInstance = await getContract(signer);

    await refreshBalance();
    enableButtons();

    // Initial table updates
    await showAllRecipients();
    await showAllDonors();
  } catch (err) {
    console.error("Wallet connection failed:", err);
    document.getElementById("accountDisplay").innerText = `⚠️ Connection failed: ${err.message}`;
  }
}

function enableButtons() {
  document.getElementById("donateButton").disabled = false;
  document.getElementById("withdrawButton").disabled = false;
  document.getElementById("summaryButton").disabled = false;
  document.getElementById("recipientsButton").disabled = false;
}

// Donate
async function donateToStudent() {
  const name = document.getElementById("nameInput").value;
  const recipient = document.getElementById("recipientAddress").value;
  const amount = document.getElementById("amountInput").value;

  if (!name || !recipient || !amount) {
    alert("Please fill in all fields.");
    return;
  }

  try {
    const tx = await contractInstance.fundScholarship(recipient, name, {
      value: ethers.utils.parseEther(amount)
    });
    await tx.wait();
    alert("🎉 Donation successful!");
    triggerConfetti();

    await refreshBalance();
    await showAllRecipients();
    await showAllDonors();
  } catch (err) {
    console.error("Donation failed:", err);
    alert("Donation failed: " + err.message);
  }
}

// Withdraw
async function withdrawFunds() {
  try {
    const balance = await contractInstance.getStudentBalance(userAccount);
    if (balance.eq(0)) {
      alert("No funds available to withdraw.");
      return;
    }

    const tx = await contractInstance.withdrawScholarship();
    await tx.wait();
    alert("✅ Withdrawal successful!");

    await refreshBalance();
    await showAllRecipients();
  } catch (err) {
    console.error("Withdraw failed:", err);
    alert("Withdraw failed: " + err.message);
  }
}

// Last Donation Summary
async function showLastSummary() {
  try {
    const [name, total] = await contractInstance.getLastScholarshipDetails();
    document.getElementById("summaryResult").innerText =
      `Last Recipient: ${name}, Total Released: ${ethers.utils.formatEther(total)} ETH`;
  } catch (err) {
    console.error("Summary fetch failed:", err);
    alert("Failed to load summary: " + err.message);
  }
}

// Recipients Table
async function showAllRecipients() {
  try {
    const [names, amounts] = await contractInstance.getAllRecipients();
    const list = document.getElementById("recipientList");
    list.innerHTML = "";

    for (let i = 0; i < names.length; i++) {
      const item = document.createElement("li");
      item.textContent = `${names[i]} - ${ethers.utils.formatEther(amounts[i])} ETH`;
      list.appendChild(item);
    }
  } catch (err) {
    console.error("Recipient fetch failed:", err);
    alert("Failed to fetch recipients: " + err.message);
  }
}

// Donor Table
async function showAllDonors() {
  try {
    const donors = await contractInstance.getAllDonors();
    const donorList = document.getElementById("donorList");
    donorList.innerHTML = "";

    for (let i = 0; i < donors.length; i++) {
      const item = document.createElement("li");
      item.textContent = donors[i];
      donorList.appendChild(item);
    }
  } catch (err) {
    console.error("Donor fetch failed:", err);
    alert("Failed to fetch donors: " + err.message);
  }
}

// Refresh Balance
async function refreshBalance() {
  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const balance = await provider.getBalance(userAccount);
    const ethBalance = ethers.utils.formatEther(balance);
    document.getElementById("balanceDisplay").innerText = `🎓 Balance: ${ethBalance} ETH`;
  } catch (err) {
    console.error("Balance fetch failed:", err);
  }
}

// Confetti
function triggerConfetti() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
}

// Auto Refresh
setInterval(() => {
  if (userAccount && contractInstance) {
    refreshBalance();
    showAllRecipients();
    showAllDonors();
  }
}, 15000);

// Event Listeners
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("connectButton").addEventListener("click", connectWallet);
  document.getElementById("donateButton").addEventListener("click", donateToStudent);
  document.getElementById("withdrawButton").addEventListener("click", withdrawFunds);
  document.getElementById("summaryButton").addEventListener("click", showLastSummary);
  document.getElementById("recipientsButton").addEventListener("click", showAllRecipients);
});
