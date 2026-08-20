const CartModule = (function () {
    const items = [];

    function addItem(item) {
        items.push({id: item.id, name: item.name, price: item.price, quantity: item.quantity ?? 1});
    }

    function removeItem(id) {
        const index = items.findIndex(item => item.id === id);

        if (index !== -1) {
            items.splice(index, 1);
        }
    }

    function updateQuantity(id, quantity) {
        const item = items.find(item => item.id === id);

        if(!item) {
            return;
        }

        if(quantity <= 0) {
            removeItem(id);
            return;
        }

        item.quantity = quantity;
    }

    function getItems() {
        return items.map(item => ({...item}));
    }

    function getTotal() {
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    function clear() {
        items.length = 0;
    }

    return {
        addItem, removeItem, updateQuantity, getItems, getTotal, clear
    };

})();

CartModule.addItem({
    id: 1,
    name: "Green Lays",
    price: 48,
    quantity: 2
});

CartModule.addItem({
    id: 2,
    name: "Wildstone Edge",
    price: 499,
    quantity: 1
});


console.log(CartModule.getItems());

CartModule.updateQuantity(1,3);

console.log("Rs.",CartModule.getTotal());

CartModule.removeItem(2);
console.log("Items:",CartModule.getItems());

CartModule.clear()
console.log("Items:",CartModule.getItems());

console.log(CartModule.items); // Undefined
