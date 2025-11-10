async function main() {
  const Descholar = await ethers.getContractFactory("Descholar");
  const descholar = await Descholar.deploy();
  await descholar.deployed();
  console.log("Descholar deployed to:", descholar.address);
}
main();
