// SPDX-License-Identifier: MIT
pragma solidity 0.8.0;

contract RestaurantSupply {

    struct Supplier {
        uint id;
        string name;
        string location;
    }

    struct Purchase {
        uint id;
        string ingredient;
        uint quantity;
        uint supplierId;
    }

    uint public supplierCount = 0;
    uint public purchaseCount = 0;

    mapping(uint => Supplier) public suppliers;
    mapping(uint => Purchase) public purchases;

    function addSupplier(string memory _name, string memory _location) public {

        supplierCount++;

        suppliers[supplierCount] = Supplier(
            supplierCount,
            _name,
            _location
        );
    }

    function addPurchase(
        string memory _ingredient,
        uint _quantity,
        uint _supplierId
    ) public {

        require(_supplierId > 0 && _supplierId <= supplierCount);

        purchaseCount++;

        purchases[purchaseCount] = Purchase(
            purchaseCount,
            _ingredient,
            _quantity,
            _supplierId
        );
    }

}