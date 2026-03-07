let web3;
let contract;

const contractAddress = "0x366990d1e3A8817d034CbeCadc04A80e3B47fee8";

const abi = [
{
"inputs":[],
"name":"purchaseCount",
"outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
"stateMutability":"view",
"type":"function"
},
{
"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],
"name":"purchases",
"outputs":[
{"internalType":"uint256","name":"id","type":"uint256"},
{"internalType":"string","name":"ingredient","type":"string"},
{"internalType":"uint256","name":"quantity","type":"uint256"},
{"internalType":"uint256","name":"supplierId","type":"uint256"}
],
"stateMutability":"view",
"type":"function"
},
{
"inputs":[],
"name":"supplierCount",
"outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
"stateMutability":"view",
"type":"function"
},
{
"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],
"name":"suppliers",
"outputs":[
{"internalType":"uint256","name":"id","type":"uint256"},
{"internalType":"string","name":"name","type":"string"},
{"internalType":"string","name":"location","type":"string"}
],
"stateMutability":"view",
"type":"function"
},
{
"inputs":[
{"internalType":"string","name":"_name","type":"string"},
{"internalType":"string","name":"_location","type":"string"}
],
"name":"addSupplier",
"outputs":[],
"stateMutability":"nonpayable",
"type":"function"
},
{
"inputs":[
{"internalType":"string","name":"_ingredient","type":"string"},
{"internalType":"uint256","name":"_quantity","type":"uint256"},
{"internalType":"uint256","name":"_supplierId","type":"uint256"}
],
"name":"addPurchase",
"outputs":[],
"stateMutability":"nonpayable",
"type":"function"
}
];

async function loadWeb3(){

if(window.ethereum){

web3 = new Web3(window.ethereum);

await window.ethereum.request({ method: 'eth_requestAccounts' });

}

else{

alert("Please install MetaMask");

}

}

async function loadContract(){

contract = new web3.eth.Contract(abi,contractAddress);

}

async function addSupplier(){

const accounts = await web3.eth.getAccounts();

const name = document.getElementById("name").value;
const location = document.getElementById("location").value;

await contract.methods.addSupplier(name,location).send({from:accounts[0]});

alert("Supplier Added Successfully");

loadSuppliers();

}

async function addPurchase(){

const accounts = await web3.eth.getAccounts();

const ingredient = document.getElementById("ingredient").value;
const quantity = document.getElementById("quantity").value;
const supplierId = document.getElementById("supplierId").value;

await contract.methods.addPurchase(ingredient,quantity,supplierId)
.send({from:accounts[0]});

alert("Purchase Added Successfully");

loadPurchases();

}

async function loadSuppliers(){

const count = await contract.methods.supplierCount().call();

const table = document.getElementById("supplierTable");

table.innerHTML = "";

for(let i=1;i<=count;i++){

const supplier = await contract.methods.suppliers(i).call();

const row = `
<tr>
<td>${supplier.id}</td>
<td>${supplier.name}</td>
<td>${supplier.location}</td>
</tr>
`;

table.innerHTML += row;

}

}

async function loadPurchases(){

const count = await contract.methods.purchaseCount().call();

const table = document.getElementById("purchaseTable");

table.innerHTML = "";

for(let i=1;i<=count;i++){

const purchase = await contract.methods.purchases(i).call();

const row = `
<tr>
<td>${purchase.id}</td>
<td>${purchase.ingredient}</td>
<td>${purchase.quantity}</td>
<td>${purchase.supplierId}</td>
</tr>
`;

table.innerHTML += row;

}

}

window.addEventListener('load', async () => {

await loadWeb3();
await loadContract();

loadSuppliers();
loadPurchases();

});