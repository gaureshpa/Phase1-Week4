const { EventEmitter, UserStore } = require ("../src/eventEmitter");

describe("EventEmitter", () => {
    test("calls a listener when event is emitted", () => {
        const emitter = new EventEmitter();
        const listener = jest.fn();
        emitter.on("message", listener);
        emitter.emit("message", "Hello");

        expect(listener).toHaveBeenCalledWith("Hello");
    });

    test("calls multiple listeners with correct arguments", () => {
        const emitter = new EventEmitter();
        const listenerOne = jest.fn();
        const listenerTwo = jest.fn();

        emitter.on("message", listenerOne);
        emitter.on("message", listenerTwo);
        emitter.emit("message", "Hello", 123);

        expect(listenerOne).toHaveBeenCalledWith("Hello", 123);
        expect(listenerTwo).toHaveBeenCalledWith("Hello", 123);
    });

    test("does not call listener for a different event", () => {
        const emitter = new EventEmitter();
        const listener = jest.fn();
        emitter.on("message", listener);
        emitter.emit("login", "Martin");

        expect(listener).not.toHaveBeenCalled();
    });
});


describe("UserStore", () => {
    test("calls userAdded listener when a user is added", () => {
        const store = new UserStore();
        const listener = jest.fn();

        store.on("userAdded", listener);
        const user = {
            id: 1,
            name: "Martin"
        };

        store.addUser(user);
        expect(listener).toHaveBeenCalledWith(user);
    });

    test("calls userRemoved listener when a user is removed", () => {
        const store = new UserStore();
        const listener = jest.fn();

        store.on("userRemoved", listener);
        const user = {
            id: 1,
            name: "Martin"
        };

        store.addUser(user);
        store.removeUser(1);

        expect(listener).toHaveBeenCalledWith(user);
    });

    test("calls userUpdated listener when a user is updated", () => {
        const store = new UserStore();
        const listener = jest.fn();

        store.on("userUpdated", listener);
        store.addUser({
            id: 1,
            name: "Martin"
        });

        store.updateUser(1, {
            name: "Martin Xaviers"
        });

        expect(listener).toHaveBeenCalledWith({
            id: 1,
            name: "Martin Xaviers"
        });
    });
});

