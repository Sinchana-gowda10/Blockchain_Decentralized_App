const RestaurantSupply = artifacts.require("RestaurantSupply");

module.exports = function (deployer) {
  deployer.deploy(RestaurantSupply);
};