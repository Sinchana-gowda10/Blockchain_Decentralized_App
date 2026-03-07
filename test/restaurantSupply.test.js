const RestaurantSupply = artifacts.require("RestaurantSupply");

contract("RestaurantSupply", () => {

 it("should deploy successfully", async () => {

  const instance = await RestaurantSupply.deployed();

  assert(instance.address !== "");

 });

});